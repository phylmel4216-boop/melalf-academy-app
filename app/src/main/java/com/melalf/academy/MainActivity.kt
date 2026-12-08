package com.melalf.academy

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader

class MainActivity : Activity() {
    private lateinit var web: WebView
    private var lastBack = 0L
    private val insets = intArrayOf(0, 0, 0, 0) // top, bottom, left, right in px

    private fun pushInsets() {
        val d = resources.displayMetrics.density
        val js = "(function(s){s.setProperty('--sat','${insets[0] / d}px');s.setProperty('--sab','${insets[1] / d}px');" +
            "s.setProperty('--sal','${insets[2] / d}px');s.setProperty('--sar','${insets[3] / d}px');})(document.documentElement.style)"
        web.post { web.evaluateJavascript(js, null) }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val bg = Color.parseColor("#07110F")
        window.decorView.setBackgroundColor(bg)
        window.statusBarColor = bg
        window.navigationBarColor = bg

        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        web = WebView(this)
        web.setBackgroundColor(bg)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.allowFileAccess = false
        web.settings.allowContentAccess = false
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)

            override fun onPageFinished(view: WebView, url: String) { pushInsets() }

            // Open outside links (GitHub, downloads) in the browser, not inside the app.
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (request.url.host == "appassets.androidplatform.net") return false
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(request.url.toString())))
                return true
            }
        }
        setContentView(web)

        // Keep the web content below the status bar and above the gesture bar.
        WindowCompat.getInsetsController(window, web).apply {
            isAppearanceLightStatusBars = false
            isAppearanceLightNavigationBars = false
        }
        val sbId = resources.getIdentifier("status_bar_height", "dimen", "android")
        if (sbId > 0) insets[0] = resources.getDimensionPixelSize(sbId)
        ViewCompat.setOnApplyWindowInsetsListener(web) { _, wi ->
            val b = wi.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            insets[0] = maxOf(b.top, insets[0]); insets[1] = b.bottom; insets[2] = b.left; insets[3] = b.right
            pushInsets()
            wi
        }
        web.loadUrl("https://appassets.androidplatform.net/assets/index.html")
    }

    // Back/swipe goes back inside the app first; at the start, a second swipe within 2 seconds exits.
    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (web.canGoBack()) { web.goBack(); return }
        val now = System.currentTimeMillis()
        if (now - lastBack < 2000) { finish(); return }
        lastBack = now
        Toast.makeText(this, "Swipe again to exit", Toast.LENGTH_SHORT).show()
    }
}
