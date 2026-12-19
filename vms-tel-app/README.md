# VMS.TEL Android app

This folder wraps the VMS.TEL shop (www/index.html) as an Android app using Capacitor.

## What you need on a computer
- Node.js (https://nodejs.org)
- Android Studio (https://developer.android.com/studio)

## Build the APK
Open a terminal in this folder and run:

    npm install
    npx cap add android
    npx cap sync android
    npx cap open android

Or build with no Android Studio: push this folder to a GitHub repo and run
Actions > Build APK. Download app-debug.apk from the run's Artifacts.

A correct debug APK is roughly 4-6 MB. If it is only ~20 KB, the web files were not bundled.

In Android Studio:
1. Wait for Gradle sync to finish.
2. Choose Build > Build Bundle(s) / APK(s) > Build APK(s).
3. Click "locate" in the popup. The file is app-debug.apk.
   (Path: android/app/build/outputs/apk/debug/app-debug.apk)

Copy the APK to your phone, open it and allow "Install unknown apps" when asked.

## For the Play Store
Use Build > Generate Signed Bundle / APK instead, and keep your signing key safe.

## App icon
In Android Studio: right-click app > New > Image Asset, and use your VMS.TEL logo.

## Updating the app
Replace www/index.html with the new version, then run:

    npx cap sync android

and build the APK again.

## Important
Orders, products and customers are stored on each phone, not in a shared database.
Customers send each order to the shop on WhatsApp. To get orders into the owner's
phone automatically, the app needs a hosted database (a later version).
