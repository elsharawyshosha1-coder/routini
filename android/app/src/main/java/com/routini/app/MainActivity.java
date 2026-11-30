package com.routini.app;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.Dialog;
import android.content.Intent;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.graphics.Insets;
import android.graphics.Typeface;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.Build;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.Window;
import android.view.WindowManager;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.HorizontalScrollView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.ProgressBar;
import android.widget.PopupMenu;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends Activity {
    private static final String[] PAGES = {"today", "prayer", "tasks", "library", "challenges", "levels", "settings"};
    private static final String[] PAGE_LABELS = {"اليوم", "الصلاة", "مهامي", "الأصوات", "التحديات", "المستوى", "الخيارات"};
    private static final String[] REGIONS = {
            "القاهرة", "الإسكندرية", "الجيزة", "الدقهلية", "البحر الأحمر", "البحيرة", "الفيوم",
            "الغربية", "الإسماعيلية", "المنوفية", "المنيا", "القليوبية", "الوادي الجديد",
            "شمال سيناء", "جنوب سيناء", "الشرقية", "سوهاج", "السويس", "أسوان", "أسيوط",
            "بني سويف", "بورسعيد", "دمياط", "كفر الشيخ", "مطروح", "الأقصر", "قنا"
    };
    private static final String[] REGION_KEYS = {
            "cairo", "alexandria", "giza", "dakahlia", "redsea", "beheira", "fayoum",
            "gharbia", "ismailia", "menofia", "minya", "qalyubia", "newvalley",
            "northsinai", "southsinai", "sharqia", "sohag", "suez", "aswan", "assiut",
            "benisuef", "portsaid", "damietta", "kafrelsheikh", "matrouh", "luxor", "qena"
    };
    private static final String[] PRAYER_KEYS = {"Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"};
    private static final String[] PRAYER_NAMES = {"الفجر", "الظهر", "العصر", "المغرب", "العشاء"};
    private static final String[] TASK_IDS = {"prayer", "work", "study", "exercise", "focus", "free"};
    private static final String[] TASK_NAMES = {"الصلاة والعبادة", "العمل", "المذاكرة", "التمرين", "جلسة التركيز", "وقت الفراغ"};
    private static final String[] TASK_CATEGORIES = {"عبادة", "عمل", "تعليم", "صحة", "تركيز", "راحة"};
    private static final int BLUE = Color.rgb(23, 104, 199);
    private static final int NAVY = Color.rgb(19, 39, 68);
    private static final int INK = Color.rgb(23, 40, 58);
    private static final int MUTED = Color.rgb(113, 130, 153);
    private static final int BACKGROUND = Color.rgb(243, 247, 252);
    private static final int GREEN = Color.rgb(35, 137, 101);
    private static final int BORDER = Color.rgb(228, 235, 245);
    private static final String[] LIBRARY_CATEGORIES = {"المذاكرة", "التمرين", "العمل", "الفراغ"};

    private final ExecutorService network = Executors.newSingleThreadExecutor();
    private final Handler timerHandler = new Handler(Looper.getMainLooper());
    private android.content.SharedPreferences preferences;
    private android.content.SharedPreferences sessionPreferences;
    private SecureCookieStore secureCookie;
    private RoutineApi api;
    private LinearLayout root;
    private LinearLayout content;
    private String currentPage = "today";
    private String userName = "";
    private String userEmail = "";
    private String taskFilter = "الكل";
    private String regionKey = "cairo";
    private String timeFormat = "24";
    private int xp;
    private int tasbih;
    private int tasbihCycles;
    private int timerSeconds = 50 * 60;
    private int focusMinutes;
    private int focusMinutesSetting = 50;
    private int breakMinutesSetting = 10;
    private int sessionCount = 5;
    private int completedSessions;
    private int cycleSessions;
    private boolean timerRunning;
    private boolean breakPhase;
    private boolean registerMode;
    private boolean adhanEnabled;
    private boolean shuffleMusic;
    private boolean repeatMusic;
    private boolean playerPrepared;
    private int musicVolume = 75;
    private int adhanVolume = 70;
    private int libraryCategory;
    private int playingIndex = -1;
    private JSONArray tasks;
    private JSONArray challenges = new JSONArray();
    private JSONArray musicFiles = new JSONArray();
    private JSONObject prayerTimes = new JSONObject();
    private MediaPlayer player;
    private Uri selectedAdhanUri;
    private Dialog focusDialog;

    private final Runnable timerTick = new Runnable() {
        @Override
        public void run() {
            if (!timerRunning) return;
            if (timerSeconds > 0) timerSeconds--;
            if (timerSeconds == 0) {
                timerRunning = false;
                if (!breakPhase) {
                    completedSessions++;
                    cycleSessions++;
                    focusMinutes += focusMinutesSetting;
                    xp += 100;
                    preferences.edit().putInt("completed_sessions", completedSessions)
                            .putInt("cycle_sessions", cycleSessions).apply();
                    saveLocalState();
                    syncScore();
                    if (cycleSessions >= sessionCount) {
                        cycleSessions = 0;
                        breakPhase = false;
                        preferences.edit().putInt("cycle_sessions", 0).apply();
                        timerSeconds = focusMinutesSetting * 60;
                        if (focusDialog != null) focusDialog.dismiss();
                        toast("أحسنت! اكتملت كل جلسات التركيز +100 XP لكل جلسة");
                        renderPage();
                        return;
                    }
                    breakPhase = true;
                    timerSeconds = breakMinutesSetting * 60;
                    preferences.edit().putBoolean("break_phase", true).apply();
                    toast("اكتملت جلسة التركيز! وقت الراحة");
                } else {
                    breakPhase = false;
                    timerSeconds = focusMinutesSetting * 60;
                    preferences.edit().putBoolean("break_phase", false).apply();
                    toast("انتهت الراحة. نبدأ جلسة التركيز التالية");
                }
                if (focusDialog != null) focusDialog.dismiss();
                showFocusDialog();
                renderPage();
                return;
            }

            updateFocusDialog();
            timerHandler.postDelayed(this, 1000);
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(NAVY);
        getWindow().setNavigationBarColor(BACKGROUND);
        getWindow().getDecorView().setSystemUiVisibility(0);
        sessionPreferences = getSharedPreferences("routini_session_meta", MODE_PRIVATE);
        secureCookie = new SecureCookieStore(this);
        api = new RoutineApi(secureCookie);
        userName = sessionPreferences.getString("user_name", "");
        userEmail = sessionPreferences.getString("user_email", "");
        preferences = getSharedPreferences(localStoreName(userEmail), MODE_PRIVATE);
        restoreLocalState();
        renderStartup();
        checkExistingSession();
    }

    private void restoreLocalState() {
        xp = preferences.getInt("xp", 0);
        tasbih = preferences.getInt("tasbih", 0);
        tasbihCycles = preferences.getInt("tasbih_cycles", 0);
        focusMinutes = preferences.getInt("focus_minutes", 0);
        focusMinutesSetting = preferences.getInt("focus_setting", 50);
        breakMinutesSetting = preferences.getInt("break_setting", 10);
        sessionCount = preferences.getInt("session_count", 5);
        completedSessions = preferences.getInt("completed_sessions", 0);
        cycleSessions = preferences.getInt("cycle_sessions", 0);
        breakPhase = preferences.getBoolean("break_phase", false);
        timerSeconds = (breakPhase ? breakMinutesSetting : focusMinutesSetting) * 60;
        regionKey = preferences.getString("region", "cairo");
        timeFormat = preferences.getString("time_format", "24");
        selectedAdhanUri = parseUri(preferences.getString("adhan_uri", null));
        adhanEnabled = preferences.getBoolean("adhan_enabled", false);
        shuffleMusic = preferences.getBoolean("music_shuffle", false);
        repeatMusic = preferences.getBoolean("music_repeat", true);
        musicVolume = preferences.getInt("music_volume", 75);
        adhanVolume = preferences.getInt("adhan_volume", 70);
        try {
            musicFiles = new JSONArray(preferences.getString("music_files", "[]"));
        } catch (JSONException error) {
            musicFiles = new JSONArray();
        }
        if (preferences.getString("task_date", "").equals(todayKey())) {
            try {
                tasks = new JSONArray(preferences.getString("tasks", "[]"));
            } catch (JSONException error) {
                tasks = defaultTasks();
            }
        } else {
            tasks = defaultTasks();
            preferences.edit().putString("task_date", todayKey())
                    .putString("tasks", tasks.toString()).apply();
        }
        try {
            prayerTimes = new JSONObject(preferences.getString("prayer_times", "{}"));
            challenges = new JSONArray(preferences.getString("challenges", "[]"));
        } catch (JSONException error) {
            prayerTimes = new JSONObject();
            challenges = new JSONArray();
        }
    }

    private void checkExistingSession() {
        if (userEmail.isEmpty()) return;
        background(() -> api.get("/api/session"), result -> {
            JSONObject user = result.optJSONObject("user");
            if (user == null || user.optString("email").isEmpty()) {
                userName = "";
                userEmail = "";
                sessionPreferences.edit().remove("user_name").remove("user_email").apply();
                secureCookie.clear();
                renderStartup();
                return;
            }
            userName = user.optString("name", userName);
            userEmail = user.optString("email", userEmail);
            saveUser();
            loadSharedData();
        }, error -> {
            if (!userEmail.isEmpty()) {
                currentPage = "today";
                renderPage();
                toast("دون اتصال — بيانات الروتين المحفوظة متاحة");
            }
        });
    }

    private void renderStartup() {
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        root.setBackgroundColor(BACKGROUND);
        applySystemInsets(root);
        if (userEmail.isEmpty()) {
            ScrollView scroll = new ScrollView(this);
            LinearLayout panel = new LinearLayout(this);
            panel.setOrientation(LinearLayout.VERTICAL);
            panel.setPadding(dp(24), dp(44), dp(24), dp(28));
            panel.setGravity(Gravity.CENTER_HORIZONTAL);
            scroll.addView(panel);
            ImageView logo = new ImageView(this);
            logo.setImageResource(R.drawable.app_icon);
            panel.addView(logo, new LinearLayout.LayoutParams(dp(78), dp(78)));
            panel.addView(text("روتيني", 34, NAVY, true), margin(0, 12, 0, 0));
            panel.addView(text("خطوات صغيرة، تقدم حقيقي", 15, MUTED, false), margin(0, 0, 0, 24));
            panel.addView(text(registerMode ? "إنشاء حساب جديد" : "مرحبًا بعودتك", 23, INK, true), margin(0, 0, 0, 16));
            EditText name = field("الاسم", false);
            if (registerMode) panel.addView(name, margin(0, 0, 0, 10));
            EditText email = field("البريد الإلكتروني", false);
            email.setInputType(33);
            panel.addView(email, margin(0, 0, 0, 10));
            EditText password = field("كلمة المرور (8 أحرف على الأقل)", true);
            panel.addView(password, margin(0, 0, 0, 14));
            Button submit = button(registerMode ? "إنشاء الحساب" : "تسجيل الدخول", BLUE);
            panel.addView(submit, fullWidth());
            submit.setOnClickListener(view -> authenticate(
                    email.getText().toString().trim(),
                    password.getText().toString(),
                    registerMode ? name.getText().toString().trim() : ""
            ));
            Button switchMode = button(registerMode ? "لديك حساب؟ سجّل الدخول" : "إنشاء حساب جديد", Color.TRANSPARENT);
            switchMode.setTextColor(BLUE);
            panel.addView(switchMode, fullWidth());
            switchMode.setOnClickListener(view -> {
                registerMode = !registerMode;
                renderStartup();
            });
            if (!registerMode) {
                Button forgot = button("نسيت كلمة المرور؟", Color.TRANSPARENT);
                forgot.setTextColor(MUTED);
                panel.addView(forgot, fullWidth());
                forgot.setOnClickListener(view -> showForgotPasswordDialog(email.getText().toString().trim()));
            }
            root.addView(scroll, new LinearLayout.LayoutParams(-1, 0, 1));
        }
        setContentView(root);
    }

    private void authenticate(String email, String password, String name) {
        if (email.isEmpty() || password.length() < 8 || (registerMode && name.length() < 2)) {
            toast("أدخل بيانات صحيحة وكلمة مرور من 8 أحرف على الأقل");
            return;
        }
        JSONObject body = new JSONObject();
        try {
            body.put("email", email);
            body.put("password", password);
            if (registerMode) body.put("name", name);
        } catch (JSONException error) {
            toast("تعذر تجهيز بيانات الحساب");
            return;
        }
        String path = registerMode ? "/api/register" : "/api/login";
        background(() -> api.post(path, body), result -> {
            JSONObject user = result.optJSONObject("user");
            if (user == null) {
                toast("لم يرجع الخادم بيانات الحساب");
                return;
            }
            userName = user.optString("name", name);
            userEmail = user.optString("email", email);
            saveUser();
            preferences = getSharedPreferences(localStoreName(userEmail), MODE_PRIVATE);
            restoreLocalState();
            currentPage = "today";
            loadSharedData();
            renderPage();
        }, error -> toast(error.getMessage()));
    }

    private void renderPage() {
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        root.setBackgroundColor(BACKGROUND);
        applySystemInsets(root);
        LinearLayout header = new LinearLayout(this);
        header.setGravity(Gravity.CENTER_VERTICAL);
        header.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        header.setPadding(dp(18), dp(11), dp(18), dp(11));
        header.setBackgroundColor(NAVY);
        ImageView logo = new ImageView(this);
        logo.setImageResource(R.drawable.app_icon);
        header.addView(logo, new LinearLayout.LayoutParams(dp(38), dp(38)));
        LinearLayout brand = new LinearLayout(this);
        brand.setOrientation(LinearLayout.VERTICAL);
        brand.setPadding(0, 0, dp(10), 0);
        brand.addView(text("روتيني", 17, Color.WHITE, true));
        brand.addView(text(pageTitle(), 12, Color.rgb(197, 216, 245), false));
        header.addView(brand);
        root.addView(header);

        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(false);
        content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        content.setPadding(dp(14), 0, dp(14), dp(14));
        scroll.addView(content);
        root.addView(scroll, new LinearLayout.LayoutParams(-1, 0, 1));
        switch (currentPage) {
            case "prayer": renderPrayerPage(); break;
            case "tasks": renderTasksPage(); break;
            case "library": renderLibraryPage(); break;
            case "challenges": renderChallengesPage(); break;
            case "levels": renderLevelsPage(); break;
            case "settings": renderSettingsPage(); break;
            default: renderHomePage();
        }
        addNavigation();
        setContentView(root);
    }

    private void renderHomePage() {
        LinearLayout welcome = cardContainer();
        welcome.setBackground(gradientBackground(NAVY, BLUE, 18));
        welcome.addView(text("أهلًا " + (userName.isEmpty() ? "بك" : userName) + " 👋",
                22, Color.WHITE, true));
        welcome.addView(text(new SimpleDateFormat("EEEE، d MMMM", new Locale("ar")).format(new Date())
                + "  •  خلي يومك أخف بخطوة ورا خطوة", 13, Color.rgb(218, 231, 251), false),
                margin(0, 7, 0, 2));
        LinearLayout levelBadge = new LinearLayout(this);
        levelBadge.setGravity(Gravity.CENTER_VERTICAL);
        TextView level = text("المستوى " + (xp / 500 + 1), 12, Color.WHITE, true);
        level.setPadding(dp(11), dp(6), dp(11), dp(6));
        level.setBackground(roundedBackground(Color.rgb(54, 113, 204), 20, Color.TRANSPARENT));
        levelBadge.addView(level);
        welcome.addView(levelBadge, margin(0, 12, 0, 0));

        int done = completedTaskCount();
        int total = tasks.length();
        int progress = total == 0 ? 0 : done * 100 / total;
        LinearLayout summary = cardContainer();
        LinearLayout summaryHead = new LinearLayout(this);
        summaryHead.setGravity(Gravity.CENTER_VERTICAL);
        TextView summaryTitle = text("تقدم اليوم", 17, INK, true);
        summaryHead.addView(summaryTitle, new LinearLayout.LayoutParams(0, -2, 1));
        TextView percentage = text(progress + "%", 21, BLUE, true);
        summaryHead.addView(percentage);
        summary.addView(summaryHead);
        ProgressBar progressBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        progressBar.setMax(100);
        progressBar.setProgress(progress);
        progressBar.setProgressTintList(android.content.res.ColorStateList.valueOf(BLUE));
        progressBar.setProgressBackgroundTintList(android.content.res.ColorStateList.valueOf(Color.rgb(228, 237, 250)));
        summary.addView(progressBar, margin(0, 8, 0, 8));
        summary.addView(text(done + " من " + total + " مهام مكتملة", 12, MUTED, false));

        LinearLayout metrics = new LinearLayout(this);
        metrics.setOrientation(LinearLayout.HORIZONTAL);
        addMetric(metrics, "النقاط", xp + " XP", "✦");
        addMetric(metrics, "المستوى", String.valueOf(xp / 500 + 1), "♛");
        addMetric(metrics, "التركيز", focusMinutes + " د", "◷");
        content.addView(metrics, margin(0, 0, 0, 7));

        sectionTitle("اختصارات روتينك");
        HorizontalScrollView shortcutsScroll = new HorizontalScrollView(this);
        shortcutsScroll.setHorizontalScrollBarEnabled(false);
        LinearLayout shortcuts = new LinearLayout(this);
        shortcuts.setOrientation(LinearLayout.HORIZONTAL);
        addQuickAction(shortcuts, "الصلاة", "prayer", true);
        addQuickAction(shortcuts, "التمرين", "صحة", false);
        addQuickAction(shortcuts, "العمل", "عمل", false);
        addQuickAction(shortcuts, "المذاكرة", "تعليم", false);
        addQuickAction(shortcuts, "الفراغ", "راحة", false);
        shortcutsScroll.addView(shortcuts);
        content.addView(shortcutsScroll, margin(0, 0, 0, 7));

        sectionTitle("خطة اليوم");
        renderTaskRows(null);
        Button manage = button("إضافة أو إدارة المهام", BLUE);
        content.addView(manage, margin(0, 6, 0, 10));
        manage.setOnClickListener(view -> navigate("tasks"));

        sectionTitle("جلسات التركيز");
        LinearLayout timerCard = cardContainer();
        timerCard.setBackground(gradientBackground(NAVY, Color.rgb(30, 70, 120), 18));
        timerCard.addView(text("جلسة التركيز  •  " + (breakPhase ? "وقت الراحة" : "جاهز للبدء"),
                14, Color.rgb(210, 226, 249), true));
        TextView timer = text(formatDuration(timerSeconds), 48, Color.WHITE, true);
        timer.setGravity(Gravity.CENTER);
        timer.setTextDirection(View.TEXT_DIRECTION_LTR);
        timerCard.addView(timer, margin(0, 7, 0, 10));
        timerCard.addView(text("التركيز " + focusMinutesSetting + " د   •   الراحة " + breakMinutesSetting
                + " د   •   " + completedSessions + " جلسة مكتملة", 12, Color.rgb(210, 226, 249), false),
                margin(0, 0, 0, 9));
        Button timerButton = button(timerRunning ? "إيقاف مؤقت" : "ابدأ الجلسة", BLUE);
        timerCard.addView(timerButton, fullWidth());
        timerButton.setOnClickListener(view -> toggleTimer());
        Button timerOptions = button("تعديل مدة الجلسة والراحة", Color.TRANSPARENT);
        timerOptions.setTextColor(BLUE);
        timerCard.addView(timerOptions, fullWidth());
        timerOptions.setOnClickListener(view -> showTimerSettings());

        sectionTitle("مواقيت الصلاة");
        LinearLayout prayerCard = cardContainer();
        prayerCard.addView(text("مواقيت الصلاة  •  " + regionName(), 16, INK, true));
        prayerCard.addView(text(compactPrayerSummary(), 13, MUTED, false), margin(0, 6, 0, 2));
        Button prayerButton = button("صفحة الصلاة والأذكار", BLUE);
        prayerCard.addView(prayerButton, margin(0, 9, 0, 0));
        prayerButton.setOnClickListener(view -> {
            navigate("prayer");
            refreshPrayerTimes(false);
        });
    }

    private void addMetric(LinearLayout row, String label, String value, String icon) {
        LinearLayout metric = new LinearLayout(this);
        metric.setOrientation(LinearLayout.VERTICAL);
        metric.setGravity(Gravity.CENTER);
        metric.setPadding(dp(9), dp(11), dp(9), dp(11));
        metric.setBackground(roundedBackground(Color.WHITE, 15, BORDER));
        metric.addView(text(icon, 19, BLUE, true));
        metric.addView(text(value, 16, INK, true), margin(0, 4, 0, 0));
        metric.addView(text(label, 11, MUTED, false), margin(0, 2, 0, 0));
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(0, -2, 1);
        params.setMargins(dp(3), dp(3), dp(3), dp(8));
        row.addView(metric, params);
    }

    private void addQuickAction(LinearLayout row, String label, String category, boolean prayer) {
        Button action = button("✦  " + label, Color.WHITE);
        action.setTextColor(BLUE);
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-2, dp(42));
        params.setMargins(0, 0, dp(7), 0);
        row.addView(action, params);
        action.setOnClickListener(view -> {
            if (prayer) {
                navigate("prayer");
                return;
            }
            taskFilter = category;
            navigate("tasks");
        });
    }

    private void renderPrayerPage() {
        card("الصلاة والعبادة", "مواقيت الصلاة حسب المحافظة، مع متابعة صلواتك وأذكارك.");
        Spinner regions = new Spinner(this);
        ArrayAdapter<String> adapter = new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, REGIONS);
        regions.setAdapter(adapter);
        regions.setSelection(regionIndex());
        content.addView(regions, margin(0, 4, 0, 10));
        regions.setOnItemSelectedListener(new android.widget.AdapterView.OnItemSelectedListener() {
            @Override
            public void onItemSelected(android.widget.AdapterView<?> parent, View view, int position, long id) {
                if (position < REGIONS.length && !regionKey.equals(REGION_KEYS[position])) {
                    regionKey = REGION_KEYS[position];
                    preferences.edit().putString("region", regionKey).apply();
                    refreshPrayerTimes(false);
                }
            }
            @Override public void onNothingSelected(android.widget.AdapterView<?> parent) {}
        });
        Button refresh = button("تحديث مواقيت اليوم", BLUE);
        content.addView(refresh, fullWidth());
        refresh.setOnClickListener(view -> refreshPrayerTimes(true));
        sectionTitle("مواقيت الصلاة");
        JSONObject timings = prayerTimes.optJSONObject("timings");
        for (int i = 0; i < PRAYER_KEYS.length; i++) {
            String value = timings == null ? "—" : formatTime(timings.optString(PRAYER_KEYS[i], ""));
            LinearLayout pray = new LinearLayout(this);
            pray.setGravity(Gravity.CENTER_VERTICAL);
            pray.setPadding(dp(14), dp(10), dp(14), dp(10));
            pray.setBackground(roundedBackground(Color.WHITE, 14, BORDER));
            TextView prayerIcon = text("☾", 19, BLUE, true);
            prayerIcon.setGravity(Gravity.CENTER);
            prayerIcon.setBackground(roundedBackground(Color.rgb(222, 235, 248), 12, Color.TRANSPARENT));
            pray.addView(prayerIcon, new LinearLayout.LayoutParams(dp(42), dp(42)));
            LinearLayout prayerInfo = new LinearLayout(this);
            prayerInfo.setOrientation(LinearLayout.VERTICAL);
            prayerInfo.setPadding(dp(11), 0, 0, 0);
            prayerInfo.addView(text(PRAYER_NAMES[i], 15, INK, true));
            prayerInfo.addView(text(value, 12, MUTED, false), margin(0, 3, 0, 0));
            pray.addView(prayerInfo, new LinearLayout.LayoutParams(0, -2, 1));
            Button prayed = button("تمّت +10 XP", GREEN);
            prayed.setTextSize(11);
            pray.addView(prayed, new LinearLayout.LayoutParams(-2, dp(40)));
            content.addView(pray, margin(0, 3, 0, 5));
            final int index = i;
            prayed.setOnClickListener(view -> markPrayer(index));
        }
        if (timings == null) {
            card("المواقيت غير متاحة", "جرّب التحديث عند الاتصال بالإنترنت. آخر مواقيت محفوظة تظهر هنا دون اتصال.");
        }
        sectionTitle("عداد الاستغفار");
        card("العدد الحالي: " + tasbih + "   •   الدورات: " + tasbihCycles,
                "كل ضغطة تمنح XP، ومكافأة كل 100 مرة. بعد 10,000 يبدأ العداد دورة جديدة.");
        Button count = button("تم الاستغفار  •  +1", GREEN);
        content.addView(count, margin(0, 8, 0, 8));
        count.setOnClickListener(view -> addTasbih());
        sectionTitle("أذكار الصباح والمساء");
        card("أذكار الصباح", "أصبحنا وأصبح الملك لله، والحمد لله. اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.");
        card("أذكار المساء", "أمسينا وأمسى الملك لله، والحمد لله. اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.");
        card("الاستغفار", "أستغفر الله العظيم وأتوب إليه.");
    }

    private void renderTasksPage() {
        card("مهام روتينك", "أضف مهمة، حدّد تصنيفها، وتابع إنجازها خلال اليوم.");
        LinearLayout filters = new LinearLayout(this);
        filters.setOrientation(LinearLayout.HORIZONTAL);
        String[] categories = {"الكل", "عمل", "تعليم", "صحة", "راحة", "عبادة"};
        for (String category : categories) {
            Button filter = button(category, category.equals(taskFilter) ? BLUE : Color.WHITE);
            if (!category.equals(taskFilter)) filter.setTextColor(INK);
            filters.addView(filter, new LinearLayout.LayoutParams(0, dp(42), 1));
            filter.setOnClickListener(view -> {
                taskFilter = category;
                renderPage();
            });
        }
        HorizontalScrollView filterScroll = new HorizontalScrollView(this);
        filterScroll.setHorizontalScrollBarEnabled(false);
        filterScroll.addView(filters);
        content.addView(filterScroll, margin(0, 4, 0, 12));
        renderTaskRows("الكل".equals(taskFilter) ? null : taskFilter);
        Button add = button("+ إضافة مهمة", GREEN);
        content.addView(add, margin(0, 10, 0, 12));
        add.setOnClickListener(view -> showAddTaskDialog());
        sectionTitle("مواعيد الأنشطة");
        String[] scheduleLabels = {"العمل", "المذاكرة", "التمرين", "وقت الفراغ"};
        String[] scheduleKeys = {"work", "study", "exercise", "free"};
        for (int i = 0; i < scheduleLabels.length; i++) {
            String key = scheduleKeys[i];
            card(scheduleLabels[i], preferences.getString("start_" + key, defaultStart(key))
                    + " — " + preferences.getString("end_" + key, defaultEnd(key)));
        }
        Button editSchedule = button("تعديل المواعيد", BLUE);
        content.addView(editSchedule, margin(0, 4, 0, 14));
        editSchedule.setOnClickListener(view -> showScheduleDialog());
    }

    private void renderChallengesPage() {
        card("تحديات الأصدقاء", "أنشئ تحديًا وشارك الكود وكلمة المرور، أو انضم لتحدي أصدقائك.");
        LinearLayout actions = new LinearLayout(this);
        actions.setOrientation(LinearLayout.HORIZONTAL);
        Button create = button("إنشاء تحدٍ", BLUE);
        Button join = button("انضمام", GREEN);
        actions.addView(create, new LinearLayout.LayoutParams(0, dp(48), 1));
        actions.addView(join, new LinearLayout.LayoutParams(0, dp(48), 1));
        content.addView(actions, margin(0, 0, 0, 8));
        create.setOnClickListener(view -> showChallengeDialog(false));
        join.setOnClickListener(view -> showChallengeDialog(true));
        Button refresh = button("تحديث التحديات", Color.WHITE);
        refresh.setTextColor(BLUE);
        content.addView(refresh, fullWidth());
        refresh.setOnClickListener(view -> refreshChallenges(true));
        if (challenges.length() == 0) card("لا توجد تحديات محفوظة", "يمكنك إنشاء تحدٍ أو الانضمام إليه عند الاتصال بالإنترنت.");
        for (int i = 0; i < challenges.length(); i++) {
            JSONObject challenge = challenges.optJSONObject(i);
            if (challenge == null) continue;
            card(challenge.optString("name", "تحدي"), challenge.optInt("days") + " أيام • "
                    + challenge.optInt("members") + " مشتركين • الكود " + challenge.optString("code"));
            JSONArray leaderboard = challenge.optJSONArray("leaderboard");
            if (leaderboard != null) {
                for (int j = 0; j < leaderboard.length(); j++) {
                    JSONObject member = leaderboard.optJSONObject(j);
                    if (member != null) card((j + 1) + ". " + member.optString("name"), member.optInt("score") + " XP");
                }
            }
            Button remove = button(challenge.optBoolean("isOwner") ? "حذف التحدي" : "مغادرة التحدي", Color.WHITE);
            remove.setTextColor(Color.rgb(166, 76, 69));
            content.addView(remove, margin(0, 2, 0, 12));
            String code = challenge.optString("code");
            remove.setOnClickListener(view -> removeChallenge(code));
        }
    }

    private void renderSettingsPage() {
        card("إعدادات المستخدم", userName + "\n" + userEmail);
        sectionTitle("عرض الوقت");
        Spinner format = new Spinner(this);
        ArrayAdapter<String> formatAdapter = new ArrayAdapter<>(this,
                android.R.layout.simple_spinner_dropdown_item, new String[]{"24 ساعة", "12 ساعة"});
        format.setAdapter(formatAdapter);
        format.setSelection("12".equals(timeFormat) ? 1 : 0);
        content.addView(format, margin(0, 0, 0, 10));
        format.setOnItemSelectedListener(new android.widget.AdapterView.OnItemSelectedListener() {
            private boolean initialized;
            @Override public void onItemSelected(android.widget.AdapterView<?> parent, View view, int position, long id) {
                if (initialized) {
                    timeFormat = position == 1 ? "12" : "24";
                    preferences.edit().putString("time_format", timeFormat).apply();
                }
                initialized = true;
            }
            @Override public void onNothingSelected(android.widget.AdapterView<?> parent) {}
        });
        sectionTitle("الأذان");
        Button adhanToggle = button(adhanEnabled ? "الأذان مفعّل — اضغط للإيقاف" : "الأذان متوقف — اضغط للتفعيل",
                adhanEnabled ? GREEN : Color.WHITE);
        if (!adhanEnabled) adhanToggle.setTextColor(INK);
        content.addView(adhanToggle, fullWidth());
        adhanToggle.setOnClickListener(view -> setAdhanEnabled(!adhanEnabled));
        card("ملف الأذان", selectedAdhanUri == null
                ? "سيستخدم التطبيق نطق «الله أكبر» تلقائيًا عند وقت الصلاة."
                : "ملف صوتي محفوظ على هذا الجهاز ويعمل دون إنترنت.");
        Button pickAdhan = button(selectedAdhanUri == null ? "اختيار ملف الأذان" : "تغيير ملف الأذان", BLUE);
        content.addView(pickAdhan, fullWidth());
        pickAdhan.setOnClickListener(view -> chooseAdhanFile());
        Button playAdhan = button("تجربة ملف الأذان", Color.WHITE);
        playAdhan.setTextColor(BLUE);
        content.addView(playAdhan, margin(0, 5, 0, 10));
        playAdhan.setOnClickListener(view -> playAdhan());
        content.addView(text("مستوى صوت الأذان", 13, MUTED, false), margin(0, 3, 0, 0));
        SeekBar adhanLevel = new SeekBar(this);
        adhanLevel.setMax(100);
        adhanLevel.setProgress(adhanVolume);
        content.addView(adhanLevel, margin(0, 0, 0, 8));
        adhanLevel.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar bar, int value, boolean fromUser) {
                if (!fromUser) return;
                adhanVolume = value;
                preferences.edit().putInt("adhan_volume", value).apply();
                if (player != null) player.setVolume(value / 100f, value / 100f);
            }
            @Override public void onStartTrackingTouch(SeekBar bar) {}
            @Override public void onStopTrackingTouch(SeekBar bar) {}
        });
        Button library = button("فتح مكتبة الموسيقى", Color.WHITE);
        library.setTextColor(BLUE);
        content.addView(library, margin(0, 4, 0, 12));
        library.setOnClickListener(view -> navigate("library"));
        Button password = button("تغيير كلمة المرور", Color.WHITE);
        password.setTextColor(INK);
        content.addView(password, fullWidth());
        password.setOnClickListener(view -> showChangePasswordDialog());
        Button logout = button("تسجيل الخروج", Color.rgb(166, 76, 69));
        content.addView(logout, margin(0, 12, 0, 12));
        logout.setOnClickListener(view -> logout());
        card("الخصوصية والتخزين", "بيانات الروتين والصوت تحفظ على هذا الجهاز. الحسابات والتحديات تتزامن مع خادم روتيني عند الاتصال.");
    }

    private void renderLibraryPage() {
        card("مكتبة الأصوات", "أضف ملفاتك الصوتية من الهاتف وشغّلها أثناء العمل أو المذاكرة.");
        Spinner categories = new Spinner(this);
        categories.setAdapter(new ArrayAdapter<>(this,
                android.R.layout.simple_spinner_dropdown_item, LIBRARY_CATEGORIES));
        categories.setSelection(libraryCategory);
        content.addView(categories, margin(0, 0, 0, 8));
        categories.setOnItemSelectedListener(new android.widget.AdapterView.OnItemSelectedListener() {
            private boolean initialized;
            @Override public void onItemSelected(android.widget.AdapterView<?> parent, View view, int position, long id) {
                if (initialized && libraryCategory != position) {
                    libraryCategory = position;
                    renderPage();
                }
                initialized = true;
            }
            @Override public void onNothingSelected(android.widget.AdapterView<?> parent) {}
        });
        LinearLayout controls = new LinearLayout(this);
        controls.setOrientation(LinearLayout.HORIZONTAL);
        Button add = button("+ إضافة صوت", BLUE);
        Button previous = button("السابق", Color.WHITE);
        previous.setTextColor(INK);
        Button playPause = button(player != null && playerPrepared && player.isPlaying() ? "إيقاف" : "تشغيل", GREEN);
        Button next = button("التالي", Color.WHITE);
        next.setTextColor(INK);
        controls.addView(previous, new LinearLayout.LayoutParams(0, dp(48), 1));
        controls.addView(playPause, new LinearLayout.LayoutParams(0, dp(48), 1));
        controls.addView(next, new LinearLayout.LayoutParams(0, dp(48), 1));
        content.addView(add, fullWidth());
        content.addView(controls, margin(0, 5, 0, 8));
        add.setOnClickListener(view -> chooseMusicFiles());
        previous.setOnClickListener(view -> stepMusic(-1));
        playPause.setOnClickListener(view -> toggleMusicPlayback());
        next.setOnClickListener(view -> stepMusic(1));
        LinearLayout modes = new LinearLayout(this);
        Button shuffle = button(shuffleMusic ? "العشوائي: يعمل" : "العشوائي: متوقف", Color.WHITE);
        shuffle.setTextColor(BLUE);
        Button repeat = button(repeatMusic ? "التكرار: يعمل" : "التكرار: متوقف", Color.WHITE);
        repeat.setTextColor(BLUE);
        modes.addView(shuffle, new LinearLayout.LayoutParams(0, dp(44), 1));
        modes.addView(repeat, new LinearLayout.LayoutParams(0, dp(44), 1));
        content.addView(modes);
        content.addView(text("مستوى الصوت", 13, MUTED, false), margin(0, 8, 0, 0));
        SeekBar volume = new SeekBar(this);
        volume.setMax(100);
        volume.setProgress(musicVolume);
        content.addView(volume, margin(0, 0, 0, 8));
        volume.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar bar, int value, boolean fromUser) {
                if (!fromUser) return;
                musicVolume = value;
                preferences.edit().putInt("music_volume", value).apply();
                if (player != null) player.setVolume(value / 100f, value / 100f);
            }
            @Override public void onStartTrackingTouch(SeekBar bar) {}
            @Override public void onStopTrackingTouch(SeekBar bar) {}
        });
        shuffle.setOnClickListener(view -> {
            shuffleMusic = !shuffleMusic;
            preferences.edit().putBoolean("music_shuffle", shuffleMusic).apply();
            renderPage();
        });
        repeat.setOnClickListener(view -> {
            repeatMusic = !repeatMusic;
            preferences.edit().putBoolean("music_repeat", repeatMusic).apply();
            renderPage();
        });
        if (musicFiles.length() == 0) card("لا توجد ملفات في هذه القائمة", "اضغط «إضافة صوت» لاختيار ملفات MP3 أو WAV من جهازك.");
        for (int i = 0; i < musicFiles.length(); i++) {
            JSONObject sound = musicFiles.optJSONObject(i);
            if (sound == null || sound.optInt("category") != libraryCategory) continue;
            final int index = i;
            Button soundRow = button((playingIndex == i ? "▶  " : "♪  ")
                    + sound.optString("name", "ملف صوتي"), Color.WHITE);
            soundRow.setTextColor(INK);
            content.addView(soundRow, margin(0, 3, 0, 4));
            soundRow.setOnClickListener(view -> playMusic(index));
            TextView remove = text("حذف من القائمة", 12, Color.rgb(166, 76, 69), false);
            remove.setGravity(Gravity.END);
            content.addView(remove, margin(0, 0, 4, 8));
            remove.setOnClickListener(view -> removeMusic(index));
        }
        if (player != null && playerPrepared && player.isPlaying()) {
            SeekBar seek = new SeekBar(this);
            seek.setMax(Math.max(1, player.getDuration()));
            seek.setProgress(player.getCurrentPosition());
            content.addView(seek, margin(0, 0, 0, 8));
            seek.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
                @Override public void onProgressChanged(SeekBar bar, int progress, boolean fromUser) {
                    if (fromUser && player != null) player.seekTo(progress);
                }
                @Override public void onStartTrackingTouch(SeekBar bar) {}
                @Override public void onStopTrackingTouch(SeekBar bar) {}
            });
        }
    }

    private void renderLevelsPage() {
        int level = xp / 500 + 1;
        int levelProgress = xp % 500;
        card("المستوى " + level, xp + " XP   •   " + levelProgress + " / 500 XP للمستوى التالي");
        sectionTitle("إنجازاتك");
        addAchievement("البداية", "أكمل أول مهمة", completedTaskCount() > 0);
        addAchievement("همة عالية", "اجمع 1000 نقطة خبرة", xp >= 1000);
        addAchievement("جلسة تركيز", "أكمل جلسة تركيز", completedSessions > 0);
        addAchievement("استغفار", "أكمل 100 مرة استغفار", tasbihCycles > 0 || tasbih >= 100);
        addAchievement("صاحب تحديات", "انضم إلى تحدٍ مع الأصدقاء", challenges.length() > 0);
        addAchievement("محافظ على الصلاة", "سجّل أداء صلاة اليوم", prayerDoneToday());
    }

    private void addAchievement(String name, String description, boolean unlocked) {
        card((unlocked ? "✓  " : "○  ") + name, description + (unlocked ? " • مكتمل" : ""));
    }

    private void renderTaskRows(String category) {
        for (int i = 0; i < tasks.length(); i++) {
            JSONObject task = tasks.optJSONObject(i);
            if (task == null) continue;
            if (category != null && !category.equals(task.optString("category"))) continue;
            final String id = task.optString("id");
            boolean done = task.optBoolean("done");
            LinearLayout row = new LinearLayout(this);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setPadding(dp(10), dp(9), dp(10), dp(9));
            row.setBackground(roundedBackground(done ? Color.rgb(247, 250, 253) : Color.WHITE, 14, BORDER));
            TextView icon = text(taskIcon(id), 18, BLUE, true);
            icon.setGravity(Gravity.CENTER);
            icon.setBackground(roundedBackground(Color.rgb(222, 235, 248), 11, Color.TRANSPARENT));
            row.addView(icon, new LinearLayout.LayoutParams(dp(42), dp(42)));
            LinearLayout info = new LinearLayout(this);
            info.setOrientation(LinearLayout.VERTICAL);
            info.setPadding(dp(10), 0, dp(5), 0);
            info.addView(text(task.optString("title"), 14, done ? MUTED : INK, true));
            String subtitle = task.optString("category") + taskTime(task);
            info.addView(text(subtitle, 11, MUTED, false), margin(0, 3, 0, 0));
            row.addView(info, new LinearLayout.LayoutParams(0, -2, 1));
            TextView check = text(done ? "✓" : "○", 20, done ? GREEN : MUTED, true);
            check.setGravity(Gravity.CENTER);
            row.addView(check, new LinearLayout.LayoutParams(dp(32), dp(42)));
            content.addView(row, margin(0, 3, 0, 4));
            row.setOnClickListener(view -> toggleTask(id));
            if (!isDefaultTask(id)) {
                TextView delete = text("حذف المهمة", 11, Color.rgb(166, 76, 69), false);
                delete.setGravity(Gravity.END);
                delete.setPadding(0, dp(2), dp(8), dp(3));
                content.addView(delete, margin(0, 0, 4, 6));
                delete.setOnClickListener(view -> deleteTask(id));
            }
        }
    }

    private void addNavigation() {
        LinearLayout nav = new LinearLayout(this);
        nav.setOrientation(LinearLayout.HORIZONTAL);
        nav.setGravity(Gravity.CENTER);
        nav.setBackgroundColor(Color.WHITE);
        nav.setPadding(dp(5), dp(5), dp(5), dp(5));
        nav.setElevation(dp(8));
        String[] pages = {"today", "prayer", "tasks", "challenges", "more"};
        String[] labels = {"اليوم", "الصلاة", "مهامي", "التحدي", "المزيد"};
        String[] icons = {"⌂", "☾", "✓", "♧", "•••"};
        for (int i = 0; i < pages.length; i++) {
            final String page = pages[i];
            boolean active = currentPage.equals(page)
                    || ("more".equals(page) && ("library".equals(currentPage)
                    || "levels".equals(currentPage) || "settings".equals(currentPage)));
            LinearLayout tab = new LinearLayout(this);
            tab.setOrientation(LinearLayout.VERTICAL);
            tab.setGravity(Gravity.CENTER);
            tab.setPadding(dp(3), dp(4), dp(3), dp(3));
            tab.setBackground(roundedBackground(active ? Color.rgb(222, 235, 248) : Color.TRANSPARENT,
                    12, Color.TRANSPARENT));
            tab.addView(text(icons[i], 18, active ? BLUE : MUTED, true));
            tab.addView(text(labels[i], 10, active ? BLUE : MUTED, active));
            nav.addView(tab, new LinearLayout.LayoutParams(0, dp(52), 1));
            tab.setOnClickListener(view -> {
                if (!"more".equals(page)) {
                    navigate(page);
                    return;
                }
                PopupMenu menu = new PopupMenu(this, tab);
                menu.getMenu().add("الأصوات").setOnMenuItemClickListener(item -> {
                    navigate("library");
                    return true;
                });
                menu.getMenu().add("المستوى والإحصائيات").setOnMenuItemClickListener(item -> {
                    navigate("levels");
                    return true;
                });
                menu.getMenu().add("الخيارات").setOnMenuItemClickListener(item -> {
                    navigate("settings");
                    return true;
                });
                menu.show();
            });
        }
        root.addView(nav, new LinearLayout.LayoutParams(-1, dp(64)));
    }

    private String taskIcon(String id) {
        switch (id) {
            case "prayer": return "☾";
            case "work": return "▣";
            case "study": return "✎";
            case "exercise": return "⚡";
            case "focus": return "◷";
            case "free": return "☼";
            default: return "✦";
        }
    }

    private void navigate(String page) {
        currentPage = page;
        renderPage();
        if ("prayer".equals(page)) refreshPrayerTimes(false);
        if ("challenges".equals(page)) refreshChallenges(false);
    }

    private void toggleTask(String id) {
        JSONObject task = findTask(id);
        if (task == null) return;
        boolean completed = !task.optBoolean("done");
        try {
            task.put("done", completed);
        } catch (JSONException error) {
            toast("تعذر حفظ المهمة");
            return;
        }
        if (completed) {
            String claim = "task_claim_" + todayKey() + "_" + id;
            if (!preferences.getBoolean(claim, false)) {
                xp += 40;
                preferences.edit().putBoolean(claim, true).apply();
            }
        }
        saveLocalState();
        renderPage();
        syncScore();
    }

    private void deleteTask(String id) {
        JSONArray updated = new JSONArray();
        for (int i = 0; i < tasks.length(); i++) {
            JSONObject task = tasks.optJSONObject(i);
            if (task != null && !id.equals(task.optString("id"))) updated.put(task);
        }
        tasks = updated;
        saveLocalState();
        renderPage();
    }

    private void showAddTaskDialog() {
        LinearLayout form = verticalForm();
        EditText title = field("اسم المهمة", false);
        Spinner category = new Spinner(this);
        String[] categories = {"عام", "عمل", "تعليم", "صحة", "عبادة", "راحة"};
        category.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, categories));
        form.addView(title);
        form.addView(category, margin(0, 8, 0, 0));
        new AlertDialog.Builder(this).setTitle("إضافة مهمة")
                .setView(form).setNegativeButton("إلغاء", null)
                .setPositiveButton("إضافة", (dialog, which) -> {
                    String name = title.getText().toString().trim();
                    if (name.isEmpty()) {
                        toast("اكتب اسم المهمة");
                        return;
                    }
                    JSONObject task = new JSONObject();
                    try {
                        task.put("id", "custom-" + System.currentTimeMillis());
                        task.put("title", name);
                        task.put("category", category.getSelectedItem().toString());
                        task.put("done", false);
                        tasks.put(task);
                        saveLocalState();
                        renderPage();
                    } catch (JSONException error) {
                        toast("تعذر إضافة المهمة");
                    }
                }).show();
    }

    private void showScheduleDialog() {
        String[] labels = {"العمل", "المذاكرة", "التمرين", "وقت الفراغ"};
        String[] keys = {"work", "study", "exercise", "free"};
        LinearLayout form = verticalForm();
        EditText[][] fields = new EditText[keys.length][2];
        for (int i = 0; i < keys.length; i++) {
            form.addView(text(labels[i], 15, INK, true));
            LinearLayout row = new LinearLayout(this);
            fields[i][0] = field("من (HH:MM)", false);
            fields[i][0].setInputType(2);
            fields[i][0].setText(preferences.getString("start_" + keys[i], defaultStart(keys[i])));
            fields[i][1] = field("إلى (HH:MM)", false);
            fields[i][1].setInputType(2);
            fields[i][1].setText(preferences.getString("end_" + keys[i], defaultEnd(keys[i])));
            row.addView(fields[i][0], new LinearLayout.LayoutParams(0, dp(52), 1));
            row.addView(fields[i][1], new LinearLayout.LayoutParams(0, dp(52), 1));
            form.addView(row, margin(0, 3, 0, 8));
        }
        new AlertDialog.Builder(this).setTitle("مواعيد الأنشطة").setView(form)
                .setNegativeButton("إلغاء", null)
                .setPositiveButton("حفظ", (dialog, which) -> {
                    android.content.SharedPreferences.Editor editor = preferences.edit();
                    for (int i = 0; i < keys.length; i++) {
                        editor.putString("start_" + keys[i], fields[i][0].getText().toString().trim());
                        editor.putString("end_" + keys[i], fields[i][1].getText().toString().trim());
                    }
                    editor.apply();
                    renderPage();
                }).show();
    }

    private void showTimerSettings() {
        LinearLayout form = verticalForm();
        EditText sessions = numericField("عدد الجلسات", sessionCount);
        EditText focus = numericField("دقائق التركيز", focusMinutesSetting);
        EditText rest = numericField("دقائق الراحة", breakMinutesSetting);
        form.addView(sessions);
        form.addView(focus, margin(0, 8, 0, 0));
        form.addView(rest, margin(0, 8, 0, 0));
        new AlertDialog.Builder(this).setTitle("إعداد الجلسة").setView(form)
                .setNegativeButton("إلغاء", null)
                .setPositiveButton("حفظ", (dialog, which) -> {
                    sessionCount = boundedValue(sessions, 5, 1, 12);
                    focusMinutesSetting = boundedValue(focus, 50, 5, 180);
                    breakMinutesSetting = boundedValue(rest, 10, 1, 60);
                    timerSeconds = focusMinutesSetting * 60;
                    preferences.edit().putInt("session_count", sessionCount)
                            .putInt("focus_setting", focusMinutesSetting)
                            .putInt("break_setting", breakMinutesSetting).apply();
                    renderPage();
                }).show();
    }

    private void toggleTimer() {
        if (!timerRunning && cycleSessions == 0) breakPhase = false;
        timerRunning = !timerRunning;
        if (timerRunning) {
            timerHandler.removeCallbacks(timerTick);
            if (timerSeconds <= 0) timerSeconds = focusMinutesSetting * 60;
            timerHandler.postDelayed(timerTick, 1000);
            showFocusDialog();
        } else {
            timerHandler.removeCallbacks(timerTick);
            if (focusDialog != null) focusDialog.dismiss();
            renderPage();
        }
    }

    private void showFocusDialog() {
        if (isFinishing()) return;
        focusDialog = new Dialog(this);
        focusDialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setGravity(Gravity.CENTER);
        panel.setPadding(dp(24), dp(24), dp(24), dp(24));
        panel.setBackgroundColor(Color.BLACK);
        TextView clock = text((breakPhase ? "وقت الراحة\n" : "جلسة التركيز\n")
                + formatDuration(timerSeconds), 56, Color.WHITE, true);
        clock.setGravity(Gravity.CENTER);
        panel.addView(clock, new LinearLayout.LayoutParams(-1, 0, 1));
        Button pause = button(timerRunning ? "إيقاف مؤقت" : "استئناف", Color.DKGRAY);
        panel.addView(pause, fullWidth());
        Button stop = button("إنهاء الجلسة", Color.DKGRAY);
        panel.addView(stop, margin(0, 8, 0, 0));
        pause.setOnClickListener(view -> {
            timerRunning = !timerRunning;
            if (timerRunning) timerHandler.postDelayed(timerTick, 1000);
            else timerHandler.removeCallbacks(timerTick);
            pause.setText(timerRunning ? "إيقاف مؤقت" : "استئناف");
            renderPage();
        });
        stop.setOnClickListener(view -> {
            timerRunning = false;
            timerHandler.removeCallbacks(timerTick);
            breakPhase = false;
            preferences.edit().putBoolean("break_phase", false).apply();
            timerSeconds = focusMinutesSetting * 60;
            focusDialog.dismiss();
            renderPage();
        });
        focusDialog.setContentView(panel);
        focusDialog.setCancelable(false);
        Window window = focusDialog.getWindow();
        if (window != null) {
            window.setBackgroundDrawableResource(android.R.color.transparent);
            window.setLayout(-1, -1);
            window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        }
        focusDialog.show();
        if (window != null) window.setLayout(-1, -1);
    }

    private void updateFocusDialog() {
        if (focusDialog != null && focusDialog.isShowing()) {
            View view = focusDialog.findViewById(android.R.id.content);
            if (view instanceof ViewGroup) updateFirstText((ViewGroup) view, formatDuration(timerSeconds));
        }
    }

    private void updateFirstText(ViewGroup group, String value) {
        for (int i = 0; i < group.getChildCount(); i++) {
            View child = group.getChildAt(i);
            if (child instanceof TextView && !(child instanceof Button)) {
                ((TextView) child).setText((breakPhase ? "وقت الراحة\n" : "جلسة التركيز\n") + value);
                return;
            }
            if (child instanceof ViewGroup) updateFirstText((ViewGroup) child, value);
        }
    }

    private void addTasbih() {
        tasbih++;
        xp++;
        if (tasbih % 100 == 0) xp += 10;
        if (tasbih >= 10_000) {
            tasbih = 0;
            tasbihCycles++;
        }
        saveLocalState();
        renderPage();
        syncScore();
    }

    private void markPrayer(int index) {
        String key = "prayer_done_" + todayKey() + "_" + index;
        if (preferences.getBoolean(key, false)) {
            toast("تم تسجيل هذه الصلاة بالفعل اليوم");
            return;
        }
        preferences.edit().putBoolean(key, true).apply();
        xp += 10;
        saveLocalState();
        renderPage();
        syncScore();
    }

    private void refreshPrayerTimes(boolean showMessage) {
        String path = "/api/prayer-times?governorate=" + regionKey;
        background(() -> api.get(path), result -> {
            prayerTimes = result;
            preferences.edit().putString("prayer_times", result.toString())
                    .putString("prayer_region", regionKey).apply();
            if (adhanEnabled) scheduleAdhanAlarms(result.optJSONObject("timings"));
            if (currentPage.equals("prayer")) renderPage();
            if (showMessage) toast("تم تحديث مواقيت الصلاة");
        }, error -> {
            if (showMessage) toast("تعذر التحديث؛ نعرض آخر بيانات محفوظة إن وجدت");
        });
    }

    private void setAdhanEnabled(boolean enabled) {
        adhanEnabled = enabled;
        preferences.edit().putBoolean("adhan_enabled", enabled).apply();
        if (!enabled) {
            AdhanAlarmReceiver.cancelAll(this);
            stopService(new Intent(this, AdhanPlaybackService.class));
            toast("تم إيقاف تنبيه الأذان");
            renderPage();
            return;
        }
        if (Build.VERSION.SDK_INT >= 33) {
            requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS}, 23);
        }
        if (Build.VERSION.SDK_INT >= 31) {
            AlarmManager manager = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
            if (manager != null && !manager.canScheduleExactAlarms()) {
                try {
                    startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM));
                } catch (Exception error) {
                    toast("اسمح بالتنبيهات الدقيقة من إعدادات التطبيق");
                }
            }
        }
        JSONObject timings = prayerTimes.optJSONObject("timings");
        if (timings == null) {
            toast("تحتاج مواقيت الصلاة المحفوظة لتفعيل الأذان");
            refreshPrayerTimes(false);
        } else {
            scheduleAdhanAlarms(timings);
            toast("تم تفعيل تنبيه الأذان");
        }
        renderPage();
    }

    private void scheduleAdhanAlarms(JSONObject timings) {
        if (timings == null || !adhanEnabled) return;
        AdhanAlarmReceiver.scheduleAll(this, timings);
    }

    private void chooseMusicFiles() {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("audio/*");
        intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
        try {
            startActivityForResult(intent, 20);
        } catch (android.content.ActivityNotFoundException error) {
            toast("لا يوجد تطبيق لاختيار ملفات الصوت");
        }
    }

    private void addMusicUri(Uri uri) {
        try {
            getContentResolver().takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
        } catch (SecurityException error) {
            android.util.Log.w("RoutiniMusic", "Could not persist audio-file access", error);
        }
        String displayName = uri.getLastPathSegment();
        JSONObject sound = new JSONObject();
        try {
            sound.put("uri", uri.toString());
            sound.put("name", displayName == null ? "ملف صوتي" : displayName);
            sound.put("category", libraryCategory);
            musicFiles.put(sound);
            preferences.edit().putString("music_files", musicFiles.toString()).apply();
        } catch (JSONException error) {
            toast("تعذر حفظ الملف في المكتبة");
        }
    }

    private void playMusic(int index) {
        JSONObject sound = musicFiles.optJSONObject(index);
        if (sound == null) return;
        releasePlayer();
        try {
            playingIndex = index;
            player = new MediaPlayer();
            player.setVolume(musicVolume / 100f, musicVolume / 100f);
            player.setDataSource(this, Uri.parse(sound.getString("uri")));
            player.setOnPreparedListener(media -> {
                playerPrepared = true;
                media.start();
                if (currentPage.equals("library")) renderPage();
            });
            player.setOnCompletionListener(media -> {
                if (repeatMusic) playMusic(index);
                else if (index + 1 < musicFiles.length()) playMusic(index + 1);
                else {
                    releasePlayer();
                    playingIndex = -1;
                    if (currentPage.equals("library")) renderPage();
                }
            });
            player.setOnErrorListener((media, what, extra) -> {
                releasePlayer();
                toast("تعذر تشغيل الملف الصوتي");
                return true;
            });
            player.prepareAsync();
        } catch (Exception error) {
            releasePlayer();
            toast("تعذر فتح الملف الصوتي");
        }
    }

    private void toggleMusicPlayback() {
        if (player != null) {
            if (!playerPrepared) return;
            if (player.isPlaying()) player.pause();
            else player.start();
            renderPage();
            return;
        }
        if (musicFiles.length() == 0) {
            chooseMusicFiles();
            return;
        }
        int next = playingIndex >= 0 ? playingIndex : 0;
        if (shuffleMusic && musicFiles.length() > 1) {
            next = (int) (Math.random() * musicFiles.length());
        }
        playMusic(next);
    }

    private void stepMusic(int direction) {
        if (musicFiles.length() == 0) {
            toast("أضف ملفات صوتية إلى المكتبة أولًا");
            return;
        }
        int next = playingIndex < 0 ? 0 : (playingIndex + direction + musicFiles.length()) % musicFiles.length();
        if (shuffleMusic && musicFiles.length() > 1) {
            next = (int) (Math.random() * musicFiles.length());
        }
        playMusic(next);
    }

    private void removeMusic(int index) {
        JSONArray updated = new JSONArray();
        for (int i = 0; i < musicFiles.length(); i++) {
            if (i != index) updated.put(musicFiles.optJSONObject(i));
        }
        if (playingIndex == index) {
            releasePlayer();
            playingIndex = -1;
        }
        musicFiles = updated;
        preferences.edit().putString("music_files", musicFiles.toString()).apply();
        renderPage();
    }

    private void releasePlayer() {
        if (player != null) {
            player.release();
            player = null;
        }
        playerPrepared = false;
    }

    private boolean prayerDoneToday() {
        for (int i = 0; i < PRAYER_KEYS.length; i++) {
            if (preferences.getBoolean("prayer_done_" + todayKey() + "_" + i, false)) return true;
        }
        return false;
    }

    private void refreshChallenges(boolean showMessage) {
        background(() -> api.get("/api/challenges"), result -> {
            challenges = result.optJSONArray("challenges");
            if (challenges == null) challenges = new JSONArray();
            preferences.edit().putString("challenges", challenges.toString()).apply();
            if (currentPage.equals("challenges")) renderPage();
            if (showMessage) toast("تم تحديث التحديات");
        }, error -> {
            if (showMessage) toast(error.getMessage());
        });
    }

    private void loadSharedData() {
        background(() -> api.get("/api/prayer-times?governorate=" + regionKey), result -> {
            prayerTimes = result;
            preferences.edit().putString("prayer_times", result.toString()).apply();
            renderPage();
        }, error -> android.util.Log.w("RoutiniSync", "Prayer-time refresh failed; using cached data", error));
        refreshChallenges(false);
        currentPage = "today";
        renderPage();
    }

    private void showChallengeDialog(boolean join) {
        LinearLayout form = verticalForm();
        EditText nameOrCode = field(join ? "كود التحدي" : "اسم التحدي", false);
        EditText password = field("كلمة المرور", true);
        EditText days = numericField("عدد الأيام", 7);
        form.addView(nameOrCode);
        if (!join) form.addView(days, margin(0, 8, 0, 0));
        form.addView(password, margin(0, 8, 0, 0));
        new AlertDialog.Builder(this).setTitle(join ? "الانضمام إلى تحدٍ" : "إنشاء تحدٍ")
                .setView(form).setNegativeButton("إلغاء", null)
                .setPositiveButton(join ? "انضمام" : "إنشاء", (dialog, which) -> {
                    JSONObject body = new JSONObject();
                    String endpoint;
                    try {
                        body.put("password", password.getText().toString());
                        body.put("score", xp);
                        if (join) {
                            body.put("code", nameOrCode.getText().toString().trim());
                            endpoint = "/api/challenges/join";
                        } else {
                            body.put("name", nameOrCode.getText().toString().trim());
                            body.put("days", boundedValue(days, 7, 1, 30));
                            endpoint = "/api/challenges";
                        }
                    } catch (JSONException error) {
                        toast("تعذر تجهيز بيانات التحدي");
                        return;
                    }
                    final String apiPath = endpoint;
                    background(() -> api.post(apiPath, body), result -> {
                        JSONObject challenge = result.optJSONObject("challenge");
                        if (challenge != null && !join) {
                            new AlertDialog.Builder(this).setTitle("تم إنشاء التحدي")
                                    .setMessage("شارك هذا الكود مع أصدقائك: " + challenge.optString("code"))
                                    .setPositiveButton("حسنًا", null).show();
                        }
                        refreshChallenges(false);
                    }, error -> toast(error.getMessage()));
                }).show();
    }

    private void removeChallenge(String code) {
        new AlertDialog.Builder(this).setMessage("هل تريد حذف التحدي أو مغادرته؟")
                .setNegativeButton("إلغاء", null)
                .setPositiveButton("متابعة", (dialog, which) ->
                        background(() -> api.delete("/api/challenges/" + code), result -> refreshChallenges(false),
                                error -> toast(error.getMessage()))).show();
    }

    private void showChangePasswordDialog() {
        LinearLayout form = verticalForm();
        EditText oldPassword = field("كلمة المرور الحالية", true);
        EditText newPassword = field("كلمة المرور الجديدة (8 أحرف)", true);
        form.addView(oldPassword);
        form.addView(newPassword, margin(0, 8, 0, 0));
        new AlertDialog.Builder(this).setTitle("تغيير كلمة المرور").setView(form)
                .setNegativeButton("إلغاء", null)
                .setPositiveButton("حفظ", (dialog, which) -> {
                    JSONObject body = new JSONObject();
                    try {
                        body.put("oldPassword", oldPassword.getText().toString());
                        body.put("newPassword", newPassword.getText().toString());
                    } catch (JSONException error) {
                        toast("تعذر تجهيز الطلب");
                        return;
                    }
                    background(() -> api.post("/api/password/change", body),
                            result -> toast("تم تغيير كلمة المرور"), error -> toast(error.getMessage()));
                }).show();
    }

    private void showForgotPasswordDialog(String currentEmail) {
        EditText email = field("البريد الإلكتروني", false);
        email.setInputType(33);
        email.setText(currentEmail);
        new AlertDialog.Builder(this).setTitle("استعادة كلمة المرور").setMessage("سنرسل رمز استعادة إلى بريدك الإلكتروني.")
                .setView(email).setNegativeButton("إلغاء", null)
                .setPositiveButton("إرسال الرمز", (dialog, which) -> {
                    String address = email.getText().toString().trim();
                    JSONObject body = new JSONObject();
                    try {
                        body.put("email", address);
                    } catch (JSONException error) {
                        toast("تعذر تجهيز الطلب");
                        return;
                    }
                    background(() -> api.post("/api/password/reset-request", body), result -> {
                        EditText code = field("رمز الاستعادة المكوّن من 6 أرقام", false);
                        code.setInputType(2);
                        EditText newPassword = field("كلمة المرور الجديدة", true);
                        LinearLayout form = verticalForm();
                        form.addView(code);
                        form.addView(newPassword, margin(0, 8, 0, 0));
                        new AlertDialog.Builder(this).setTitle("تعيين كلمة مرور جديدة")
                                .setView(form).setNegativeButton("إلغاء", null)
                                .setPositiveButton("حفظ", (resetDialog, resetWhich) -> {
                                    JSONObject resetBody = new JSONObject();
                                    try {
                                        resetBody.put("email", address);
                                        resetBody.put("code", code.getText().toString().trim());
                                        resetBody.put("password", newPassword.getText().toString());
                                    } catch (JSONException error) {
                                        toast("تعذر تجهيز طلب إعادة التعيين");
                                        return;
                                    }
                                    background(() -> api.post("/api/password/reset", resetBody),
                                            resetResult -> toast("تم تغيير كلمة المرور. سجّل الدخول من جديد."),
                                            error -> toast(error.getMessage()));
                                }).show();
                    }, error -> toast(error.getMessage()));
                }).show();
    }

    private void chooseAdhanFile() {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("audio/*");
        try {
            startActivityForResult(intent, 19);
        } catch (android.content.ActivityNotFoundException error) {
            toast("لا يوجد تطبيق لاختيار ملف صوتي");
        }
    }

    private void playAdhan() {
        if (selectedAdhanUri == null) {
            toast("اختر ملف الأذان أولًا");
            return;
        }
        try {
            if (player != null) {
                player.release();
                player = null;
            }
            playerPrepared = false;
            player = new MediaPlayer();
            player.setVolume(adhanVolume / 100f, adhanVolume / 100f);
            player.setDataSource(this, selectedAdhanUri);
            player.setOnPreparedListener(media -> {
                playerPrepared = true;
                media.start();
            });
            player.setOnCompletionListener(media -> {
                media.release();
                player = null;
                playerPrepared = false;
            });
            player.setOnErrorListener((media, what, extra) -> {
                media.release();
                player = null;
                playerPrepared = false;
                toast("تعذر تشغيل ملف الأذان");
                return true;
            });
            player.prepareAsync();
        } catch (Exception error) {
            toast("تعذر فتح ملف الأذان: " + error.getMessage());
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (resultCode != RESULT_OK || data == null) return;
        if (requestCode == 19 && data.getData() != null) {
            selectedAdhanUri = data.getData();
            try {
                getContentResolver().takePersistableUriPermission(selectedAdhanUri,
                        Intent.FLAG_GRANT_READ_URI_PERMISSION);
            } catch (SecurityException error) {
                toast("تعذر الاحتفاظ بصلاحية ملف الأذان");
            }
            preferences.edit().putString("adhan_uri", selectedAdhanUri.toString()).apply();
            renderPage();
        } else if (requestCode == 20) {
            if (data.getClipData() != null) {
                for (int i = 0; i < data.getClipData().getItemCount(); i++) {
                    Uri uri = data.getClipData().getItemAt(i).getUri();
                    if (uri != null) addMusicUri(uri);
                }
            } else if (data.getData() != null) {
                addMusicUri(data.getData());
            }
            renderPage();
        }
    }

    private void logout() {
        background(() -> api.post("/api/logout", new JSONObject()),
                result -> finishLogout(),
                error -> {
                    android.util.Log.w("RoutiniAuth", "Server logout failed; clearing this device session", error);
                    finishLogout();
                });
    }

    private void finishLogout() {
        secureCookie.clear();
        userEmail = "";
        userName = "";
        sessionPreferences.edit().remove("user_email").remove("user_name").apply();
        if (player != null) {
            player.release();
            player = null;
        }
        renderStartup();
    }

    private void syncScore() {
        preferences.edit().putInt("pending_score", xp).apply();
        JSONObject body = new JSONObject();
        try {
            body.put("score", xp);
        } catch (JSONException error) {
            android.util.Log.e("RoutiniSync", "Could not prepare challenge score", error);
            return;
        }
        background(() -> api.post("/api/challenges/score", body),
                result -> preferences.edit().remove("pending_score").apply(),
                error -> android.util.Log.w("RoutiniSync", "Challenge score will sync when online", error));
    }

    private void background(CheckedSupplier<JSONObject> task, UiCallback<JSONObject> success,
                            UiCallback<Exception> failure) {
        network.execute(() -> {
            try {
                JSONObject result = task.get();
                runOnUiThread(() -> {
                    if (!isFinishing()) success.accept(result);
                });
            } catch (Exception error) {
                runOnUiThread(() -> {
                    if (!isFinishing()) failure.accept(error);
                });
            }
        });
    }

    private interface CheckedSupplier<T> {
        T get() throws Exception;
    }

    private interface UiCallback<T> {
        void accept(T value);
    }

    private void saveLocalState() {
        preferences.edit().putInt("xp", xp).putInt("tasbih", tasbih)
                .putInt("tasbih_cycles", tasbihCycles).putInt("focus_minutes", focusMinutes)
                .putString("tasks", tasks.toString()).putString("task_date", todayKey()).apply();
    }

    private void applySystemInsets(View view) {
        view.setOnApplyWindowInsetsListener((target, insets) -> {
            int top;
            int bottom;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                Insets systemBars = insets.getInsets(WindowInsets.Type.systemBars());
                top = systemBars.top;
                bottom = systemBars.bottom;
            } else {
                top = insets.getSystemWindowInsetTop();
                bottom = insets.getSystemWindowInsetBottom();
            }
            target.setPadding(0, top, 0, bottom);
            return insets;
        });
    }

    private void saveUser() {
        sessionPreferences.edit().putString("user_name", userName).putString("user_email", userEmail)
                .putString("data_store_name", localStoreName(userEmail)).apply();
    }

    private String localStoreName(String email) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(email.toLowerCase(Locale.ROOT).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            StringBuilder key = new StringBuilder("routini_data_");
            for (byte value : digest) key.append(String.format(Locale.US, "%02x", value & 0xff));
            return key.toString();
        } catch (NoSuchAlgorithmException error) {
            throw new IllegalStateException("SHA-256 is required to isolate local account data", error);
        }
    }

    private JSONArray defaultTasks() {
        JSONArray result = new JSONArray();
        for (int i = 0; i < TASK_IDS.length; i++) {
            JSONObject task = new JSONObject();
            try {
                task.put("id", TASK_IDS[i]);
                task.put("title", TASK_NAMES[i]);
                task.put("category", TASK_CATEGORIES[i]);
                task.put("done", false);
                result.put(task);
            } catch (JSONException ignored) {}
        }
        return result;
    }

    private JSONObject findTask(String id) {
        for (int i = 0; i < tasks.length(); i++) {
            JSONObject task = tasks.optJSONObject(i);
            if (task != null && id.equals(task.optString("id"))) return task;
        }
        return null;
    }

    private boolean isDefaultTask(String id) {
        for (String taskId : TASK_IDS) if (taskId.equals(id)) return true;
        return false;
    }

    private int completedTaskCount() {
        int count = 0;
        for (int i = 0; i < tasks.length(); i++) {
            JSONObject task = tasks.optJSONObject(i);
            if (task != null && task.optBoolean("done")) count++;
        }
        return count;
    }

    private String taskTime(JSONObject task) {
        String id = task.optString("id");
        String key = "work".equals(id) ? "work" : "study".equals(id) ? "study"
                : "exercise".equals(id) ? "exercise" : "free".equals(id) ? "free" : null;
        if (key == null) return "";
        return "  •  " + preferences.getString("start_" + key, defaultStart(key))
                + "–" + preferences.getString("end_" + key, defaultEnd(key));
    }

    private String defaultStart(String key) {
        switch (key) {
            case "work": return "09:00";
            case "study": return "16:00";
            case "exercise": return "07:00";
            default: return "19:30";
        }
    }

    private String defaultEnd(String key) {
        switch (key) {
            case "work": return "14:00";
            case "study": return "18:00";
            case "exercise": return "08:00";
            default: return "21:00";
        }
    }

    private String compactPrayerSummary() {
        JSONObject timings = prayerTimes.optJSONObject("timings");
        if (timings == null) return "افتح صفحة الصلاة لتحميل مواقيت اليوم";
        return "الفجر " + formatTime(timings.optString("Fajr", ""))
                + " • الظهر " + formatTime(timings.optString("Dhuhr", ""))
                + " • العصر " + formatTime(timings.optString("Asr", ""));
    }

    private String formatTime(String value) {
        if (value == null || value.length() < 5) return "—";
        String time = value.substring(0, 5);
        if (!"12".equals(timeFormat)) return time;
        try {
            String[] parts = time.split(":");
            int hour = Integer.parseInt(parts[0]);
            return (hour % 12 == 0 ? 12 : hour % 12) + ":" + parts[1] + (hour < 12 ? " ص" : " م");
        } catch (Exception error) {
            return time;
        }
    }

    private String formatDuration(int seconds) {
        return String.format(Locale.US, "%02d:%02d", Math.max(0, seconds) / 60, Math.max(0, seconds) % 60);
    }

    private String todayKey() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    private String pageTitle() {
        for (int i = 0; i < PAGES.length; i++) if (PAGES[i].equals(currentPage)) return PAGE_LABELS[i];
        return "اليوم";
    }

    private String regionName() {
        return REGIONS[regionIndex()];
    }

    private int regionIndex() {
        for (int i = 0; i < REGION_KEYS.length; i++) if (REGION_KEYS[i].equals(regionKey)) return i;
        return 0;
    }

    private Uri parseUri(String value) {
        return value == null ? null : Uri.parse(value);
    }

    private int boundedValue(EditText input, int fallback, int min, int max) {
        try {
            return Math.max(min, Math.min(max, Integer.parseInt(input.getText().toString().trim())));
        } catch (NumberFormatException error) {
            return fallback;
        }
    }

    private void sectionTitle(String value) {
        content.addView(text(value, 18, INK, true), margin(0, 14, 0, 7));
    }

    private void card(String title, String body) {
        LinearLayout panel = cardContainer();
        panel.addView(text(title, 17, INK, true));
        panel.addView(text(body, 13, MUTED, false), margin(0, 6, 0, 0));
    }

    private LinearLayout cardContainer() {
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(16), dp(15), dp(16), dp(15));
        panel.setBackground(roundedBackground(Color.WHITE, 17, BORDER));
        panel.setElevation(dp(3));
        content.addView(panel, margin(0, 3, 0, 8));
        return panel;
    }

    private LinearLayout verticalForm() {
        LinearLayout form = new LinearLayout(this);
        form.setOrientation(LinearLayout.VERTICAL);
        form.setPadding(dp(12), dp(5), dp(12), dp(5));
        return form;
    }

    private TextView text(String value, int size, int color, boolean bold) {
        TextView text = new TextView(this);
        text.setText(value);
        text.setTextSize(size);
        text.setTextColor(color);
        text.setGravity(Gravity.RIGHT);
        text.setTextDirection(View.TEXT_DIRECTION_RTL);
        if (bold) text.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return text;
    }

    private EditText field(String hint, boolean password) {
        EditText input = new EditText(this);
        input.setSingleLine(true);
        input.setTextSize(15);
        input.setHint(hint);
        input.setPadding(dp(14), dp(8), dp(14), dp(8));
        input.setBackground(roundedBackground(Color.WHITE, 13, BORDER));
        input.setTextDirection(View.TEXT_DIRECTION_FIRST_STRONG);
        if (password) input.setInputType(129);
        return input;
    }

    private EditText numericField(String hint, int value) {
        EditText input = field(hint, false);
        input.setInputType(2);
        input.setText(String.valueOf(value));
        return input;
    }

    private Button button(String label, int background) {
        Button button = new Button(this);
        button.setText(label);
        button.setTextSize(13);
        button.setMinWidth(0);
        button.setAllCaps(false);
        button.setPadding(dp(10), dp(5), dp(10), dp(5));
        button.setTextColor(background == BLUE || background == GREEN || background == Color.rgb(166, 76, 69)
                ? Color.WHITE : INK);
        if (background == BLUE) {
            button.setBackground(gradientBackground(
                    BLUE, Color.rgb(66, 160, 222), 13));
        } else if (background == GREEN) {
            button.setBackground(gradientBackground(
                    Color.rgb(28, 126, 91), Color.rgb(61, 164, 120), 13));
        } else {
            button.setBackground(roundedBackground(background, 13,
                    background == Color.WHITE || background == Color.TRANSPARENT ? BORDER : background));
        }
        button.setElevation(background == Color.TRANSPARENT ? 0 : dp(1));
        return button;
    }

    private GradientDrawable gradientBackground(int start, int end, int radius) {
        GradientDrawable drawable = new GradientDrawable(
                GradientDrawable.Orientation.TL_BR, new int[]{start, end});
        drawable.setCornerRadius(dp(radius));
        return drawable;
    }

    private GradientDrawable roundedBackground(int color, int radius, int strokeColor) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(color);
        drawable.setCornerRadius(dp(radius));
        if (strokeColor != Color.TRANSPARENT) drawable.setStroke(dp(1), strokeColor);
        return drawable;
    }

    private LinearLayout.LayoutParams fullWidth() {
        return new LinearLayout.LayoutParams(-1, dp(48));
    }

    private LinearLayout.LayoutParams margin(int left, int top, int right, int bottom) {
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(-1, -2);
        params.setMargins(dp(left), dp(top), dp(right), dp(bottom));
        return params;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private void toast(String message) {
        Toast.makeText(this, message, Toast.LENGTH_LONG).show();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (timerRunning) {
            timerRunning = false;
            timerHandler.removeCallbacks(timerTick);
            if (focusDialog != null) focusDialog.dismiss();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (userEmail.length() > 0 && preferences.contains("pending_score")) syncScore();
        if (adhanEnabled) {
            try {
                JSONObject timings = new JSONObject(preferences.getString("prayer_times", "{}"))
                        .optJSONObject("timings");
                if (timings != null) scheduleAdhanAlarms(timings);
            } catch (JSONException error) {
                android.util.Log.e("RoutiniAdhan", "Could not restore saved prayer times", error);
            }
        }
    }

    @Override
    protected void onDestroy() {
        timerHandler.removeCallbacks(timerTick);
        if (player != null) {
            player.release();
            player = null;
        }
        network.shutdown();
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (!"today".equals(currentPage)) {
            navigate("today");
            return;
        }
        super.onBackPressed();
    }
}
