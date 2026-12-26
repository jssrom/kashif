package io.github.jssrom.kashif;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.view.ViewGroup;
import android.webkit.WebView;

import androidx.test.core.app.ActivityScenario;
import androidx.test.core.app.ApplicationProvider;
import androidx.test.ext.junit.runners.AndroidJUnit4;

import org.junit.Test;
import org.junit.runner.RunWith;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;

/** Runs the real app on an emulator: a message is shared to it, and the page's verdict is read back. */
@RunWith(AndroidJUnit4.class)
public class RunningAppTest {
    private static final Context CONTEXT = ApplicationProvider.getApplicationContext();

    private static String js(ActivityScenario<? extends Activity> app, String code) throws InterruptedException {
        AtomicReference<String> out = new AtomicReference<>("");
        CountDownLatch done = new CountDownLatch(1);
        app.onActivity(a -> {
            WebView web = (WebView) ((ViewGroup) a.findViewById(android.R.id.content)).getChildAt(0);
            web.evaluateJavascript(code, v -> { out.set(v); done.countDown(); });
        });
        done.await(10, TimeUnit.SECONDS);
        return out.get();
    }

    private static String levelOf(Intent shared) throws InterruptedException {
        try (ActivityScenario<Activity> app = ActivityScenario.launch(shared)) {
            for (int i = 0; i < 60; i++) {
                String level = js(app, "(function(){var r=document.getElementById('result');return r&&!r.hidden?document.getElementById('verdict').className:''})()");
                if (level != null && level.contains("verdict")) return level.replace("\"", "");
                Thread.sleep(500);
            }
        }
        return "no result";
    }

    @Test
    public void sharedScamIsFlagged() throws Exception {
        Intent in = new Intent(CONTEXT, CheckActivity.class).setAction(Intent.ACTION_SEND).setType("text/plain")
                .putExtra(Intent.EXTRA_TEXT, "بطاقتك موقوفة، حدث بياناتك عبر الرابط http://bank-x.top");
        assertEquals("verdict danger", levelOf(in));
    }

    @Test
    public void selectedOrdinaryMessageIsNot() throws Exception {
        Intent in = new Intent(CONTEXT, CheckActivity.class).setAction(Intent.ACTION_PROCESS_TEXT).setType("text/plain")
                .putExtra(Intent.EXTRA_PROCESS_TEXT, "العشاء الليلة عند بيت عمي الساعة 8");
        assertEquals("verdict unclear", levelOf(in));
    }

    @Test
    public void picturesCanBeSharedToKashif() {
        Intent in = new Intent(Intent.ACTION_SEND).setType("image/png").setPackage(CONTEXT.getPackageName());
        assertTrue(CONTEXT.getPackageManager().queryIntentActivities(in, 0).size() > 0);
    }

    @Test
    public void appHasNoPermissions() throws Exception {
        PackageInfo info = CONTEXT.getPackageManager().getPackageInfo(CONTEXT.getPackageName(), PackageManager.GET_PERMISSIONS);
        if (info.requestedPermissions != null)
            for (String p : info.requestedPermissions) assertTrue(p, !p.contains("INTERNET"));
    }
}
