package io.github.jssrom.kashif;

import android.app.Activity;
import android.os.Bundle;

/** Opens the Kashif checker when the app icon is tapped. */
public class OpenActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        CheckActivity.open(this, CheckActivity.SITE + "#check");
        finish();
    }
}
