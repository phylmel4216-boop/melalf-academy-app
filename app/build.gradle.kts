plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }

android {
    namespace = "com.melalf.academy"
    compileSdk = 35
    defaultConfig { applicationId = "com.melalf.academy"; minSdk = 26; targetSdk = 35; versionCode = 51; versionName = "5.1" }
    // Fixed signing key so every new build installs over the previous one and keeps progress.
    signingConfigs { getByName("debug") { storeFile = file("debug.keystore"); storePassword = "android"; keyAlias = "androiddebugkey"; keyPassword = "android" } }
    // Bundle the web app (../web) as Android assets so the APK works offline.
    sourceSets["main"].assets.srcDirs("../web")
    kotlinOptions { jvmTarget = "17" }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
}

dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
    implementation("androidx.core:core-ktx:1.13.1")
}
