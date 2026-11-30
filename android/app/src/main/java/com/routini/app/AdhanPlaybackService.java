package com.routini.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.os.Build;
import android.os.Bundle;
import android.os.IBinder;
import android.speech.tts.TextToSpeech;

import java.util.Locale;

public class AdhanPlaybackService extends Service {
    private static final String CHANNEL_ID = "routini_adhan";
    private MediaPlayer mediaPlayer;
    private TextToSpeech textToSpeech;
    private float adhanVolume = 0.7f;

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        String prayerName = intent == null ? "الصلاة" : intent.getStringExtra("prayerName");
        startForeground(29, createNotification(prayerName));
        android.content.SharedPreferences sessionMeta =
                getSharedPreferences("routini_session_meta", MODE_PRIVATE);
        String storeName = sessionMeta.getString("data_store_name", null);
        android.content.SharedPreferences preferences = storeName == null
                ? null : getSharedPreferences(storeName, MODE_PRIVATE);
        String audioUri = preferences == null ? null : preferences.getString("adhan_uri", null);
        float volume = preferences == null ? 0.7f
                : Math.max(0, Math.min(1, preferences.getInt("adhan_volume", 70) / 100f));
        adhanVolume = volume;
        if (audioUri == null) {
            speak(prayerName, startId);
        } else {
            playFile(audioUri, prayerName, startId, volume);
        }
        return START_NOT_STICKY;
    }

    private void playFile(String uri, String prayerName, int startId, float volume) {
        try {
            mediaPlayer = new MediaPlayer();
            mediaPlayer.setVolume(volume, volume);
            mediaPlayer.setAudioAttributes(new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build());
            mediaPlayer.setDataSource(this, android.net.Uri.parse(uri));
            mediaPlayer.setOnPreparedListener(MediaPlayer::start);
            mediaPlayer.setOnCompletionListener(player -> stopPlayback(startId));
            mediaPlayer.setOnErrorListener((player, what, extra) -> {
                speak(prayerName, startId);
                return true;
            });
            mediaPlayer.prepareAsync();
        } catch (Exception error) {
            android.util.Log.e("RoutiniAdhan", "Could not play saved adhan", error);
            speak(prayerName, startId);
        }
    }

    private void speak(String prayerName, int startId) {
        textToSpeech = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS) {
                stopPlayback(startId);
                return;
            }
            textToSpeech.setLanguage(new Locale("ar", "EG"));
            textToSpeech.setSpeechRate(0.82f);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                Bundle speechOptions = new Bundle();
                speechOptions.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, adhanVolume);
                textToSpeech.speak("الله أكبر الله أكبر. حان وقت صلاة " + prayerName,
                        TextToSpeech.QUEUE_FLUSH, speechOptions, "routini-adhan");
            } else {
                java.util.HashMap<String, String> speechOptions = new java.util.HashMap<>();
                speechOptions.put(TextToSpeech.Engine.KEY_PARAM_VOLUME, String.valueOf(adhanVolume));
                textToSpeech.speak("الله أكبر الله أكبر. حان وقت صلاة " + prayerName,
                        TextToSpeech.QUEUE_FLUSH, speechOptions);
            }
            new android.os.Handler(getMainLooper()).postDelayed(() -> stopPlayback(startId), 20_000);
        });
    }

    private Notification createNotification(String prayerName) {
        Intent launch = new Intent(this, MainActivity.class);
        PendingIntent pending = PendingIntent.getActivity(this, 0, launch,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
                ? new Notification.Builder(this, CHANNEL_ID)
                : new Notification.Builder(this);
        builder.setSmallIcon(R.drawable.ic_notification)
                .setContentTitle("حان وقت صلاة " + prayerName)
                .setContentText("الله أكبر الله أكبر")
                .setContentIntent(pending)
                .setOngoing(true)
                .setCategory(Notification.CATEGORY_ALARM);
        return builder.build();
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        NotificationChannel channel = new NotificationChannel(CHANNEL_ID, "تنبيه الأذان",
                NotificationManager.IMPORTANCE_HIGH);
        channel.setDescription("تشغيل الأذان عند مواقيت الصلاة");
        channel.setSound(null, null);
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager != null) manager.createNotificationChannel(channel);
    }

    private void stopPlayback(int startId) {
        if (mediaPlayer != null) {
            mediaPlayer.release();
            mediaPlayer = null;
        }
        if (textToSpeech != null) {
            textToSpeech.stop();
            textToSpeech.shutdown();
            textToSpeech = null;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) stopForeground(STOP_FOREGROUND_REMOVE);
        else stopForeground(true);
        stopSelf(startId);
    }

    @Override
    public void onDestroy() {
        if (mediaPlayer != null) {
            mediaPlayer.release();
            mediaPlayer = null;
        }
        if (textToSpeech != null) {
            textToSpeech.stop();
            textToSpeech.shutdown();
            textToSpeech = null;
        }
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
