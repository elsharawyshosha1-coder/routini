package com.routini.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import org.json.JSONObject;

public class AdhanBootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (!Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) return;
        android.content.SharedPreferences sessionMeta =
                context.getSharedPreferences("routini_session_meta", Context.MODE_PRIVATE);
        String storeName = sessionMeta.getString("data_store_name", null);
        if (storeName == null) return;
        android.content.SharedPreferences preferences =
                context.getSharedPreferences(storeName, Context.MODE_PRIVATE);
        if (!preferences.getBoolean("adhan_enabled", false)) return;
        try {
            JSONObject timings = new JSONObject(preferences.getString("prayer_times", "{}"))
                    .optJSONObject("timings");
            if (timings != null) AdhanAlarmReceiver.scheduleAll(context, timings);
        } catch (Exception error) {
            android.util.Log.e("RoutiniAdhan", "Could not restore alarms after device restart", error);
        }
    }
}
