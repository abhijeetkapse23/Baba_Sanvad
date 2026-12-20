# echoSignal (Baba Sanvad)

A simple, offline Android app with everyday speech and mouth exercises for people who
have trouble speaking after a stroke, and the family members who practise with them.
Marathi, Hindi and English.

> **Health notice.** echoSignal is a practice aid only. It is **not** a medical device and does
> not give medical advice, diagnosis or treatment. It **does not promise or guarantee any
> recovery or improvement**.
>
> - Talk to the patient's doctor or speech therapist **before starting**, especially soon after
>   a stroke or if swallowing is difficult.
> - Practise sitting upright, with a family member nearby. Do not strain.
> - **Stop straight away** if an exercise hurts, feels hard, causes dizziness, coughing,
>   choking or trouble swallowing, or any new symptom.
> - The app's Help button only rings a bell on the phone. **It does not call an ambulance.**
> - **Signs of a new stroke** (face drooping, sudden weakness in an arm or leg, sudden trouble
>   speaking, sudden severe headache): call your emergency number at once
>   (**108 or 112 in India**). Do not wait.

The same notice is shown in the app before first use, and any time from
Settings → Safety notice. Families can switch off any exercise in Settings → Choose exercises.

## What's in the app

- **Talk:** picture cards that say a sentence aloud (family, needs, medicine, feelings), Yes/No, and a Help bell.
- **Practice (15–20 minutes a day, 5 levels):** breathing, mouth and tongue movements (with
  optional spoon, straw or paper), long vowel sounds, chants, naming pictures, repeating,
  sentence building and simple conversation.
- **Progress:** daily streaks, and a place to record family members' voices.

Everything stays on the phone. There are no accounts, no ads, no analytics and no internet
use. See [PRIVACY.md](PRIVACY.md).

## Two editions from one code base

| Edition | App name | App ID | Who it's for |
|---|---|---|---|
| `family` | Baba Sanvad | `com.abhijeet.babasanvad` | Baba: family names built in, no setup screen |
| `public` | echoSignal | `com.abhijeet.echosignal` | Anyone: setup screen, safety notice on first run, no built-in family |

The switch is `const EDITION='family';` at the top of the data block in `www/index.html`.
The build flips it for the public edition.

## Building

GitHub Actions does everything (`.github/workflows/build-apk.yml`):

- **Every push to `main`** builds the family app.
- **Actions → "Build Android app" → Run workflow → edition: `public`** builds echoSignal.

Each run uploads a test APK (install it directly on a phone). If the repository secret
`UPLOAD_KEY` is set (line 1: keystore password, the rest: the upload keystore in base64,
key alias `upload`), it also uploads a signed Play Store bundle (`.aab`).

Voice clips: with the repository secrets `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION`, the build
makes recorded-voice clips with the licensed Azure Speech service. Without them, the family
build uses the free edge-tts test tool, and the public build makes no clips and uses the
phone's own text-to-speech voice.

## Publishing

See [PUBLISHING.md](PUBLISHING.md) for the Play Store checklist, store-listing text and the
answers for Play Console's forms.

## Credits

3D pictures: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT).
Fonts: Tiro Devanagari and Anek Devanagari (SIL Open Font License 1.1), via Fontsource.
Full notices: [`www/licenses.txt`](www/licenses.txt).
