# Together verification record

[NextPhase revision tested](https://github.com/emartinie/NextPhase/tree/9eefb37933efcd777a71444fd02df2cfd0c2c43a). No live accounts, messages or deployments. The [passage exchange check](../tests/fellowship-pilot/ronda-check.cjs) adapts the Pages communication test. Run it from the repository root with Node 24, Playwright and Chromium. Adjust the browser path as needed. Run with NEXTPHASE_CHROME=/usr/bin/chromium node tests/fellowship-pilot/ronda-check.cjs. It uses two browser contexts and synthetic Firebase adapters. The real app and local Scripture reader render the passages. The test opens and closes each passage before sending the next one. The check for automatic opening is an observation at delivery, not a test of an enabled Follow mode.

## What passed

Two synthetic participants exchanged messages in the Family conversation. Each recipient clicked the Scripture attachment. The repeat run asserted all four Acts verses, all nine Numbers verses and James 1:19 in the reverse direction. The recipient could return to the composer each time. The original Pages test also checked an in-memory draft during navigation. Reload recovery is outside that contract. The invitation and household checks below ran separately against emulator rules.

## Earlier work located

- [HGBibleApp development page](https://github.com/emartinie/HGBibleApp/blob/0a468042de9da09b288fe0cdce8b3182f67802c4/index.dev.html) references a Study Together control. [MainStage source](https://github.com/emartinie/MainStage/blob/1e441a5afee174050a0ae987512646e51f24e7a4/js/core/studyTogetherButton.dev.js) contains modal controls, map setup and geolocation code. No call or shared navigation transport appears in that script.
- [The Freedom to Explore and Return](https://github.com/emartinie/NextPhase/blob/077200eacdf69a17e3a6c34244b4b3a17a744cb9/Horizon%202032/The%20Freedom%20to%20Explore%20and%20Return.md) and [Together Without Surrendering Independence](https://github.com/emartinie/NextPhase/blob/043445cc6e6fa142c1362560c8859d1ccb7112da/Horizon%202032/Together%20Without%20Surrendering%20Independence.md) preserve design intent in manuscript history.
- The search covered 59 Git branches and 51 pull request heads in NextPhase, HGBibleApp, MainStage and HomeGroups-Hub before this documentation branch. It examined reachable commit subjects, filenames and selected source and documentation revisions for provider names, call APIs and screen sharing. Large blobs filtered at 2 MB, vendor code, corpus content and unpushed work are outside the source search. No executable Jitsi, JaaS, Zoom, WebRTC or screen-sharing integration was located. The sibling NextPhase-Planning folder referenced by MAINSTAGE-REVIEW.md was unavailable in this cloud workspace. Local machine experiments remain unresolved.

## Two-device acceptance remains open

Use two physical devices on separate networks. Confirm two-way voice. Share a desktop window and have the phone participant identify a change outside the Scripture reader. Change resources while talking, stop sharing and confirm voice continues. Record devices, build, connection method and result. If only reference sharing works, record that separately. A manually opened attachment does not establish continuous following or rejoining the latest shared position.

## Browser results
~~~
Pages check: starting browser.
Pages check: two independent synthetic sessions opened.
Delivered Acts 21:23–26 reader automatically opened? false
[ 'Acts 21:23', 'Acts 21:24', 'Acts 21:25', 'Acts 21:26' ]
Delivered Numbers 6:13–21 reader automatically opened? false
[
  'Numbers 6:13',
  'Numbers 6:14',
  'Numbers 6:15',
  'Numbers 6:16',
  'Numbers 6:17',
  'Numbers 6:18',
  'Numbers 6:19',
  'Numbers 6:20',
  'Numbers 6:21'
]
Delivered James 1:19 reader automatically opened? false
[ 'James 1:19' ]
PASS
Pages check: starting browser.
Pages check: two independent synthetic sessions opened.
Pages check: persisted message, Scripture and reader/draft return passed.
Passed Pages-origin communication: same-origin web config without preview flags, two synthetic members exchanging saved Family messages and Scripture, reader return/draft continuity, outsider denial, unauthorized-domain feedback and public reading despite config failure. No real Firebase calls or records.

~~~
## Firestore emulator and local checks
~~~
Passed group invitation rules: Family and second-group enrollment, private cross-device directory, decline and revocation; any member may invite a named verified recipient; atomic single-use enrollment/profile, private recipient data, no self-enrollment/escalation, wrong-account/unverified/revoked/removed-inviter denial, concurrency, real shared messages, author checks and existing private-chat isolation.
Passed household rules: six participant-only pairs, four-person shared room, scoped queries, immutable metadata/messages and revocation.
Passed: draft isolation by account/community/year/week, navigation continuity, legacy message compatibility, and sign-out cleanup.
Passed shared audio: idle/no autoplay, source validation, same-source position, language-aware queues, finite completion, pause/rate/progress, stale-play cancellation, blocked-play retry, errors and Stop. Synthetic media only.
~~~
Group and household checks used the repository test rules with the local Firestore emulator. Audio is recorded playback. None of these runs used a real call or an internet connection between independent physical devices.

## Distinctions to preserve

- fellowship-session.js lines 5–30 store local draft state and encode references. fellowship-firebase-discussion.js lines 359–378 observe messages and require a click to open the reference. corpus.js line 157 resolves text locally from fetched books.
- app.js lines 1094–1120 support sharing a link. No evidence here of streaming pixels. The older HGBibleApp js/fellowship-shared-reader.js opens a local reader.
- Prior evidence is in FELLOWSHIP-PILOT.md lines 68–70 and 96, COMMUNICATOR-PRESENTATION.md lines 5–12 and docs/group-invitations.md lines 43–59.
- Still unverified across two physical devices: live enrollment, opt-in continuous following, independent detour and return to the latest shared position, presenter handoff, voice, video and desktop-to-phone screen sharing while navigating. Check local or unpublished Together experiments before labeling any of those as unbuilt.

## Host-controlled presentation history

The January work establishes local presentation controls. The older sources and later NextPhase game flow share a design goal. Direct code inheritance and a remote presenter session remain unconfirmed.

| Evidence | Verified behavior and limits |
| --- | --- |
| [January 6 Bingo change](https://github.com/emartinie/MainStage/commit/bb01ee2d04ef8f985eb3dae78efe0767679e181d) and [call event](https://github.com/emartinie/MainStage/blob/5766768580e6252f81a49df18f1218d94a645052/js/bibleBingo.js#L81-L88) | An isolated Chromium check observed the letter, number and call history on the current window. No remote delivery was demonstrated. |
| [January 8 hostCard](https://github.com/emartinie/MainStage/blob/abfe414c4c273454419b1c92312c6e600fc7e227/index.html#L1943-L2091) | Bingo and Trivia occupy a common container. This establishes a reusable layout idea. |
| [HostMode](https://github.com/emartinie/MainStage/blob/5766768580e6252f81a49df18f1218d94a645052/js/hostMode.js) and [presentation screen](https://github.com/emartinie/MainStage/blob/5766768580e6252f81a49df18f1218d94a645052/index.dev.html#L3474-L3506) | Start and stop change local visibility. In an isolated Chromium check duplicate overlay IDs caused Start to show only Exit. Calling Bingo left the separate presentation screen hidden. |
| [Trivia Arena](https://github.com/emartinie/HGBibleApp/blob/98e9b8c239c8aceab985b40f9d6a7fa7b7c2d6a2/index.html#L1552) and [Echad Standard](https://github.com/emartinie/HGBibleApp/blob/98e9b8c239c8aceab985b40f9d6a7fa7b7c2d6a2/cards/biblebingo.html#L4) | Navigation and shared visual conventions survive. No distinct Echad Card Shell controller or HostSession implementation was located under those names. |
| [NextPhase game flow](../games.js) and [rules](../game-rules.js) | Local invitations and turns use a simulated opponent. The existing game check passed rules and phone-sized Trivia and Bingo completion, then stopped when the floating player intercepted the archive click. The full suite remains unverified. |

## Open recovery work

Check the original development workspace when available for HostSession, Echad Card Shell, presentation listeners, Jitsi, JaaS, WebRTC and screen capture. Preserve unpushed files and record the revision and actual behavior before proposing replacements. No local Windows development drive was mounted in the review environment.

Keep NextPhase Fellowship and the corpus as the baseline. During the two-device check, have one participant explore independently while the other keeps presenting. Verify that they can return to the current view and continue talking after screen sharing stops. Record voice, screen visibility, independent exploration and synchronized following separately.
