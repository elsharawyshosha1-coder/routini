package com.routini.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

public class AdhanAlarmReceiver extends BroadcastReceiver {
    static void scheduleAll(Context context, JSONObject timings) {
        for (int index = 0; index < 5; index++) {
            schedule(context, timings, index, 0);
        }
    }

    static void schedule(Context context, JSONObject timings, int index, long minimumDelayMillis) {
        if (index < 0 || index >= 5) return;
        String[] keys = {"Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"};
        String time = timings.optString(keys[index], "");
        if (time.length() < 5) return;
        try {
            String[] parts = time.substring(0, 5).split(":");
            Calendar trigger = Calendar.getInstance(TimeZone.getTimeZone("Africa/Cairo"));
            trigger.set(Calendar.HOUR_OF_DAY, Integer.parseInt(parts[0]));
            trigger.set(Calendar.MINUTE, Integer.parseInt(parts[1]));
            trigger.set(Calendar.SECOND, 0);
            trigger.set(Calendar.MILLISECOND, 0);
            long now = System.currentTimeMillis();
            if (trigger.getTimeInMillis() <= now + minimumDelayMillis) {
                trigger.add(Calendar.DAY_OF_YEAR, 1);
            }

            Intent intent = new Intent(context, AdhanAlarmReceiver.class);
            intent.putExtra("prayerIndex", index);
            PendingIntent alarm = PendingIntent.getBroadcast(context, index, intent,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
            if (manager == null) return;
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), alarm);
                } else {
                    manager.setExact(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), alarm);
                }
            } catch (SecurityException error) {
                android.util.Log.w("RoutiniAdhan", "Exact alarm permission is unavailable; using an inexact alarm", error);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), alarm);
                } else {
                    manager.set(AlarmManager.RTC_WAKEUP, trigger.getTimeInMillis(), alarm);
                }
            }
        } catch (RuntimeException error) {
            android.util.Log.e("RoutiniAdhan", "Could not schedule prayer alarm", error);
        }
    }

    static void cancelAll(Context context) {
        AlarmManager manager = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (manager == null) return;
        for (int index = 0; index < 5; index++) {
            Intent intent = new Intent(context, AdhanAlarmReceiver.class);
            PendingIntent alarm = PendingIntent.getBroadcast(context, index, intent,
                    PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
            if (alarm != null) {
                manager.cancel(alarm);
                alarm.cancel();
            }
        }
    }

    @Override
    public void onReceive(Context context, Intent intent) {
        int index = intent.getIntExtra("prayerIndex", -1);
        String[] names = {"الفجر", "الظهر", "العصر", "المغرب", "العشاء"};
        if (index < 0 || index >= names.length) return;
        android.content.SharedPreferences sessionMeta =
                context.getSharedPreferences("routini_session_meta", Context.MODE_PRIVATE);
        String storeName = sessionMeta.getString("data_store_name", null);
        if (storeName == null) return;
        android.content.SharedPreferences preferences =
                context.getSharedPreferences(storeName, Context.MODE_PRIVATE);
        if (!preferences.getBoolean("adhan_enabled", false)) return;
        try {
            String serialized = preferences.getString("prayer_times", "{}");
            JSONObject timings = new JSONObject(serialized).optJSONObject("timings");
            if (timings != null) schedule(context, timings, index, 60_000);
        } catch (Exception error) {
            android.util.Log.e("RoutiniAdhan", "Could not reschedule prayer alarm", error);
        }
        Intent service = new Intent(context, AdhanPlaybackService.class);
        service.putExtra("prayerName", names[index]);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) context.startForegroundService(service);
        else context.startService(service);
    }
}
