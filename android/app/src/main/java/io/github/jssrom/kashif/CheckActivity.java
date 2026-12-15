package io.github.jssrom.kashif;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.widget.Toast;

/**
 * Receives the text the user selected ("Check with Kashif" in the selection menu)
 * or shared, and opens the Kashif checker with it.
 *
 * Privacy: the text is placed after "#" in the address. Browsers never send that
 * part to any server; the page reads it on the phone and removes it from the address bar.
 * This app has no permissions and no network access of its own.
 */
public class CheckActivity extends Activity {
    static final String SITE = "https://jssrom.github.io/kashif/";
    static final int MAX = 4000;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Intent in = getIntent();
        CharSequence text = null;
        if (in != null) {
            if (Intent.ACTION_PROCESS_TEXT.equals(in.getAction())) {
                text = in.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT);
            } else if (Intent.ACTION_SEND.equals(in.getAction())) {
                text = in.getCharSequenceExtra(Intent.EXTRA_TEXT);
            }
        }
        String t = text == null ? "" : text.toString().trim();
        if (t.length() > MAX) t = t.substring(0, MAX);
        open(this, t.isEmpty() ? SITE : SITE + "#text=" + Uri.encode(t));
        finish();
    }

    static void open(Activity a, String url) {
        try {
            Intent view = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            view.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            a.startActivity(view);
        } catch (ActivityNotFoundException e) {
            Toast.makeText(a, R.string.no_browser, Toast.LENGTH_LONG).show();
        }
    }
}
