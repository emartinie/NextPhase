# HomeGroups shared locations • December 30, 2026

Based on NextPhase 03d753a4 (PR #25). Preserves the December 29 archive. Use the current release on both devices. Older readers understand only the previous destinations. No new service, account requirement, hosting plan or database. The session still supports two readers for two hours. Calls stay separate.

## How to use it

1. Open Together. Type Jubilees 1:7, Exodus 1:7, 1 Enoch 1:7 or Didache 1:7, or browse the Ancient Library by work and volume. Use Read to explore privately.
2. In the regular application, open a supported destination and use Bring to Together. This previews the location. Only Share sends it to the other participant. A participant can also start or join from the preview.
3. Follow opens the other reader’s shared destination. Card locations open in the native panel. Literary passages open in the Together verse reader with a link to the native Ancient Library. Use Together on a shared card to return to the session. Choose Explore before changing local controls. Rejoin returns to the latest shared location. Either participant can share next.
4. A shared chapter or question does not broadcast scrolling, private answers, speech, audio, searches, progress, notes, form values or game moves. Each participant uses their own controls. Public locations may require both participants to have the same corpus release and their own access.

## Coverage of the 88 registered views

69 common card views, three dedicated readers and 16 exclusions or workspaces. The detailed local inventory has one row per catalog destination, chapter or excluded view. Counts below overlap where views offer several ways to open one resource. They are not counts of separate works.

| Area | Integrated behavior | Limits |
|---|---|---|
| Scripture | All 66 KJV books, chapter and single-chapter ranges, selected verses, reading tools and sharing from the native reader | Private original-language and Strong’s tools remain role-specific. Existing English-only Nehemiah 7:68 and untagged words remain. |
| Ancient Library | 18 catalog entries, 12 readable collections, 115 editions or volumes and 2,696 chapter records. Includes Enoch, Jubilees, 4 Ezra, 1 Clement, Didache, Psalms of Solomon, Hermas, Testaments, Josephus, Philo, Suetonius and Tacitus. Repeated Josephus numbers use occurrence within the volume. | Six catalog-only entries have no bundled reader. 2 Esdras 3–14 maps to 4 Ezra. Other chapters are unavailable. Native volume selection resolves ambiguous citations. |
| Week and study tools | Week chooser, tools, schedule day, three language tabs, outlines, commentary, teaching resources, audio shelf and archive for all 52 weeks | No synced playback, theme or participant history. |
| Reference | 29 readable reference resources, dictionaries, lexicons, topics, related passages, commentary, cross references, translation samples, NT notes and Bible references in the Hebrew Library | Seven original catalog entries marked unavailable are excluded. Restricted or missing editions remain unavailable. External sources use their own access rules. The alignment panel offers existing links only. Free-form external queries are excluded. |
| Research | 17 published investigation IDs, 32 article records, existing named anchors, sources, two listening records, 310 intertext comparisons and backlog browser | No newly assigned paragraph IDs. Backlog, translations and search screens share supported positions or the destination only. |
| Law and people | 608 commandment records, seven covenants, eight contributors, 72 teaching selections and one debate | External media remains under local playback control. |
| Learning | Learning tools, path list, available journey and steps, topic collections, Jesus, Origins and notes, alphabet and letter, 73 distinct presentation selections, 2,144 assessment questions | Four unavailable paths omitted. Personal scores, progress, answers, media and presentation slides are independent. |
| Calendar and timeline | Three models, 21 model/event combinations, Fall Feasts, Sukkot and Omer counts, Sacred Time with 30 timeline entries | Selection, not animation or live countdown synchronization. |
| Preparedness | Tools, practice exercises, Be Ready catalog, folders/categories, 1,061 document records, radio and prayer maps with public zones, radio resources, preparedness research, Common Ground and briefing | Catalog records do not transfer PDFs. Map pan, device position, private contacts, prayer notes, recordings and exercise submissions remain local. |
| Fellowship | Action menus, community entry point, weekly archive, learning and preparedness action menus | No shared identity, membership, chat contents or authenticated access. A destination grants no additional permissions. |
| Games | Game lobby and selection for Bible Trivia and Bible Bingo | Existing browser-local game simulations. Shared turns, random boards, draws, scoring and multiplayer require synchronized activity state. |

## Exceptions and boundaries

- The learning and preparedness workspace switches use their existing tools and individual cards. They do not transfer a whole workspace or browser history.
- Personal or protected views excluded from sharing are themeManager, learningConversations, fellowshipChat, fellowshipConversations, fellowshipInvitations, conversationInvitation, conversationInvite, briefingDiscussion, prepContacts, note, private and dm. Actions shareContext and attach are editors, not destinations.
- Other application components support views. Floating players, speech, dock positions, gestures, workspace swipes, visual theme, device sensors, forms, sign-in, authentication and Firebase transport stay local. The standalone preparedness practice page stays separate. No new network operations for sending messages, real game data or membership grants.
- The session client carries compact identifiers for known public locations through the current reference field. The receiver looks them up against its own catalog. No incoming value becomes a raw URL or unchecked file path. These short identifiers are navigation aids, not credentials or permanent scholarly citations. Indexed entries require consistent catalog ordering across devices. A new edition should preserve keys or version the mapping.

## Verification

Run node tests/together/locations.mjs for catalog round trips and chapter checks. Run references.mjs, navigation.mjs, bible66.mjs, week13.mjs and words.mjs for existing coverage. Browser tests native.cjs, whole.cjs and inventory.cjs use local browsers with external requests blocked and a simulated room. The inventory test renders one representative per common view, not every possible record. The whole test checks investigations, Jubilees, Exodus, private exploration, 1 Enoch, reload, native reader and role exchange. Use separate real devices for mobile acceptance.

For recovery, retain PR #25 as the immediate previous revision and use a reviewed revert of the expansion commit if necessary. The pre-existing December 29 archive has not been changed.
