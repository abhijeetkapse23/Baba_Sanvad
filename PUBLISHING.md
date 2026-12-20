# Publishing echoSignal on Google Play

The public edition is the one to publish: app name **echoSignal**, app ID
`com.abhijeet.echosignal`. It has no built-in family names, asks for the patient's name,
language and family at first launch, and shows the safety notice before first use.

## 1. One-time setup (only the account owner can do these)

1. **Google Play developer account** at play.google.com/console: one-time fee of US$25.
   A personal account needs identity verification (government ID, phone number, address).
2. **Upload key.** Easiest: reuse Time Pulse's key. Open the Time Pulse build that made
   "upload-key-KEEP-PRIVATE", download it, and add two repository secrets here (Settings →
   Secrets and variables → Actions): `KEYSTORE_BASE64` = the text of KEYSTORE_BASE64.txt, and
   `KEYSTORE_PASSWORD` = the text of password.txt. Or make a new keystore once and keep it safe (if it's lost, Google can reset it, slowly):
   ```
   keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
   ```
   Add a repository secret `UPLOAD_KEY`: line 1 = the keystore password, then the output of
   `base64 -w0 upload.jks`. Use the same password for the key and the keystore.
3. **Optional, for recorded voices:** secrets `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`
   (Azure Speech has a free tier). Without them the public app uses the phone's own voice.
   The family build's free edge-tts clips are not licensed for a public app, so the public
   build never uses them.
4. **Contact email:** fill in the line at the end of [PRIVACY.md](PRIVACY.md).

## 2. Build

GitHub → Actions → **Build Android app (Baba Sanvad or echoSignal)** → Run workflow →
edition **public**. Download `echoSignal-APK` to try on a phone and
`echoSignal-PlayStore-AAB` to upload.

## 3. Play Console

**Create app:** name echoSignal, app (not game), free.

**Testing first (new personal accounts):** a closed test with at least 12 testers who stay
opted in for 14 days in a row, before you can apply for production. Family and friends with
Android phones are enough.

**App content** (Policy → App content):

| Form | Answer |
|---|---|
| Privacy policy | Link to PRIVACY.md on GitHub (the repository must stay public) or another public page |
| Ads | No ads |
| App access | All functionality available without special access |
| Content rating | Fill in the questionnaire honestly (no violence, no user-to-user chat, no purchases) |
| Target audience | 18 and over |
| Data safety | No data collected, no data shared. Data is processed only on the device. |
| Health apps declaration | Declare honestly. echoSignal offers speech and mouth exercises for people after a stroke; it is not a medical device, makes no treatment claims and connects to no health service. Pick the category that best fits (for example a wellness / rehabilitation-exercise type option) and answer the follow-up questions. |
| Government app / financial features | No |

**Store listing assets** you still need: 512×512 icon (`branding/store/icon-512.png` is
referenced in branding/README but is not in the repository yet), a 1024×500 feature graphic,
and at least 2 phone screenshots.

## 4. Store listing text (edit freely)

**Short description (80 characters max):**
Simple daily speech and mouth exercises for stroke survivors and their families.

**Full description:**

echoSignal helps families practise speaking every day with someone who has trouble
talking after a stroke. It works fully offline, in Marathi, Hindi and English.

• Talk board: tap a picture and the phone says the sentence aloud (water, tea, medicine, family, feelings), plus big Yes and No buttons and a Help bell.
• Daily practice, 15–20 minutes: gentle breathing, mouth and tongue movements, long vowel sounds, simple chants, naming pictures, repeating words and short conversations.
• Five levels, from single sounds to everyday conversation.
• Add family photos and record family voices, so practice feels familiar.
• Switch off any exercise that isn't right for you.
• No account, no ads, no data leaves the phone.

Important: echoSignal is a practice aid only. It is not a medical device and does not give
medical advice, diagnosis or treatment. It does not promise or guarantee any recovery or
improvement. Talk to the patient's doctor or speech therapist before starting. Stop any
exercise that hurts, causes dizziness, coughing or trouble swallowing. The Help button only
rings a bell on the phone; it does not call an ambulance. For signs of a new stroke (face
drooping, sudden arm or leg weakness, sudden trouble speaking), call 108 or 112 straight away.

## Quicker alternative: share the APK

For a handful of families you know, attach `echoSignal-APK` to a GitHub Release and share the
link. It's free and immediate, but each phone must allow "Install unknown apps", Android may
show warnings, and there are no automatic updates.
