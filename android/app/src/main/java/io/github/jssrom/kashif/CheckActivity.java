package io.github.jssrom.kashif;

import android.content.Intent;

/**
 * Receives the text the user selected ("Check with Kashif" in the selection menu)
 * or shared, and checks it. The whole text is passed on; if it is very long, the page
 * itself says which part was checked.
 */
public class CheckActivity extends KashifActivity {
    @Override
    protected String messageToCheck() {
        Intent in = getIntent();
        if (in == null) return "";
        CharSequence text = Intent.ACTION_PROCESS_TEXT.equals(in.getAction())
                ? in.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT)
                : in.getCharSequenceExtra(Intent.EXTRA_TEXT);
        return text == null ? "" : text.toString().trim();
    }
}
