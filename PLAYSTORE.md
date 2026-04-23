# Publishing PrepArena to Google Playstore

Mee web app ippudu Capacitor + AdMob ready. Ee steps follow ayyi Playstore ki upload cheyandi.

## 1. GitHub ki export
Lovable top-right lo **GitHub → Connect** → repo create → clone locally:
```bash
git clone <your-repo-url>
cd preparena
npm install
```
npm re
## 2. Android platform add
```bash
npx cap add android
npm run build
npx cap sync android
```

## 3. Real AdMob IDs pettandi
1. https://admob.google.com → App create → **App ID** copy
2. `capacitor.config.ts` lo `plugins.AdMob.appId` replace cheyandi
3. Banner + Interstitial ad units create chesi IDs copy cheyandi
4. `src/lib/admob.ts` lo `AD_UNITS` lo paste cheyandi
5. `isTesting: true` ni `false` ki marchandi (release kosam)

## 4. Android Manifest lo App ID
`android/app/src/main/AndroidManifest.xml` lo `<application>` lopala add cheyandi:
```xml
<meta-data
    android:name="com.google.android.gms.ads.APPLICATION_ID"
    android:value="ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY"/>
```

## 5. Release ki preview URL remove
`capacitor.config.ts` lo `server` block entire ga delete cheyandi — lekapothe app Lovable preview load chestundi real bundle badulu.

## 6. Signed AAB build
```bash
npx cap open android
```
Android Studio lo: **Build → Generate Signed Bundle → Android App Bundle** → keystore create → AAB file generate avtundi.

## 7. Playstore upload
https://play.google.com/console → App create → **Production → Create new release** → AAB upload → screenshots + description → review ki submit.

## Test ads vs real ads
- Development lo test IDs use cheyandi (already set)
- Real IDs use chesi sontham ads meere click cheyakandi — AdMob account ban avtundi
