<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-horizontal-dark.svg">
    <img src="brand/logo-horizontal.svg" alt="Habit River" width="420">
  </picture>
</p>

<p align="center">An Android home screen that keeps your daily habits in view.</p>

<p align="center">
  <a href="https://vi-corais.github.io/habit-river/">Website</a> ·
  <a href="https://vi-corais.github.io/habit-river/privacidade/">Privacy policy</a> ·
  <a href="https://www.catarse.com.br/habit-river">Crowdfunding</a> ·
  <a href="https://github.com/vi-corais/habit-river/issues">Issues</a>
</p>

<p align="center">
  <img src="assets/home.png" alt="Home screen with the day's habits" width="220">
  <img src="assets/history.png" alt="Monthly history of a habit" width="220">
  <img src="assets/apps.png" alt="App list with search" width="220">
</p>

## About

Habit River replaces your Android home screen. The day's habits are the first thing you see, and each one you log moves the boat forward.

- **Three ways to log:** yes or no, a count, or a checklist.
- **Habits to build or to quit:** daily, weekly, monthly or yearly, or a few times a week.
- **History you can fix:** tap a past day to correct it, or pause a habit while you are away.
- **Reminders:** an optional notification at the time of each habit you have not logged yet.
- **Tasks:** one-off to-dos have their own list, with due dates and subtasks.
- **Apps:** four stay pinned, and the rest are a swipe away, with search and hidden apps.
- **Your data stays with you:** it is stored on your phone, with an optional backup to your own Google Drive.

For Android 10 or newer. The app is in development and has no public download yet: a [crowdfunding campaign](https://www.catarse.com.br/habit-river) is open to publish it on the Play Store. The app and the landing page are in Portuguese, English and Spanish. The privacy policy is in Portuguese for now.

## About this repository

This repository holds the website, not the app's source code.

| Path | Contents |
|---|---|
| `index.html` | Landing page |
| `Phone.dc.html` | Interactive phone shown in the landing page |
| `river.css`, `river.js` | Colors, texts and logging rules shared by the page and the phone |
| `sounds.js`, `gota-nova.js` | Notification sounds (CC0 recordings); the second file replaces the water drop |
| `baleia.js`, `premios.js` | Sounds of the hidden surprises, and the postcard for finding them all |
| `previa-link.png` | Image shown when the link is shared |
| `privacidade/` | Privacy policy |
| `assets/` | Screenshots for this README |
| `brand/` | Logo and icon |
| `_runtime/` | Scripts that run the landing page |
| `.nojekyll` | Makes GitHub Pages serve `_runtime/` |
| `googlefe56685c091b8332.html` | Google Search Console verification, keep it here |

The page remembers the language, color, theme and surprises found in the browser's `localStorage`. Nothing is sent anywhere. If you store anything else, update the privacy policy too.

To run it locally, start a web server in this folder and open <http://localhost:8000>:

```sh
python -m http.server
```

## Feedback

Questions and bug reports are welcome in [Issues](https://github.com/vi-corais/habit-river/issues). They are public, so please leave out personal information.

## License

Copyright © 2026 Victor Correia ([@vi-corais](https://github.com/vi-corais)). All rights reserved. See [LICENSE](LICENSE).

Third-party components, such as React (MIT) and the Nunito font (SIL Open Font License 1.1), keep their own licenses.
