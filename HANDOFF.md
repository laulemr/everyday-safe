# Everyday Safe — handoff for a new Claude session

Read this first. It replaces the long design conversation this app was built in.

## What this is

**Everyday Safe** (formerly "ESQ Ready") is a gamified health-and-safety microlearning web app for University of Alberta staff, owned by HRHSE, built by Laura Velázquez (CTL instructional designer). It started for the OD team at Enterprise Square (ESQ, 10230 Jasper Ave, Edmonton) and keeps ESQ-specific facts (address, Security number, floor plans), but the brand is people-centred, not building-centred.

- Live version: claude.ai artifact **https://claude.ai/artifact/9CANNBmq7e2eU3UQ6t4Z3U** (version 169, 2026-11-04). Not reachable from later sessions.
- Working preview (2026-11-17 onward): **https://claude.ai/artifact/Gu5QWt6b57akGHFCm6Jkqa**, published from files (`index.html` with a `<!DOCTYPE html>` + meta prefix, `data/bank.json`, `img/*`). Its page refers to the `db`/`comments` capabilities (account sync, team view) but they are not declared yet, so progress is local-only there.
- An old duplicate artifact "ESQ Ready" (82F2S3nThKTvSo1ipXvxUG) is stale — not the current app.
- Single-page app: one HTML file + `img/` + `data/bank.json`. No framework, no build tooling beyond `build.py`.

## Folder map

| Path | What |
|---|---|
| `index.html` | The built app (identical to the published v169). Needs a web server so it can fetch `data/bank.json`. |
| `standalone.html` | Same app with the question bank built in — opens by double-click, offline. Keep `img/` beside it. |
| `img/` | Every image the app uses (78). Lesson images are standardized to **2:1**. |
| `data/bank.json` | Question bank: 211 questions + branching cases; each has a `lesson` field ("1.2" etc.) and `format` (sort/order/rank/hotspot/branching/dialogue) or `type` (choice/multi). |
| `src/` | Editable source (see below). |
| `build.py` | Rebuilds `index.html`, `standalone.html`, `build/app.js`, `tests/test.html`. Run `python3 build.py`. |
| `tests/` | Playwright tests (see below). |
| `original-artwork/` | Not in this package (too large for a Claude project). Laura's unedited originals are in a separate zip, `everyday-safe-original-artwork.zip`. |

## How the source is assembled (important)

`build.py` concatenates, inside one IIFE:
1. `src/app1.js` — state, storage, migration, helpers, `dialog()`, `toast()`.
2. **Selected line ranges** of `src/content-base.html` — legacy content from v1 (procedure modules `M`, `LEARN` cards, `ULES`, `WORKED`, image maps `QIMG/STORYIMG/INTROIMG/LIMG/VPLAN`, SVG visuals `QV`). The ranges are hard-coded line numbers in `build.py`: **if you edit content-base.html, keep the line count of each range identical** (pad with blank lines) or the build breaks. Many image swaps are done as string `.replace()` calls in `build.py` instead.
3. `src/app2.js` — curriculum: `UNITS`, `LESSONS` (26 + `FINALL`), `CPATHS` (Explore sections), `MISSIONS`, `BADGES`, `LEVELS`.
4. `src/app3.js` — bank loading, `toItem`, the lesson player, `resolve()` (feedback), renderers `R.choice/multi/order/rank/sort/branch/pairs/hazards…`, `startLesson()` (resume prompt).
5. `src/app3b.js` — Unit 1 pattern renderers (`R.model/compare/fade/explore/locate/mission`) and Unit 1 lesson flows `L11–L14`; many `QIMG.x=[...]` image overrides live here.
6. `src/app3c.js` — `R.convo`, consequence text map `CQM`, Units 2–5 flows `L21–L52`; more `QIMG` overrides.
7. `src/app4.js` — finish screen, Keep Ready plan, navigation, Home (`drawHome`, `heroCTA`), Learn path cards, Building, More.
8. `src/app5.js` — sync to claude.ai account storage, progress codes, team/leads pages, onboarding, boot.
`src/head.html` = all CSS (later override blocks win); `src/body.html` = markup shell.

To change an image on a question: find its `img:'key'` in the flow (app3b/app3c) or content-base, then either add `QIMG.key=['img/file.webp','alt text']` in app3b/app3c, or give that one step its own key via `Object.assign({},step,{img:'newkey'})`. Story screens take `simg:['img/x.webp','alt']`.

## Tests

From `tests/` (needs Node + Playwright + Chromium; axe-core for ax.js):
- `node t2.js` — bot plays all 26 lessons + final; prints done/accuracy and any page errors. (`final` accuracy varies by random case; done:false at 78% is normal.)
- `node ax.js` — axe accessibility scan of main screens.
- `node tpers2.js` — leave mid-lesson, reopen, check "Welcome back" + resume dialog.
- `node t404.js` — walks screens and reports missing files.
Run `python3 ../build.py` first; it creates `tests/test.html` (the build with test hooks) that the tests use.

## Design decisions to keep

- **Brand:** U of A 2025/26 Master Brand. Green `#275D38`, Gold `#F2CD00`, Rich Black `#2B292A`, grey `#595959`, Digital White `#F5F5F5`, coral `#E56A54` only as non-text accent. Fonts Roboto Slab (headings) / Roboto (body). Light theme forced. Corners 8px (6px small). Laura rejected coloured accent stripes — keep secondary colours out except progress-state bars.
- **Images:** flat illustration style, U of A palette, off-white bg ~#EEEFE7/#F8F4EC. Lesson image frame = 2:1, `object-fit:contain`, never cropped; pad sides with matching background. Unit cards use `img/uN-scene.webp`.
- **Pedagogy:** lessons follow patterns Demonstrate→Guide→Apply, Explore→Locate→Retrieve, Compare→Explain→Transfer, Problem→Model→Solve, Observe→Interpret→Respond, Retrieve→Feedback→Reapply (Keep Ready). Feedback shows the **consequence** of the choice, not just right/wrong. Wrong answers requeue a new situation (max 2).
- **Branching stories:** weaker choice = gold warning ("Careful. What happens:"), strongest = green.
- **Order questions** may include distractor tiles; Submit unlocks once enough tiles are placed; extra tiles count as wrong.
- **Progress:** saved automatically (localStorage key `esq-ready-v2`; synced to the user's claude.ai account when available). Home shows "Welcome back · Pick up where you left off"; reopening a half-done lesson asks Continue / Start over. Full reset is More → Start over. Progress codes start `ESQ2.` (kept for compatibility).
- **Navigation:** header back arrow + single main button (Previous/Next bar was discussed but not built).

## Hard constraints (from Laura — do not break)

- No leaderboards; never show individual results to coworkers. Team view is unnamed weekly totals only.
- Never collect who needs help on stairs (health information).
- Floor Warden name and user name stay local only (stripped from sync).
- "Keep it as is" is a duress phrase in the content — leave it.
- Laura wants direct, honest feedback, not agreeable answers.

## Open items / known issues

- Content written by Claude (new scenarios, consequence lines, the Lesson 1.2 "feels faint" question) needs safety-expert review.
- Floor Warden is drawn in a **yellow** vest in Lesson 1.4 step 2; text elsewhere says **red** cap and vest.
- Wheelchair sign drawn green; text says blue.
- Lesson 1.1: wallet/keys left on desk in the "grab" image; muster point image shows no LRT station.
- Lesson 3.1 lunchroom steps 1–4 look nearly identical; 911 bubble text small.
- Lesson 3.2 Q2 image reuses the crutches/elevator character.
- Catering-cart question image already shows the correct answer.
- Some image alt texts name race/age/body type — Laura may prefer action-only alt text.
- Building tab/"Your building 0 of 5 lit" is still building-centred; could become "Your safety skills".
- Optional: Previous/Next footer, confetti results screen, delete stale duplicate artifact.

## Publishing (if the new session has the Artifact tool)

Publish `index.html` content to the existing URL above with `files` for any new/changed images under `img/`. `index.html` now starts with `<!DOCTYPE html>` and charset/viewport meta (since 2026-11-18), so it works on GitHub Pages and publishes to the Artifact host as is.

## Session 2026-11-17 changes

- "Watch it done" (R.model) steps: image now inset inside the white card (16px padding, 8px radius, max 520px wide, centred); step number moved beside the action text as a solid green circle (`.mrow`). Applies to every Demonstrate step.
- Order questions: emptied tile tray hidden once feedback shows (`.tiles:has(~ .fb){display:none}`), removing the gap above feedback.
- New images (all 2:1 webp, 1400x700; wider/taller sources padded, never cropped):
  - 1.1 story "A different morning" → `escalator-story.webp`; "Escalators are faster" → `escalator-faster.webp` (QIMG.escalator); 3rd-floor route order → `route-3f.webp` (QIMG.route3f); missing colleague → `missing3.webp` (QIMG.missing); smoke stairwell → `smoke-stair2.webp` (QIMG.smokestair).
  - 1.2 Q7 "feel faint" → `faint.webp` (QIMG.faint).
  - 1.3 Jae steps 2–5 → `fire-door`, `fire-pull`, `fire-call`, `fire-stairs`; extinguisher Q → `extinguisher-q.webp`; desk "find without thinking" → `desk-find.webp` (QIMG.gear); kitchenette order → `kitchenette-fire.webp` (QIMG.kitchfire).
  - 1.4 intro → `intro-mobility2.webp` (INTROIMG.mobility).
  - 2.1 intro image removed (`delete INTROIMG.room`); story → `room-story.webp` (STORYIMG.room).
  - 3.2 coffee code: story + Q1 → `visitor-story.webp` (STORYIMG.coffee, QIMG.visitor); Ana steps 1–4 → `coffee-call`, `coffee-say`, `coffee-detail`, `coffee-lock`; build-your-call → `coffee-build.webp` (QIMG.buildcall); "What does Security do" → `security-hears.webp` (QIMG.sechears).
- Alt text for all new images is action-only (no race/age/body type).

### Image issues flagged, not yet fixed
- Pull station drawn yellow (Jae step 3); extinguisher yellow and alarm box green (extinguisher Q). App text says red pull station; Canadian extinguishers are red.
- Jae step 4 calls 911 while still near the fire; suggest stairwell/outside or add "call from a safe spot" to the Why line.
- Ana step 4: Ana stands in the door window after locking in (should be out of sight); desk appears outside the room. Visitor's hand-on-chest in steps 1–3 can read as chest pain. Steps 1–3 desks differ; step 3 nearly identical to step 2.
- 1.4 intro: wheelchair is entering the elevator (lesson says wait in the lobby, never use the elevator); sign still green vs "blue" in text.
- 3rd-floor route image shows the full route (gives away the order answer) and an outdoor muster sign (should be upper LRT platform).
- Smoke stairwell image arrow points to the other exit (gives away the answer).
- Missing colleague image shows the train level, not the upper platform, and nobody at the muster point.
- "Escalators are faster" uses different characters from the preceding story image.
- "What does Security do" image shows the caller, not Security.
- Build-your-call image has a column of empty boxes that look like answer tiles.
- 2.1 story image shows a propped-open door (may pre-reveal a hazard).

## Session 2026-12-01 changes

- Bank questions can now carry their own image: add `"img":["img/file.webp","alt text"]` to the question in `data/bank.json` (`toItem` in `src/app3.js` registers it as `QIMG['bank-<id>']`).
- `evac-01` (3rd-floor meeting, "probably the drill") → `img/evac-01-meeting.webp` (Laura's artwork, 3:2 source padded to 2:1, not cropped).
- `evac-02` (2nd floor beside the escalators) → `img/evac-02-escalators.webp` (Laura's artwork, 16:9 source widened to 2:1 by extending the edge columns, not cropped).
- `evac-03` (push bar tone, "It's alarmed") → `img/evac-03-pushbar.webp` (Laura's artwork, second version, already 2:1, resized only). Note: the door is still drawn open, while the question is about a door that has not unlocked yet.
- `evac-04` (stairs continue to the concourse/LRT) → `img/evac-04-mainfloor.webp` (Laura's artwork, second version: stairs continue down to a train platform; 16:9 widened to 2:1 by extending the edge columns). Notes: the open door under the EXIT sign still shows the correct answer; EXIT sign is green while app text says red.
- `evac-05` (main floor exit door won't open, blue pull station) → `img/evac-05-pullstation.webp` (Laura's artwork, 16:9 widened to 2:1 by extending the edge columns).
- `evac-06` (just left by the main floor exit, where do you go) → `img/evac-06-outside.webp` (Laura's artwork, already 2:1, resized only). Note: drawn as a park-like setting with lawns and trees; ESQ is on Jasper Ave downtown and the muster point is the upper LRT platform.
- `evac-07` (alarm stopped, fire trucks leaving, 3:00 meeting) → `img/evac-07-allclear.webp` (Laura's artwork, already 2:1, resized only). Note: the muster point sign is drawn on the pavement right beside the building door in a park-like setting; ESQ's muster point is the upper LRT platform.
- `evac-08` (alarm at your desk, what to do before the stairs, select all) → `img/evac-08-desk.webp` (Laura's artwork, already 2:1, resized only). Note: one correct option is "close your drawers and file cabinets", and the drawers are drawn closed already; no phone or call is shown.
- `evac-f01` (alarm while on a call at your desk, put the evacuation in order) → `img/evac-f01-desk-call.webp` (Laura's artwork, already 2:1, resized only). Applies to the bank version of the question; the Lesson 1.1 "Finish Priya's route" step keeps its own image.
- Removed bank question `plan-05` ("Tap the TWO stairwells you'd use") at Laura's request. The team challenge "Navigate ESQ" used it as round 1; that round now uses `plan-09` (unfamiliar floor) so the challenge keeps three rounds.
- The five `hotspot` bank questions (`plan-08`, `plan-09`, `hazards-f01`, `hazards-f02`, `alerts-f01`) were worded "Tap…" but the app shows them as answer buttons (`hotspot.list_alternative`), with nothing to tap. Reworded each `q` as a choice question and dropped the "Find it" label (`hot` flag removed in `toItem`). `plan-08` no longer shows the 3rd-floor plan, which does not mark help stations. The `hotspot.image`/`targets` fields are still unused.
- `fire-01` (smoke and flame in the copy room recycling bin, what do you do first) → `img/fire-01-copyroom.webp` (Laura's artwork, second version, already 2:1, resized only). Note: drawn from inside the room with the door closed, while the question says you are walking past the room.
- `fire-02` (copy room door closed on a small fire, pull station by the stairwell, "let's call Security") → `img/fire-02-pullstation.webp` (Laura's artwork, already 2:1, resized only).
- `fire-03` (in the ESQ parkade when the alarm sounds, car beside you) → `img/fire-03-parkade.webp` (Laura's artwork, already 2:1, resized only). Note: the alarm box is drawn with yellow flash marks; other new images use red.
- `fire-04` (wastebasket fire, extinguisher on the wall, never trained) → `img/fire-04-wastebasket.webp` (Laura's artwork, already 2:1, resized only).
- Lesson 2.1 choice step "You can't untie the banner from the sprinklers…" (module `room`, not a bank question) → `img/room-banner-heater.webp` via `QIMG.bannerheater`, attached in `src/app3c.js` right after the `QIMG.callsec` line (Laura's artwork, already 2:1, resized only).
- Lesson 2.1 choice step "You're opening the workshop. What's a 20-second safety habit for facilitators?" → `img/room-workshop.webp` via a `QIMG.facilitate` override in `src/app3c.js` (Laura's artwork, already 2:1, resized only). Replaces `img/d457568d9c.webp`, which is still in `img/` but no longer used by this step.
- Lesson 2.1 story "Your morning walk" no longer shows an image (it was falling back to the meeting-room story image, `STORYIMG.room`). Story steps now accept `noimg:1` to suppress the lesson's default story image.
- `fire-05` (trained to use an extinguisher, PASS, where do you aim) → `img/fire-05-aim.webp` (Laura's artwork, already 2:1, resized only). Note: the hose nozzle is drawn pointing at the lower part of the basket, close to the correct answer (the base of the fire).
- `fire-06` (where are ESQ's base-building extinguishers kept) → `img/fire-06-hallway.webp` (Laura's artwork, 3:1 source padded top and bottom with ceiling and floor colour to 2:1, not cropped). Note: the picture shows extinguishers in a hallway beside a stairwell, which is the correct answer.
- `fire-07` (air vents go quiet during an alarm) → `img/fire-07-vents.webp` (Laura's artwork, 3:1 source padded top and bottom with ceiling and floor colour to 2:1, not cropped).
- `fire-f01` (copy room fire, put your actions in order) → `img/fire-f01-copyroom-hall.webp` (Laura's artwork, 3:1 source padded top and bottom with ceiling and floor colour to 2:1, not cropped). Applies to the bank version; the Lesson 1.3 flow steps keep their own images. Note: the copy room is drawn as an open doorway with no door, while one step is "Close the door behind you".
- Lesson 1.4 choice step "It's 7 PM… alone on your floor… knee injury… The alarm sounds." (module `mobility`, `img:'alone'`) → `img/mobility-alone.webp` via `QIMG.alone` in `src/app3c.js`, replacing the built-in line drawing (`QV.alone`). Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped. The Lesson 1.4 flow (`L14` in `src/app3b.js`) used to blank this step's image with `{img:''}`; that override is removed so the picture shows.
- `mobility-01` (which colleagues should say they'd need help on the stairs, select all) → `img/mobility-01-colleagues.webp` (Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped). The four figures match the options in order: Lee (hand on chest), Dana (pregnant), Raj (crutches), Sam (by the elevator).
- `mobility-02` (teammate with a heart condition tells you privately, best next step) → `img/mobility-02-private-talk.webp` (Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped).
- `mobility-04` (alarm sounds, colleague on crutches and her two helpers, where do they go) → `img/mobility-04-helpers.webp` (Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped).
- `mobility-05` (two helpers waiting in the elevator lobby, Floor Warden has left, how long do you stay) → `img/mobility-05-lobby-wait.webp` (Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped). Note: the Floor Warden is drawn in a yellow vest; app text says red cap and vest (same open item as Lesson 1.4 step 2).
- `mobility-06` (8:00 PM, Sam alone on the 4th floor on crutches, alarm sounding) → `img/mobility-06-sam-call.webp` (Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped).
- `mobility-07` (after hours, waiting in the elevator lobby, phone left at the desk, how to reach Security) → `img/mobility-07-lobby-no-phone.webp` (Laura's artwork, 3:1 source padded top and bottom to 2:1, not cropped). Note: no help station is drawn in the lobby.
- `hazards-f02` (morning walk past the stairwell, which would you fix or report) → `img/hazards-f02-stairwell-walk.webp` (Laura's artwork, 16:9 source with plain wall-colour bars at the sides to reach 2:1, not cropped). Shown on the Lesson 2.1 path. Notes: more detailed style than the other images (textures, cast shadows); of the six options only the wedged door is clearly drawn — no exit sign, cart, smoker, help station or pull station appear, and the box is in the hallway rather than on the landing.
- `hazards-07` (stack of chairs blocking an extinguisher, stairwell exit light out) → `img/hazards-07-chairs-exit-light.webp` (Laura's artwork, 16:9 source with plain wall-colour side bars to 2:1, not cropped; same detailed style as `hazards-f02`). Note: the stairwell door is also drawn wedged open, a hazard the question does not mention.
- `care-26` (hot desk, cracked warm universal power adaptor) → `img/care-26-adaptor.webp` (Laura's artwork, 16:9 source with plain wall-colour side bars to 2:1, not cropped; detailed style).
- `care-27` (January, colleague slips on slush inside the suite entrance, select all) → `img/care-27-slush-slip.webp` (Laura's artwork, 16:9 source with plain wall-colour side bars to 2:1, not cropped; detailed style).
- `hazards-01` (warm afternoon, stairwell door wedged open for airflow) → `img/hazards-01-wedged-door.webp` (Laura's artwork, 16:9 source with plain wall-colour side bars to 2:1, not cropped).
- `hazards-02` (stacking boxes on a shelf under a sprinkler head, how much space to leave) → `img/hazards-02-sprinkler-shelf.webp` (Laura's artwork, 16:9 source with plain wall-colour side bars to 2:1, not cropped).
- `hazards-03` (colleague wants to hang streamers and a banner from the sprinkler pipes) → `img/hazards-03-streamers.webp` (Laura's artwork, 16:9 source with plain wall-colour side bars to 2:1, not cropped). Note: the decorations are drawn already hung, while the question says the colleague wants to hang them.
- `hazards-04` (chilly desk, colleague offers a small electric space heater) → `img/hazards-04-space-heater.webp` (Laura's artwork, close to 2:1 already; thin wall-colour strips added at the sides, not cropped). Note: the background still shows streamers and pennants tied to the sprinkler pipe (from the `hazards-03` scene), a hazard this question does not mention.
- `hazards-05` (hot desk, laptop cord won't reach, extension cord under the rug) → `img/hazards-05-cord-under-rug.webp` (Laura's artwork, close to 2:1; thin wall-colour strips added at the sides, not cropped). Note: the extension cord is drawn already run under the rug, while the question says a colleague suggests it.
- `hazards-06` (contractor smoking in a stairwell inside ESQ) → `img/hazards-06-smoking-stairwell.webp` (Laura's artwork, close to 2:1; thin wall-colour strips added at the sides, not cropped).
- `hazards-08` (tidying a storage room, which are fire hazards, select all) → `img/hazards-08-storage-room.webp` (Laura's artwork, second version sent, close to 2:1; thin wall-colour strips at the sides, not cropped). All five options appear in the picture; "no circuit protection" on the power bar cannot be seen, and the closed door is a room door rather than a stairwell door.
- `hazards-f01` (shared copy and storage room, which are fire or electrical hazards, some things are fine) → `img/hazards-f01-copy-storage-room.webp` (Laura's artwork, slightly wider than 2:1; thin ceiling- and floor-colour strips added top and bottom, not cropped). All seven options appear in the picture; the closed door reads as the room door rather than a stairwell door.
- Lesson 2.2 opening story (the `u-control` story: new hot desks, power cord across the walkway to the shared printer) → `img/control-cord-walkway.webp`, set as `simg` on the story step in `L22` (`src/app3c.js`). Laura's artwork, slightly wider than 2:1; thin ceiling- and floor-colour strips added top and bottom, not cropped.
- `hazmgmt-13` (printer cord across the walkway, rank the team's fixes) → `img/hazmgmt-13-cord-fixes.webp` (Laura's artwork, same scene as the Lesson 2.2 story with a colleague thinking it over; slightly wider than 2:1, thin strips added top and bottom, not cropped).
- Lesson 2.2 worked example (box of printer paper on the hallway floor) → `img/control-box-hallway.webp`. Worked-example screens (`R.worked` in `src/app3.js`) now show an optional image given as `simg:['img/file.webp','alt']`; it is attached in `L22` (`src/app3c.js`). Laura's artwork, slightly wider than 2:1, thin strips added top and bottom, not cropped. The follow-up question ("The box in the hallway: what's the expert's next step?") shows the same image via `QIMG.boxhall`.
- `hazmgmt-f01` (box slid off the top shelf of a tall cabinet, rank the fixes) → `img/hazmgmt-f01-top-shelf.webp` (Laura's artwork, second version: close-up of the cabinet with a gap on the top shelf; already 2:1, resized only). The story screen just before it ("The top shelf") shows the same file, set as `simg` on the story step in `L22` (`src/app3c.js`).
- `hazmgmt-10` (frayed cord on the team's shared kettle) → `img/hazmgmt-10-kettle-cord.webp` (Laura's artwork, slightly wider than 2:1, thin strips added top and bottom, not cropped).
- `hazmgmt-07` (you've put controls in place, what should happen next) → `img/hazmgmt-07-controls-in-place.webp` (Laura's artwork, the tidy desk scene without a person; slightly wider than 2:1, thin strips added top and bottom, not cropped).
- First level renamed from "Newcomer" to "Beginner" (`LEVELS` in `src/app2.js`), from Laura's review comment on the Home screen.
- `hazmgmt-01` (cord across the walkway to the printer, hazard identified, what's the next step) → `img/hazmgmt-01-cord-identified.webp` (Laura's artwork, slightly wider than 2:1, thin strips added top and bottom, not cropped).
- `hazmgmt-02` (hazard very likely to hurt someone and the harm serious, what is the risk level) → `img/hazmgmt-02-wet-floor-stairs.webp` (Laura's artwork, slightly wider than 2:1, thin strips added top and bottom, not cropped). The question names no specific hazard; the picture supplies one (a wet floor at the foot of stairs).
- `hazmgmt-04` (low new light fixture, team posts a "Watch your head" sign, what type of control) → `img/hazmgmt-04-watch-your-head.webp` (Laura's artwork, already 2:1, resized only).

## Session 2026-12-15 changes

- `mobility-03` (how many helpers for each person who needs help on the stairs) → `img/mobility-03-stairs.webp` (Laura's artwork, already 2:1, resized only). Note: the stairs are empty; no person or helpers are shown, and the background is pinker than the cream of the other images.
- `mobility-f01` (branching story: work through the alarm with Priya) → `img/mobility-f01-hallway-alarm.webp` (Laura's artwork, 2.5:1 source padded top and bottom with ceiling and floor colour to 2:1, not cropped). Notes: Priya is not shown; the background is the pinker peach, not the cream of the earlier images.
- `hazmgmt-06` (team stops storing boxes on top of tall cabinets, what type of control) → `img/hazmgmt-06-boxes-on-cabinets.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped). Notes: the picture shows the boxes still on the cabinets (the situation before the decision); pinker peach background.
- `hazmgmt-35` (strong-smelling whiteboard spray cleaner, rank the fixes) → `img/hazmgmt-35-spray-cleaner.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped; pinker peach background).
- `hazmgmt-36` (new sliding glass partitions in the meeting area, what should the change trigger) → `img/hazmgmt-36-glass-partitions.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped; pinker peach background).
- `psych-01` (which of these count as psychological hazards, select all) → `img/psych-01-hazard-checklist.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped; pinker peach background). Note: every icon on the checklist is a physical hazard, and the slip and ladder rows are ticked; those two match the question's wrong options ("An oil spill on the floor", "A loose ladder step"), so the picture may steer learners toward them.
- `hazmgmt-34` (three late-evening workshops, moving heavy tables at 7 AM on little sleep) → `img/hazmgmt-34-7am-clock.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped; pinker peach background).
- `psych-44` (after a ceiling leak, Dev keeps worrying about mould and is teased) → `img/psych-44-ceiling-mould.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped). Note: the picture shows obvious, heavy mould, while the question is about a worry that has not been checked ("You can't know that" in the feedback); the picture makes the right answer plain and makes the teasing colleagues look simply wrong.
- `hazmgmt-30` (contractor replacing ceiling tiles, ladder narrows the route to the kitchenette, dust on desks) → `img/hazmgmt-30-ceiling-work.webp` (Laura's artwork, 2.33:1 source padded top and bottom to 2:1, not cropped; pinker peach background). Note: no contractor is shown, only the ladder; the dust is drawn faintly.
- `hazmgmt-31` (Facilities says contractors will rewire part of the floor, you run a 30-person workshop Thursday, select all) → `img/hazmgmt-31-rewiring-notice.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped; pinker peach background). The picture contains readable text, repeated in the alt text.
- `hazmgmt-32` (outside company installing a large temporary display rig, you are the U of A representative) → `img/hazmgmt-32-display-rig.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped; pinker peach background).
- `psych-02` (colleague says bullying is a personal matter, what's accurate) → `img/psych-02-bullying-shadow.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped). Note: a different style from every other image (dark silhouettes, orange wall, dramatic giant shadow) and a much heavier tone than the app's calm scenes.
- Lesson 2.4 first question (module `notfire`, step 1) read only "What do you do?", relying on the story two screens earlier. `L24` in `src/app3c.js` now overrides its `q` with the full situation (facilitating, power cut, emergency lights, twenty people). Its picture is now `img/notfire-lights-out.webp` via `QIMG.lightsout` in `src/app3c.js`, replacing the built-in line drawing (`QV.lightsout`). Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped. Note: the room is drawn empty, while the question says twenty people look at you.
- Lesson 2.4 tornado warning question (module `notfire`, `img:'storm'`) → `img/notfire-storm-window.webp` via `QIMG.storm` in `src/app3c.js`, replacing the previous picture for that key. Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped. Notes: the sky is a clear pale blue, not stormy; the thin branching line across the glass reads as either a crack or a bare branch.
- Lesson 2.4 shelter-in-place question (module `notfire`, `img:'shelter'`) → `img/notfire-shelter-in-place.webp` via `QIMG.shelter` in `src/app3c.js`, replacing the previous picture for that key. Laura's artwork, two-panel 2.5:1 source padded top and bottom to 2:1, not cropped. Notes: the left panel shows the correct answer (staying inside with door and window closed); the right panel puts the release in an indoor hallway, while the lesson teaches that the danger is outside.
- Lesson 2.4 kitchenette leak question (module `notfire`, `img:'flood'`) → `img/notfire-kitchenette-leak.webp` via `QIMG.flood` in `src/app3c.js`, replacing the previous picture for that key. Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped. Note: no electrical equipment is drawn near the water, while the correct answer includes powering down nearby equipment.
- Lesson 2.4 icy roads question (module `notfire`, `img:'icy'`) → `img/notfire-icy-roads.webp` via `QIMG.icy` in `src/app3c.js`, replacing the previous picture for that key. Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped. Note: the view is a low-rise campus with lawns, not downtown Jasper Avenue.
- `notfire-07` (water dripping from the ceiling onto a power bar in a meeting room) → `img/notfire-07-ceiling-drip.webp` (Laura's artwork, 2.5:1 source padded top and bottom to 2:1, not cropped).
- `notfire-04` (A severe storm is approaching downtown. Which of these are part of ESQ…) → `img/notfire-04-storm-approaching.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Note: the skyline is not Edmonton's, and the foreground is a low-rise campus with a pond rather than Jasper Avenue.
- `notfire-01` (At 10:00 AM the power fails across your floor and the emergency lights…) → `img/notfire-01-power-fails.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). The question time was changed from 10:00 AM to 8:00 AM at Laura's request, which suits the dark sky (a winter morning). Note: the wall clock in the picture still shows ten o'clock.
- `notfire-03` (From your window, you see what looks like a funnel cloud forming south…) → `img/notfire-03-funnel-cloud.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Note: same scene as notfire-04, including the non-Edmonton skyline.
- `notfire-05` (High winds are battering the building and the window beside you looks…) → `img/notfire-05-cracked-window.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped).
- `notfire-06` (Freezing rain has made the roads dangerous by the end of the workday.…) → `img/notfire-06-freezing-rain.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Note: same low-rise campus view as the icy roads picture on step 9, not downtown Jasper Avenue.
- `notfire-08` (The U of A tells everyone at ESQ to shelter in place because of a haza…) → `img/notfire-08-shelter-in-place.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Note: the right panel puts the release in an indoor hallway, while the lesson teaches that the danger is outside; the left panel shows a closed door and window, which matches one correct option.
- `medical-01` (At ESQ, a colleague collapses in the staff lunchroom and isn't respond…) → `img/medical-01-lunchroom-collapse.webp` (Laura's artwork, already 2:1, resized only). Note: a coworker is already shown on the phone, so the call is under way, while the question asks who to call first; the window shows a campus building and trees rather than downtown.
- `medical-03` (At ESQ, you've called 911 for a colleague who fainted. Now you call ES…) → `img/medical-03-security-call.webp` (Laura's artwork, already 2:1, resized only). The picture contains readable text ("ESQ Security" on the phone screen), repeated in the alt text.
- `medical-07` (At ESQ, a jug of cleaning concentrate splits open in the mail room, an…) → `img/medical-07-mailroom-spill.webp` (Laura's artwork, already 2:1, resized only).
- `medical-09` (At ESQ, you've called 911 for a colleague who collapsed. The dispatche…) → `img/medical-09-on-911-call.webp` (Laura's artwork, already 2:1, resized only). The picture contains readable text (911, a call timer, "ESQ Security"), repeated in the alt text.
- `medical-f01` (In the kitchenette at ESQ, a colleague collapses and isn't responding.…) → `img/medical-f01-kitchenette-collapse.webp` (Laura's artwork, already 2:1, resized only).
- Lesson 3.2 question "The visitor starts shouting and moves toward you." (module `coffee`, `img:'shout'`) → `img/coffee-visitor-shouting.webp` via `QIMG.shout` in `src/app3c.js`, replacing the built-in line drawing (`QV.shout`). Laura's artwork, already 2:1, resized only. Note: the staff member is drawn calm and still seated, looking at the visitor.
- Lesson 3.2 compare card "Two reasons to get out": removed the image from the "Fire alarm" side (`img:'alarm'` in `L32`, `src/app3c.js`) at Laura's request. Neither side has an image now.
- Lesson 3.2 order question "If you hear what may be gunfire, what's the order of response?" (module `coffee`, `img:'loud'`) → `img/coffee-startled-by-noise.webp` via `QIMG.loud` in `src/app3c.js`, replacing the built-in line drawing (`QV.loud`). Laura's artwork, already 2:1, resized only.
- Lesson 3.2 story "A visit goes badly" → `img/coffee-agitated-visitor.webp` (`STORYIMG.coffee` in `src/app3c.js`). `QIMG.visitor` points at the same entry, so the question that follows ("What's your best move?") shows the new picture too. Laura's artwork, already 2:1, resized only. The old `img/visitor-story.webp` is still in `img/` but unused.
- Lesson 3.2 order question "Build your call to Security. Two tiles don't belong." → `img/coffee-build-call.webp` (`QIMG.buildcall` in `src/app3c.js`), replacing `img/coffee-build.webp`, which is still in `img/` but unused. Laura's artwork, already 2:1, resized only. Note: the figure and phone sit on a plain background with no room, unlike the other Lesson 3.2 scenes.
- Lesson 3.2 choice question "What does Security do when they hear the phrase?" → `img/coffee-security-hears.webp` (`QIMG.sechears` in `src/app3c.js`), replacing `img/security-hears.webp`, which is still in `img/` but unused. Laura's artwork, already 2:1, resized only. Note: it shows the caller, not Security, and no visitor is in the room; the caller is a different person from the colleague in the Lesson 3.2 story picture.
- Lesson 3.2: removed step 7, the choice question "The visitor starts shouting and moves toward you." (`MI('coffee',4)` dropped from `L32` in `src/app3c.js`), at Laura's request. The question still exists in the `coffee` module in `src/content-base.html` and its image `img/coffee-visitor-shouting.webp` (`QIMG.shout`) is kept. The same point (don't confront; get away, warn others, lock the door, call 911 and Security) is still taught in step 2 ("Ana asks for a coffee", last panel) and tested by the bank extras.
- `security-07` (You suspect gunfire nearby and can't get out safely. You're in an offi…) → `img/security-07-lock-office.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Laura's artwork is a 2.5:1 grey line drawing inside a white rounded frame (it looks like a screenshot of one of the app's built-in drawings); padded top and bottom, not cropped. Style differs from the colour illustrations in the rest of Lesson 3.2.
- `security-01` (What's the number for the ESQ Security desk, staffed 24/7?…) → `img/security-01-phone.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. A single phone icon with no scene; it does not show a number, so it gives nothing away.
- `security-02` (A visitor in your suite is getting agitated and watching you closely.…) → `img/security-02-agitated-visitor.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. A single figure on a plain background with no room; the same visitor as in the Lesson 3.2 build-your-call picture. Gives nothing away.
- `security-03` (You've called Security and said, "Can you bring me a coffee?" You can'…) → `img/security-03-coffee-mug.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. A single coffee mug with no scene; it illustrates the safety phrase and gives nothing away about the answer (the suite number).
- `security-04` (In a shared hallway at ESQ, a man is shouting threats at your coworker…) → `img/security-04-hallway-threat.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Gives nothing away. The framed picture on the wall shows a domed, columned campus building that is not ESQ or a U of A building; the wall banner is a generic book-and-laurel crest.
- `security-05` (At ESQ, you've escaped into a meeting room from a person who threatene…) → `img/security-05-meeting-room.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Gives nothing away (the door is closed but nothing shows it locked or blocked). Same generic domed campus building in the wall frame and book-and-laurel banner as the security-04 hallway picture.
- `security-06` (You hear what sounds like gunfire on your floor. The nearest stairwell…) → `img/security-06-desk-stairwell.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Shows both things the question weighs (belongings on the desk, clear stairwell through the open door) without choosing between them. The stairwell opens directly off the office, which is not how ESQ suites are laid out. Same generic domed campus building in the wall frame and book-and-laurel banner as the security-04 and security-05 pictures.
- Lesson 3.3 multi-select question "Which of these are on ESQ's bomb threat checklist?" → `img/threats-checklist.webp` (new key `QIMG.bombcheck`, set on `MI('threats',1)` in `L33`, `src/app3c.js`), replacing the built-in `bomb` line drawing on this question only. The next question ("Put your response in order.") still uses the built-in `bomb` drawing. Laura's artwork, already 2:1, resized only. Blank checklist icon, gives nothing away.
- Lesson 3.3 order question reworded for context, at Laura's request: "Put your response in order." → "A caller on your desk phone says there's a bomb in the building. Put your response in order, starting while they're still on the line." (override on `MI('threats',2)` in `L33`, `src/app3c.js`; the original wording remains in the `threats` module in `src/content-base.html`). Items, order and feedback unchanged.
- Lesson 3.3 order question (bomb threat call, "Put your response in order") → `img/threats-order-steps.webp` (new key `QIMG.bomborder`, set on `MI('threats',2)` in `L33`, `src/app3c.js`), replacing the built-in `bomb` line drawing. Laura's artwork, already 2:1, resized only. Note: it shows three numbered pages but the question has six items to order; generic 'steps' icon with no link to the phone call.
- Lesson 3.3 choice question "An unattended box in the hallway looks out of place." → `img/threats-box-hallway.webp` (new key `QIMG.boxsusp`, set on `MI('threats',3)` in `L33`, `src/app3c.js`), replacing the `package` picture on this question only; the "A caller or a package?" compare card still uses `package`. Laura's artwork, already 2:1, resized only. Note: the box is a clean, neatly taped parcel with nothing that makes it look 'out of place' (no label, stains, wires); gives nothing away.
- `threats-07` (Over the past week, someone has called your desk phone three times mak…) → `img/threats-07-desk-phone-ringing.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Single ringing desk phone; gives nothing away.
- `threats-01` (A caller tells you there's a bomb in the building. Which of these shou…) → `img/threats-01-bomb-call.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Icon of a phone receiver with a cartoon bomb in a speech bubble; gives nothing away about what to do during the call.
- `threats-02` (The bomb threat caller hangs up. What do you do with your phone?…) → `img/threats-02-bomb-call.webp` (Laura's artwork, already 2:1, resized only). Same artwork as threats-01 (Laura sent the same picture for both), already 2:1, resized only. The receiver is shown off the hook, which mildly matches the right answer (don't hang up), but it reads as the call itself rather than as a hint.
- `threats-03` (You've reported a bomb threat to 911 and Security. Coworkers ask what'…) → `img/threats-03-coworkers-ask.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Laura's artwork is a 2.5:1 strip; padded top and bottom, not cropped. The colleague being asked is drawn calm and smiling, which leans toward the right answer (stay calm, don't spread alarm) but does not state it. The figures are cut off at the knees by the strip format.
- `threats-04` (After a bomb threat call, besides 911 and ESQ Security, who should you…) → `img/threats-04-two-calls.webp` (Laura's artwork, 2.50:1 source padded top and bottom to 2:1, not cropped). Laura's artwork is a 2.5:1 strip; padded top and bottom, not cropped. It contains lettering ("911" and "ESQ Security"), repeated in the alt text; it shows the two calls the question already names, so it gives nothing away about the third person to tell.
- `threats-05` (You spot an unattended package that seems suspicious. What three thing…) → `img/threats-05-package-door.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Clean taped parcel with nothing that makes it look suspicious; gives nothing away. Similar to the box picture on the Lesson 3.3 step 6 question (threats-box-hallway) but a simpler scene.
- `threats-06` (You've told Security about a suspicious box in the hallway. What's you…) → `img/threats-06-desk-call.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Shows the colleague on the phone with the box visible down the hallway; the question's answer is a second call (police non-emergency), so a person on the phone leans toward it. The box in the hallway is very small at phone size.
- `threats-08` (After a bomb threat, police and Security decide people on your floor n…) → `img/threats-08-moving-floor.webp` (Laura's artwork, already 2:1, resized only). Laura's artwork, already 2:1, resized only. Three colleagues walking calmly with their things; no building staff or Security officer is shown directing them, although the answer is about who directs the move. Gives nothing away.
