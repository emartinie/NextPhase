# Bring a native reading to Together

[Recovery and Didache](together-recovery-didache.md) and [invitation handling](https://github.com/emartinie/NextPhase/pull/24) are the baseline. Earlier participant reports establish Didache, changing leaders and recovery. This change adds a way to select the reading from its original reader. Existing invitations and room messages remain compatible.

## Repeat the check

1. Open Didache chapter 1 in the Ancient Library. Choose Bring to Together, start a study and privately give the invitation to the second reader. Verify that nothing has been shared. Choose Share Didache 1.
2. Join and follow. Close Together and open Acts 21:23–26 in the native Scripture reader. Bring it to Together. The first reader should still see Didache. Rejoin Didache 1 and repeat the private preview.
3. Refresh the exploring tab. Confirm Acts remains private and Share Acts 21:23–26 transfers leadership in the same room. Follow on the original device, refresh and confirm it still follows. End the study and check both screens.
4. On real devices also check the separate Stay, Switch and ended-room scenarios in the earlier checklist. The local fixture does not validate the remote service, two physical devices or invitation switching.

Run each tests/together/*.mjs with Node. Run node tests/together/native.cjs with Playwright and Chromium available (optional CHROMIUM_PATH). Two isolated Chromium contexts passed steps 1–3 with a local room fixture. The guest starts with a native reader deep link beneath the invitation. The fixture accepts only simulated traffic and records aggregate counts. No live invitation is needed.

## Reuse and protection

The corpus owns immutable IDs and positions. A reader supplies a reference to the private preview. Only explicit Share sends its validated room label. The resolver currently supports bundled KJV chapters and single-chapter verse ranges, plus Didache 1. Future resources need a stable ID, authorized local source, exact position validation and a compatible room representation. No source URL, private annotation or arbitrary ID is used as a remote lookup. Public resources remain downloadable. Keep unpublished material out of public bundles.

## Operating notes

- Existing devices, operating systems and browsers render the readings. Local reference construction and the test fixture require no paid service. The tab stores its recovery position and the browser stores its seat. Protect invitations and avoid logging seat identifiers.
- Existing static hosting supplies corpus files. The existing session service carries room state. Hosting allowances, overage rules and current bills were not verified. Treat these separately from free local processing. No new provider, billing activation or additional spend.
- A sample local run sent 15 JSON request bodies totaling 1,467 UTF-8 bytes (one start, two joins, two shares, nine polls and one end). Timing affects counts. This excludes responses, headers, transport and static resource downloads. Two visible tabs polling every four seconds imply 1,800 scheduled polls per hour plus action requests. No production telemetry or timing changes.
- If measured use approaches a verified limit, record the affected feature, actual cost, no-cost alternatives and measurable benefit before requesting spending approval.
