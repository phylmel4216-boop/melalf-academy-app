plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }

android {
    namespace = "com.melalf.academy"
    compileSdk = 35
    defaultConfig { applicationId = "com.melalf.academy"; minSdk = 26; targetSdk = 35; versionCode = 50; versionName = "5.0" }
    // Bundle the web app (../web) as Android assets so the APK works offline.
    sourceSets["main"].assets.srcDirs("../web")
    kotlinOptions { jvmTarget = "17" }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}

dependencies { implementation("androidx.webkit:webkit:1.12.1") }
