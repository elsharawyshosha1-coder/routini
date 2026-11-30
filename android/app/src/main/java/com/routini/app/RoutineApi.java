package com.routini.app;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

final class RoutineApi {
    private static final String BASE_URL = "https://routini-elshora.vercel.app";

    interface CookieAccess {
        String get() throws Exception;
        void set(String cookie) throws Exception;
        void clear();
    }

    private final CookieAccess cookieAccess;

    RoutineApi(CookieAccess cookieAccess) {
        this.cookieAccess = cookieAccess;
    }

    JSONObject get(String path) throws Exception {
        return request("GET", path, null);
    }

    JSONObject post(String path, JSONObject body) throws Exception {
        return request("POST", path, body);
    }

    JSONObject delete(String path) throws Exception {
        return request("DELETE", path, null);
    }

    private JSONObject request(String method, String path, JSONObject body) throws Exception {
        HttpURLConnection connection = (HttpURLConnection) new URL(BASE_URL + path).openConnection();
        connection.setRequestMethod(method);
        connection.setConnectTimeout(12_000);
        connection.setReadTimeout(15_000);
        connection.setRequestProperty("Accept", "application/json");
        String cookie = cookieAccess.get();
        if (cookie != null && !cookie.isEmpty()) connection.setRequestProperty("Cookie", cookie);
        if (body != null) {
            connection.setDoOutput(true);
            connection.setRequestProperty("Content-Type", "application/json; charset=utf-8");
            try (OutputStream output = connection.getOutputStream()) {
                output.write(body.toString().getBytes(StandardCharsets.UTF_8));
            }
        }
        int status = connection.getResponseCode();
        String setCookie = connection.getHeaderField("Set-Cookie");
        if (setCookie != null && setCookie.startsWith("routine_session=")) {
            String sessionCookie = setCookie.split(";", 2)[0];
            if (sessionCookie.endsWith("=")) cookieAccess.clear();
            else cookieAccess.set(sessionCookie);
        }
        InputStream stream = status >= 400 ? connection.getErrorStream() : connection.getInputStream();
        String response;
        try (InputStream input = stream; ByteArrayOutputStream output = new ByteArrayOutputStream()) {
            if (input != null) {
                byte[] buffer = new byte[4096];
                int count;
                while ((count = input.read(buffer)) != -1) output.write(buffer, 0, count);
            }
            response = output.toString(StandardCharsets.UTF_8.name());
        } finally {
            connection.disconnect();
        }
        JSONObject json = response.isEmpty() ? new JSONObject() : new JSONObject(response);
        if (status < 200 || status >= 300) {
            throw new IllegalStateException(json.optString("error", "تعذر الاتصال بالخادم (" + status + ")"));
        }
        return json;
    }
}
