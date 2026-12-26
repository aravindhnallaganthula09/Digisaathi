# System design

## Abstract

DigiSaathi is a digital literacy and safety learning web application aimed at beginners who may have limited experience with smartphones and online services. It offers lessons in English, Hindi and Telugu, quizzes, accessible narration, lesson progress tracking and practice scenarios. It uses a lightweight browser-only architecture with no account or cloud database.

## Functional workflow

1. Learner opens the app and chooses a language.
2. The controller reads validated local progress; if none exists, it starts with an empty state.
3. The dashboard displays all lesson cards and recommends an unfinished module.
4. Learner selects a module, reads or listens to two informational slides, and answers a quiz.
5. The quiz validates the selected answer against a predefined correct answer.
6. A correct answer enables completion, updates local progress and unlocks a badge.
7. Learner may practise fictional safety scenarios, review the guide or change preferences.

## Components

| Component | Responsibility |
| --- | --- |
| index.html | Loads stylesheet, content, locale strings, core and app scripts. |
| css/styles.css | Responsive layout, typography, focus states, large text and reduced motion. |
| js/content.js | Original adapted lesson data, names, module colors, maker credits and audio map. |
| js/locales.js | New UI translations, practice scenarios and guide content. |
| js/core.js | Pure validation, migration, progress, filtering and completion functions. |
| js/app.js | UI rendering, action delegation, language selection, learning and narration controller. |
| manifest.webmanifest | App name, start URL, scope, icon and theme metadata. |
| sw.js | Pre-caches application files and bundled audio, and provides an offline navigation fallback. |

## Data model

Local storage key: `digisaathi.progress.v3`

```json
{
  "lang": "en",
  "completed": [0, 1],
  "positions": {"3": 1},
  "practice": [0],
  "large": false,
  "last": 3
}
```

- IDs for modules are 0 through 6.
- Lesson step index is 0 through 2.
- Practice activity IDs are 0 through 2.
- `completed` and `practice` are deduplicated and validated.
- Completed modules do not retain unfinished positions.
- Language selection changes displayed content without clearing progress.
- `last` points to the last opened unfinished lesson, if any.
- The old prototype's localStorage keys are migrated on first use when available at the same origin.

## Quiz algorithm

```text
INPUT: chosen option, current slide's correct option
IF chosen option equals correct option:
    show positive feedback
    allow the learner to finish
ELSE:
    show retry feedback
    keep Finish disabled
ON Finish:
    validate that this is the final quiz and the answer is correct
    add this module ID once to completed lessons
    remove saved step for this module
    save state
    show completion dialog
```

## Audio

Recorded Telugu narration is used first when a matching bundled MP3 exists. Otherwise, a matching installed device voice is selected through the speech synthesis interface. If playback or a voice is unavailable, the learner sees a readable availability message. Current playback is cancelled when changing slide, module, section or language. The app does not record microphone input.

## Deployment

No build step or server framework is required. All paths are relative. Use localhost for development and HTTPS static hosting (e.g. GitHub Pages) for installability and offline cache support.

If changing a file in the pre-cache list, update the `ASSETS` list if needed and bump `CACHE_VERSION` in sw.js. Verify a full reload and offline retry.

## Practical limitations and future work

- Validate usability with real first-time learners and native speakers.
- Expand narration for English and Hindi and re-record the three revised Telugu slides.
- Expand modules and practice scenarios, including non-sensitive messaging and government-service walkthroughs.
- Consider a proper authenticated backend only if device synchronization is needed; do not collect credentials or secret banking data.
- Consider an AI question-answering assistant as a separate feature with verified information, transparent limitations and safety evaluation. This release does not implement that feature.
