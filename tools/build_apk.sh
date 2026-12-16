#!/usr/bin/env bash
# Rebuilds the debug APK. The toolchain lives in /tmp, so it is installed first.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ ! -x /tmp/jdk21/bin/java ]; then
  rm -rf /tmp/jdk21
  mkdir -p /tmp/jdk21
  curl -fsSL -o /tmp/jdk.tar.gz "https://api.adoptium.net/v3/binary/latest/21/ga/linux/x64/jdk/hotspot/normal/eclipse"
  tar -xzf /tmp/jdk.tar.gz -C /tmp/jdk21 --strip-components=1
fi

if [ ! -x /tmp/android-sdk/cmdline-tools/latest/bin/sdkmanager ]; then
  rm -rf /tmp/android-sdk/cmdline-tools
  mkdir -p /tmp/android-sdk/cmdline-tools
  curl -fsSL -o /tmp/cmdline.zip "https://dl.google.com/android/repository/commandlinetools-linux-13114758_latest.zip"
  unzip -q /tmp/cmdline.zip -d /tmp/android-sdk/cmdline-tools
  mv /tmp/android-sdk/cmdline-tools/cmdline-tools /tmp/android-sdk/cmdline-tools/latest
fi

export JAVA_HOME=/tmp/jdk21
export ANDROID_HOME=/tmp/android-sdk
export ANDROID_SDK_ROOT=/tmp/android-sdk
export PATH="/tmp/jdk21/bin:$PATH"

if [ ! -d /tmp/android-sdk/platforms/android-37.0 ]; then
  yes | /tmp/android-sdk/cmdline-tools/latest/bin/sdkmanager --sdk_root=/tmp/android-sdk --licenses >/dev/null 2>&1 || true
  /tmp/android-sdk/cmdline-tools/latest/bin/sdkmanager --sdk_root=/tmp/android-sdk "platforms;android-37.0" "build-tools;37.0.0" "platform-tools"
fi
ln -sfn android-37.0 /tmp/android-sdk/platforms/android-37
echo "sdk.dir=/tmp/android-sdk" > android/local.properties

# Copy www/ into the Android assets, or the APK keeps the old web files.
cd "$(dirname "$0")/.."
# The download folder holds the last APK. Keep it out of the new APK, or the
# file grows on every build.
DL_MOVED=0
if [ -d www/download ]; then
  rm -rf /tmp/vc-download
  mv www/download /tmp/vc-download
  DL_MOVED=1
fi
# A clean copy, so no old file stays behind.
rm -rf android/app/src/main/assets/public
npx cap copy android
if [ "$DL_MOVED" = "1" ]; then
  mv /tmp/vc-download www/download
fi

cd android
./gradlew assembleDebug --no-daemon
cp app/build/outputs/apk/debug/app-debug.apk ../build/vintage-cam-debug.apk
mkdir -p ../www/download
cp app/build/outputs/apk/debug/app-debug.apk ../www/download/vintage-cam.apk
echo BUILD_DONE
md5sum ../build/vintage-cam-debug.apk
