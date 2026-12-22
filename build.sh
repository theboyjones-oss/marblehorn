#!/bin/bash
# Bundles the shared game (../marbled/www) for the app and builds a signed APK. Usage: build.sh <versionCode> <versionName>
set -e; cd "$(dirname "$0")"; S=/home/claude/marbled/www; W=app/src/main/assets/www; mkdir -p $W/fonts; cp $S/style.css $W/; cp $S/fonts/* $W/fonts/
/home/claude/npm/node_modules/.bin/esbuild $S/js/main.js --bundle --minify --format=iife --target=chrome90 --outfile=$W/game.js 2>&1 | tail -1
sed 's#<script type="module" src="js/main.js"></script>#<script src="game.js"></script>#;/claude:search/d' $S/index.html > $W/index.html
unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS; J=/usr/lib/android-sdk/platforms/android-23/android.jar; J8=/usr/lib/jvm/java-8-openjdk-amd64/bin; O=/tmp/mhbuild; K=/home/claude/private/doodlehorn
rm -rf $O; mkdir -p $O/cls; $J8/javac -nowarn -source 1.7 -target 1.7 -bootclasspath $J -d $O/cls app/src/main/java/com/theboyjones/marblehorn/*.java 2>&1 | grep -v warning || true
dalvik-exchange --dex --min-sdk-version=26 --output=$O/classes.dex $O/cls; mkdir $O/assets; cp -r app/src/main/assets/. $O/assets
sed 's/<manifest /<manifest package="com.theboyjones.marblehorn" /' app/src/main/AndroidManifest.xml > $O/AndroidManifest.xml
aapt package -f -M $O/AndroidManifest.xml -S app/src/main/res -A $O/assets -I $J --min-sdk-version 26 --target-sdk-version 36 --version-code ${1:-1} --version-name ${2:-1.0} -F $O/u.apk
(cd $O && aapt add u.apk classes.dex >/dev/null); zipalign -f -p 4 $O/u.apk $O/a.apk; P=$(cut -d= -f2 $K/keystore.properties); apksigner sign --ks $K/release.jks --ks-pass pass:$P --min-sdk-version 26 --out Marblehorn.apk $O/a.apk; rm -f Marblehorn.apk.idsig
apksigner verify --min-sdk-version 26 -v Marblehorn.apk | grep v2; zipalign -c -p 4 Marblehorn.apk && echo aligned; ls -la Marblehorn.apk
