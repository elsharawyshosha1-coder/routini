const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { Pool } = require("pg");

const root = __dirname;
const dataDirectory = process.env.DATA_DIR || root;
fs.mkdirSync(dataDirectory, { recursive: true });
const dataPath = path.join(dataDirectory, "data.json");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";
const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: true }, max: 5 })
  : null;
const sessions = new Map();
let dataMutationQueue = Promise.resolve();
const authAttempts = new Map();
const resetCodes = new Map();
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};
const governorates = {
  cairo: [30.0444, 31.2357], alexandria: [31.2001, 29.9187], giza: [30.0131, 31.2089],
  dakahlia: [31.0364, 31.3807], redsea: [27.2579, 33.8116], beheira: [30.8481, 30.3436],
  fayoum: [29.3084, 30.8428], gharbia: [30.8754, 31.0335], ismailia: [30.5965, 32.2715],
  menofia: [30.5972, 30.9876], minya: [28.1099, 30.7503], qalyubia: [30.3292, 31.2165],
  newvalley: [25.4514, 30.5464], northsinai: [31.1316, 33.7984], southsinai: [28.4869, 34.4951],
  sharqia: [30.5877, 31.502], sohag: [26.5591, 31.6957], suez: [29.9668, 32.5498],
  aswan: [24.0889, 32.8998], assiut: [27.1809, 31.1837], benisuef: [29.0661, 31.0994],
  portsaid: [31.2653, 32.3019], damietta: [31.4175, 31.8144], kafrelsheikh: [31.1107, 30.9388],
  matrouh: [31.3543, 27.2373], luxor: [25.6872, 32.6396], qena: [26.1551, 32.716]
};

function normalizeData(data) {
  return {
    users: Array.isArray(data?.users) ? data.users : [],
    challenges: Array.isArray(data?.challenges) ? data.challenges : [],
    sessions: Array.isArray(data?.sessions) ? data.sessions : []
  };
}

async function readData() {
  if (pool) {
    const result = await pool.query("SELECT payload FROM routine_app_state WHERE id = 1");
    return normalizeData(result.rows[0]?.payload);
  }
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    return normalizeData(data);
  } catch (error) {
    if (error.code === "ENOENT") return normalizeData({});
    throw error;
  }
}

async function writeData(data) {
  if (pool) {
    await pool.query(
      "UPDATE routine_app_state SET payload = $1::jsonb, updated_at = NOW() WHERE id = 1",
      [JSON.stringify(normalizeData(data))]
    );
    return;
  }
  const tempPath = `${dataPath}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), { mode: 0o600 });
  fs.renameSync(tempPath, dataPath);
}

function updateData(mutator) {
  const operation = dataMutationQueue.then(async () => {
    if (pool) {
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const result = await client.query("SELECT payload FROM routine_app_state WHERE id = 1 FOR UPDATE");
        const data = normalizeData(result.rows[0]?.payload);
        const value = await mutator(data);
        await client.query(
          "UPDATE routine_app_state SET payload = $1::jsonb, updated_at = NOW() WHERE id = 1",
          [JSON.stringify(normalizeData(data))]
        );
        await client.query("COMMIT");
        return value;
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
    }

    const data = await readData();
    const value = await mutator(data);
    await writeData(data);
    return value;
  });
  dataMutationQueue = operation.catch(() => {});
  return operation;
}

async function initializeStorage() {
  if (!pool) {
    if (process.env.NODE_ENV === "production") throw new Error("DATABASE_URL مطلوب في بيئة الإنتاج لحفظ بيانات المستخدمين.");
    return;
  }
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(hashtext('routine_app_state'))");
    const exists = await client.query("SELECT to_regclass('public.routine_app_state') AS name");
    if (!exists.rows[0]?.name) {
      await client.query(`
        CREATE TABLE routine_app_state (
          id SMALLINT PRIMARY KEY CHECK (id = 1),
          payload JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      await client.query(
        "INSERT INTO routine_app_state (id, payload) VALUES (1, $1::jsonb)",
        [JSON.stringify(normalizeData({}))]
      );
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

function hashSessionToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

async function persistSessions() {
  await updateData(data => {
    data.sessions = [...sessions.entries()].map(([tokenHash, session]) => ({ tokenHash, ...session }));
  });
}

async function loadSessions() {
  const data = await readData();
  for (const session of data.sessions) {
    if (typeof session.tokenHash === "string" && session.expiresAt > Date.now()) {
      sessions.set(session.tokenHash, {
        id: session.id, name: session.name, email: session.email, expiresAt: session.expiresAt
      });
    }
  }
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

function parseCookies(header = "") {
  return Object.fromEntries(header.split(";").map(part => {
    const index = part.indexOf("=");
    return index < 0 ? ["", ""] : [part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1).trim())];
  }).filter(([key]) => key));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 16_384) {
        reject(Object.assign(new Error("حجم الطلب أكبر من المسموح"), { status: 413 }));
        req.destroy();
      }
    });
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(Object.assign(new Error("بيانات الطلب غير صالحة"), { status: 400 })); }
    });
    req.on("error", reject);
  });
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (typeof storedHash !== "string" || !storedHash.includes(":")) return false;
  const [salt, stored] = storedHash.split(":");
  const actual = Buffer.from(hashPassword(password, salt).split(":")[1], "hex");
  const expected = Buffer.from(stored, "hex");
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

async function currentUser(req) {
  const token = parseCookies(req.headers.cookie).routine_session;
  const tokenHash = token ? hashSessionToken(token) : null;
  const session = tokenHash ? sessions.get(tokenHash) : null;
  if (session && session.expiresAt <= Date.now()) {
    sessions.delete(tokenHash);
    await persistSessions();
    return null;
  }
  return session || null;
}

function publicChallenge(challenge, data, viewerId) {
  const users = new Map(data.users.map(user => [user.id, user]));
  const leaderboard = challenge.members.map(userId => ({
    name: users.get(userId)?.name || "مستخدم",
    score: challenge.scores?.[userId] || 0
  })).sort((a, b) => b.score - a.score);
  return {
    code: challenge.code,
    name: challenge.name,
    days: challenge.days,
    members: challenge.members.length,
    owner: challenge.ownerName,
    isOwner: challenge.ownerId === viewerId,
    leaderboard
  };
}

async function handleApi(req, res, url) {
  if (["POST", "DELETE"].includes(req.method) && req.headers.origin) {
    try {
      if (new URL(req.headers.origin).host !== req.headers.host) return sendJson(res, 403, { error: "الطلب غير مسموح" });
    } catch {
      return sendJson(res, 403, { error: "مصدر الطلب غير صالح" });
    }
  }

  if (req.method === "GET" && url.pathname === "/healthz") {
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "GET" && url.pathname === "/api/session") {
    const user = await currentUser(req);
    return sendJson(res, 200, { user: user ? { name: user.name, email: user.email } : null });
  }

  if (req.method === "POST" && ["/api/register", "/api/login"].includes(url.pathname)) {
    const ip = req.socket.remoteAddress || "unknown";
    const attempts = authAttempts.get(ip) || { count: 0, resetAt: Date.now() + 15 * 60_000 };
    if (attempts.resetAt <= Date.now()) { attempts.count = 0; attempts.resetAt = Date.now() + 15 * 60_000; }
    if (attempts.count >= 10) return sendJson(res, 429, { error: "محاولات كثيرة. انتظر 15 دقيقة وحاول مرة أخرى." });
    const body = await readBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      return sendJson(res, 400, { error: "اكتب بريدًا صحيحًا وكلمة مرور من 8 أحرف على الأقل" });
    }

    let user;
    if (url.pathname === "/api/register") {
      const name = String(body.name || "").trim().slice(0, 40);
      if (name.length < 2) return sendJson(res, 400, { error: "اكتب اسمًا من حرفين على الأقل" });
      user = await updateData(data => {
        if (data.users.some(item => item.email === email)) return null;
        const account = { id: crypto.randomUUID(), name, email, passwordHash: hashPassword(password), createdAt: new Date().toISOString() };
        data.users.push(account);
        return account;
      });
      if (!user) return sendJson(res, 409, { error: "البريد مسجل بالفعل" });
    } else {
      const data = await readData();
      user = data.users.find(item => item.email === email);
      if (!user || !verifyPassword(password, user.passwordHash)) {
        attempts.count++;authAttempts.set(ip, attempts);
        return sendJson(res, 401, { error: "البريد أو كلمة المرور غير صحيحة" });
      }
    }
    authAttempts.delete(ip);

    const sessionToken = crypto.randomBytes(32).toString("hex");
    sessions.set(hashSessionToken(sessionToken), { id: user.id, name: user.name, email: user.email, expiresAt: Date.now() + 30 * 24 * 60 * 60_000 });
    await persistSessions();
    const behindHttpsProxy = process.env.TRUST_PROXY === "1" && req.headers["x-forwarded-proto"] === "https";
    const secure = req.socket.encrypted || behindHttpsProxy ? "; Secure" : "";
    return sendJson(res, 200, { user: { name: user.name, email: user.email } }, {
      "Set-Cookie": `routine_session=${sessionToken}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${secure}`
    });
  }

  if (req.method === "POST" && url.pathname === "/api/logout") {
    const cookies = parseCookies(req.headers.cookie);
    if (cookies.routine_session && sessions.delete(hashSessionToken(cookies.routine_session))) await persistSessions();
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": "routine_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" });
  }

  if (req.method === "POST" && url.pathname === "/api/password/change") {
    const user = await currentUser(req);
    if (!user) return sendJson(res, 401, { error: "سجل الدخول مرة أخرى" });
    const body = await readBody(req);
    const newPassword = String(body.newPassword || "");
    if (newPassword.length < 8) return sendJson(res, 400, { error: "كلمة المرور الجديدة 8 أحرف على الأقل" });
    const changed = await updateData(data => {
      const account = data.users.find(item => item.id === user.id);
      if (!account || !verifyPassword(String(body.oldPassword || ""), account.passwordHash)) return false;
      account.passwordHash = hashPassword(newPassword);
      return true;
    });
    if (!changed) return sendJson(res, 401, { error: "كلمة المرور الحالية غير صحيحة" });
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "POST" && url.pathname === "/api/password/reset-request") {
    const body = await readBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const data = await readData();
    const account = data.users.find(item => item.email === email);
    const isProduction = process.env.NODE_ENV === "production";
    if (isProduction && (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM)) {
      return sendJson(res, 503, { error: "استعادة كلمة المرور غير مفعّلة على الخادم حاليًا." });
    }
    if (account) {
      const code = String(crypto.randomInt(100000, 1000000));
      if (isProduction) {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM,
            to: [email],
            subject: "استعادة كلمة المرور - روتيني",
            text: `رمز استعادة كلمة المرور: ${code}\nصلاحية الرمز 15 دقيقة. إذا لم تطلب الاستعادة فتجاهل هذه الرسالة.`
          }),
          signal: AbortSignal.timeout(10_000)
        });
        if (!response.ok) {
          console.error(`تعذر إرسال رمز الاستعادة عبر Resend (HTTP ${response.status})`);
          return sendJson(res, 502, { error: "تعذر إرسال رسالة الاستعادة. حاول مرة أخرى لاحقًا." });
        }
      } else {
        console.log(`رمز استعادة تجريبي لـ ${email}: ${code}`);
      }
      resetCodes.set(email, { code, expiresAt: Date.now() + 15 * 60_000 });
    }
    return sendJson(res, 200, {
      ok: true,
      demoCode: !isProduction && account ? resetCodes.get(email).code : undefined
    });
  }

  if (req.method === "POST" && url.pathname === "/api/password/reset") {
    const body = await readBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const code = String(body.code || "").trim();
    const password = String(body.password || "");
    const reset = resetCodes.get(email);
    if (!reset || reset.expiresAt < Date.now() || reset.code !== code) {
      return sendJson(res, 400, { error: "رمز الاستعادة غير صحيح أو انتهت صلاحيته" });
    }
    if (password.length < 8) return sendJson(res, 400, { error: "كلمة المرور الجديدة 8 أحرف على الأقل" });
    const updated = await updateData(data => {
      const account = data.users.find(item => item.email === email);
      if (!account) return false;
      account.passwordHash = hashPassword(password);
      return true;
    });
    if (!updated) return sendJson(res, 404, { error: "الحساب غير موجود" });
    resetCodes.delete(email);
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "GET" && url.pathname === "/api/prayer-times") {
    const governorate = url.searchParams.get("governorate");
    const coords = governorates[governorate];
    if (!coords) return sendJson(res, 400, { error: "المحافظة غير مدعومة" });
    const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", day: "2-digit", month: "2-digit", year: "numeric" })
      .format(new Date()).replaceAll("/", "-");
    const endpoint = new URL(`https://api.aladhan.com/v1/timings/${date}`);
    endpoint.searchParams.set("latitude", String(coords[0]));
    endpoint.searchParams.set("longitude", String(coords[1]));
    endpoint.searchParams.set("method", "5");
    endpoint.searchParams.set("school", "0");
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw Object.assign(new Error("تعذر الاتصال بخدمة مواقيت الصلاة"), { status: 502 });
    const result = await response.json();
    if (result.code !== 200 || !result.data?.timings) throw Object.assign(new Error("خدمة مواقيت الصلاة أعادت بيانات غير صالحة"), { status: 502 });
    const timings = result.data.timings;
    return sendJson(res, 200, {
      date: result.data.date.gregorian.date,
      method: result.data.meta.method.name,
      timings: {
        Fajr: timings.Fajr, Sunrise: timings.Sunrise, Dhuhr: timings.Dhuhr,
        Asr: timings.Asr, Maghrib: timings.Maghrib, Isha: timings.Isha
      }
    });
  }

  const user = await currentUser(req);
  if (url.pathname.startsWith("/api/challenges") && !user) return sendJson(res, 401, { error: "سجل الدخول لاستخدام التحديات المشتركة" });

  if (req.method === "GET" && url.pathname === "/api/challenges") {
    const data = await readData();
    const challenges = data.challenges.filter(challenge => challenge.members.includes(user.id));
    return sendJson(res, 200, { challenges: challenges.map(challenge => publicChallenge(challenge, data, user.id)) });
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/challenges/")) {
    let code;
    try { code = decodeURIComponent(url.pathname.slice("/api/challenges/".length)); }
    catch { return sendJson(res, 400, { error: "كود التحدي غير صالح" }); }
    if (!/^\d{6}$/.test(code)) return sendJson(res, 400, { error: "كود التحدي غير صالح" });
    const result = await updateData(data => {
      const index = data.challenges.findIndex(challenge => challenge.code === code);
      if (index < 0) return { notFound: true };
      const challenge = data.challenges[index];
      if (!challenge.members.includes(user.id)) return { forbidden: true };
      if (challenge.ownerId === user.id) {
        data.challenges.splice(index, 1);
        return { deleted: true };
      }
      challenge.members = challenge.members.filter(memberId => memberId !== user.id);
      if (challenge.scores) delete challenge.scores[user.id];
      return { left: true };
    });
    if (result.notFound) return sendJson(res, 404, { error: "التحدي غير موجود" });
    if (result.forbidden) return sendJson(res, 403, { error: "لست عضوًا في هذا التحدي" });
    return sendJson(res, 200, result);
  }

  if (req.method === "POST" && url.pathname === "/api/challenges") {
    const body = await readBody(req);
    const name = String(body.name || "").trim().slice(0, 40);
    const password = String(body.password || "");
    const days = Number(body.days);
    if (name.length < 2 || password.length < 4 || !Number.isInteger(days) || days < 1 || days > 30) {
      return sendJson(res, 400, { error: "راجع اسم التحدي وكلمة المرور والمدة" });
    }
    const challenge = await updateData(data => {
      let code;
      do { code = String(crypto.randomInt(100000, 1_000_000)); }
      while (data.challenges.some(item => item.code === code));
      const userRecord = data.users.find(item => item.id === user.id);
      const created = {
        code, name, days, passwordHash: hashPassword(password),
        ownerId: user.id, ownerName: userRecord?.name || user.name,
        members: [user.id], scores: { [user.id]: Number(body.score) || 0 }, createdAt: new Date().toISOString()
      };
      data.challenges.push(created);
      return publicChallenge(created, data, user.id);
    });
    return sendJson(res, 201, { challenge });
  }

  if (req.method === "POST" && url.pathname === "/api/challenges/join") {
    const body = await readBody(req);
    const challenge = await updateData(data => {
      const found = data.challenges.find(item => item.code === String(body.code || "").trim());
      if (!found || !verifyPassword(String(body.password || ""), found.passwordHash)) return null;
      if (!found.members.includes(user.id)) found.members.push(user.id);
      found.scores ||= {};
      found.scores[user.id] = Number(body.score) || 0;
      return publicChallenge(found, data, user.id);
    });
    if (!challenge) return sendJson(res, 401, { error: "الكود أو كلمة المرور غير صحيحة" });
    return sendJson(res, 200, { challenge });
  }

  if (req.method === "POST" && url.pathname === "/api/challenges/score") {
    const body = await readBody(req);
    const score = Math.max(0, Math.floor(Number(body.score) || 0));
    await updateData(data => {
      for (const challenge of data.challenges) {
        if (challenge.members.includes(user.id)) {
          challenge.scores ||= {};
          challenge.scores[user.id] = score;
        }
      }
    });
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: "المسار غير موجود" });
}

function serveStatic(req, res, url) {
  const publicFiles = new Set(["/index.html", "/styles.css", "/app.js", "/sw.js", "/manifest.json", "/icon.svg", "/app-icon.png"]);
  const pathname = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  if (!publicFiles.has(pathname)) { res.writeHead(404); return res.end("Not found"); }
  const filePath = path.resolve(root, `.${pathname}`);
  fs.readFile(filePath, (error, contents) => {
    if (error) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin"
    });
    res.end(contents);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  try {
    if (url.pathname.startsWith("/api/") || url.pathname === "/healthz") await handleApi(req, res, url);
    else serveStatic(req, res, url);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) sendJson(res, error.status || 500, { error: error.status ? error.message : "حصل خطأ داخلي. حاول مرة أخرى." });
    else res.destroy();
  }
});

async function startServer() {
  await initializeStorage();
  await loadSessions();
  server.listen(port, host, () => console.log(`روتيني يعمل على http://localhost:${port}`));
}

if (require.main === module) {
  startServer().catch(error => {
    console.error("تعذر تهيئة التخزين أو تشغيل الخادم", error);
    void pool?.end();
    process.exitCode = 1;
  });
}

module.exports = { handleApi, initializeStorage, loadSessions, serveStatic };
