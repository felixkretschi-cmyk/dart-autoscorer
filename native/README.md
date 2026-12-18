# Darts als iOS-App

Die App ist dieselbe Web-App wie im Hauptordner (`index.html`), verpackt mit
[Capacitor](https://capacitorjs.com) in eine echte iOS-App. Änderungen an der Web-App
landen automatisch auch in der App.

## Automatischer Build (GitHub Actions)

Bei jeder Änderung baut `.github/workflows/ios.yml` auf einem Mac von GitHub:

1. **Simulator-Build:** prüft, dass die App kompiliert.
2. **`Darts-unsigniert.ipa`:** unter *Actions → iOS-App → letzter Lauf → Artifacts*.
   Diese Datei kann man mit **Sideloadly** oder **AltStore** (am PC/Mac) mit einer
   kostenlosen Apple-ID signieren und aufs iPhone spielen. Mit kostenloser Apple-ID
   läuft die App 7 Tage, danach einfach neu aufspielen.
3. **TestFlight-Upload:** läuft, sobald die Secrets unten eingetragen sind.

## TestFlight einrichten (Apple Developer Program, 99 €/Jahr)

1. Auf <https://developer.apple.com/programs/> anmelden.
2. In **App Store Connect → Apps → +** eine App anlegen:
   Bundle-ID `io.github.felixkretschicmyk.darts`, Name z. B. „Darts Autoscorer“.
3. **App Store Connect → Benutzer und Zugriff → Integrationen → App Store Connect API:**
   einen Schlüssel mit Rolle *App Manager* erzeugen, die `.p8`-Datei laden,
   *Key ID* und *Issuer ID* notieren.
4. Team-ID steht unter <https://developer.apple.com/account> → Mitgliedschaft.
5. Im GitHub-Repo unter **Settings → Secrets and variables → Actions** anlegen:
   - `ASC_KEY_ID` – Key ID
   - `ASC_ISSUER_ID` – Issuer ID
   - `ASC_KEY_P8_BASE64` – Inhalt der `.p8`-Datei als Base64
     (Mac: `base64 -i AuthKey_XXXX.p8 | pbcopy`)
   - `APPLE_TEAM_ID` – Team-ID
6. *Actions → iOS-App → Run workflow*. Nach ~15 Minuten Verarbeitung erscheint der Build
   in TestFlight; in der TestFlight-App auf dem iPhone installieren.

## Lokal mit Xcode (Mac)

```sh
cd native
npm install
npm run sync          # Web-App kopieren und iOS-Projekt aktualisieren
open ios/App/App.xcodeproj
```

In Xcode unter *Signing & Capabilities* das eigene Team wählen, iPhone per Kabel
verbinden und auf ▶ drücken (geht auch mit kostenloser Apple-ID).
