# Together • Recovery and Didache 1

Start from [NextPhase on GitHub Pages](https://emartinie.github.io/NextPhase/?v=invite29). Invitations use emartinie.github.io/NextPhase/ with a private fragment. They do not use homegroups.org. Domain migration is unnecessary for this pilot. Keep each invitation private. Start a fresh study in the updated reader so both readers have the pilot code. Older clients may be unable to resolve Didache.

## Same-tab reload

Refresh reuses the existing browser identity and polls for its existing seat. It never starts a new room or claims a guest seat on refresh. The tab stores a room reference, last reading and following choice. Following restores the current shared reading. Independent readers keep their own position. A new invitation takes precedence. The existing service enforces two participants and two hours from creation. The original link in the same browser is still the fallback after closing a tab or navigating away. While waiting for a partner, select the Private invitation link field to highlight the full URL for manual copying, or use Copy invitation. Send link is available when the browser supports native sharing. The URL clears when the second seat is filled. Keep your own private copy until finished.

Opening another invitation in the same tab offers Stay here or Switch study. Switching does not end the previous room for your partner. A failed join leaves the original seat intact. Use the original saved link to return. If the other reader is exploring, the Rejoin button names the current destination and updates with each new share. Voice and video stay separate.

## Two-reader check

1. Share John 3:16 and have the second reader choose Follow. Refresh each tab separately. Check that the leader and follower return to the same reading without another invitation.
2. Choose Explore on the follower. Read Psalm 23:1 privately. Change the shared Scripture on the other device. Reload the exploring tab. Verify that Psalm 23:1 stays in view until Rejoin.
3. While the second reader explores Scripture, open Read Didache 1 on the first device. Only Share Didache 1 changes the shared position. Rejoin from the other device. Verify the historical literature heading, Lightfoot credit, authority notice and absence of biblical word tools.
4. Refresh the follower. Share John 3:17 from that device. The first reader chooses Follow and sees KJV Scripture again in the same room. End the study and verify closure on both devices.

## Scope and provenance

The exact reference Didache 1 is resolved locally through getAncientText and displayed with the existing Together verse reader. Source data stays in corpus/reference/ancient-library/didache/book.json. No new endpoint, book copy, account, room or change to the shared service. The session continues to carry only a reference. The existing room accepts this reference format. Do not infer support for arbitrary resources.

The December 29 baseline is commit 5789e68d50691b6602e9f86699ec09e48a79f208. The service HTML comparison found one injected script containing __CF$cv$params and /cdn-cgi/challenge-platform/scripts/jsd/main.js. Excluding that script restored the exact archived HTML. See [Cloudflare JavaScript detections](https://developers.cloudflare.com/cloudflare-challenges/challenge-types/javascript-detections/). No changes to service protections or archived files.

A later candidate is a published HomeGroups investigation with a stable section reference. Keep invitations, presence and following reusable independently of Together. No investigation sharing is included here.

## Invitation regression checks

Use two independent profiles to start two rooms. Save both invitation URLs privately. Selecting the field should highlight the entire link. Open the first invitation in the second tab by changing just the fragment. Stay here must keep the second room. Repeat and choose Switch study. The host’s invitation must disappear once the guest joins. Share Exodus 2:11–25, follow, then explore. Confirm Rejoin Exodus 2:11–25 changes to Rejoin Didache 1 on a new share without moving the explorer. Reload and rejoin. End the first room, return to the second, then attempt a switch to the ended room. Confirm the second room still works. End all test rooms.
