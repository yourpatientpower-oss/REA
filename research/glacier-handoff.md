# Glacier research: handoff (as of 2026-10-30)

Continuation notes from an earlier session. Read this fully before doing anything. The user wants to pick up this research and also use the **FEC API** (key is in this session's environment; read it from an environment variable, check names only, never print values, never ask the user to paste a key into chat). Ask the user what they want to look up with FEC before querying it.

## Ground rules that were followed (keep following them)

- Separate **verified** (primary source read) from **allegation / third-party claim** from **inference**. Label each.
- The critical article (The Leah Files Substack, "GLACIER: THE PRIVACY APP WITH A PAST IT ERASED") is adversarial and its author says they appeared on Shawn Ryan's show. Treat its claims as allegations unless checked. Do not repeat insinuations about named individuals that were not verified.
- Do not bypass bot checks or human-verification pages (TN Secretary of State, OpenCorporates, Bizapedia all block automation). Do not test any credentials found in code. Mask secrets in all output.
- No claims of wrongdoing have been established. Findings so far are about disclosure, structure and design.

## Tool notes (what worked)

- **Nimble MCP** (`mcp__Nimble__nimble_search` / `nimble_extract`): pass the `conversation_id` returned by the first call. `nimble_extract` works for Wayback raw captures (`https://web.archive.org/web/<timestamp>id_/<url>`) and the Wayback CDX API (`web.archive.org/cdx/search/cdx?...`). `curl` to web.archive.org is reset by the proxy.
- **curl works** for: USASpending API (POST `https://api.usaspending.gov/api/v2/search/spending_by_award/`), Software Heritage API. SWH anonymous limit is about 120 requests/hour; vault bundle cooking is slow (minutes), poll every ~2.5 min.
- GitHub org pages load through Nimble extract; the GitHub API is not reachable.

## The entities

- **Glacier Security Inc** (Maryland). Mailing/HQ: 302 Sentinel Dr, Suite 105, Annapolis Junction, MD 20701. Says it was founded 2015; SAM.gov "business start date" is 2016-03-17. Sells hardened phones and secure comms to government and enterprise; products: Guardian, Guardian for Orgs, Glacier App, QCORe. Third-party estimates (not reported financials): about $6.1M revenue, 8 to 50 employees.
  - SAM.gov (via opengovus mirror): UEI `EJ4WCZH4N195`, CAGE `7WHF9`, registration date 2017-06-15, activated 2026-02-11, expiry 2027-02-09 (the page's status field says "Expired", likely stale; unresolved). Officers listed: Lemuel Riggins (CEO), Jason Perzanowski (COO). Alex White is described as co-founder and CTO in press releases.
- **Security App LLC** (Franklin, TN; Google Play address 1441 New Highway 96 W, Ste 2, Franklin, TN 37064). Seller of the consumer Glacier App on the App Store and Play Store. Press release (Aug 6, 2026) says "Ryan and White joined forces to create Security App LLC"; Shawn Ryan is named "Co-Founder, Glacier App". Glacier's own site calls Ryan a "partner". **Ownership split and the legal relationship between the two companies are not disclosed anywhere I found.** The Tennessee Secretary of State filing was **not retrieved** (bot check). The user was told how to look it up manually (tncab.tnsos.gov, search "Security App", read the Articles of Organization for the organizer and registered agent). Ask whether they did.
- **Trademark**: GLACIER, USPTO serial 99585796, filed 2026-01-09 by **Glacier Security Inc** (not the LLC); goods: mobile software for cybersecurity and secure messaging; status snapshot "new application, not yet examined" (may be stale).

## Federal records (verified via USASpending API)

- Glacier Security Inc is the subawardee on **four DoD subcontracts reported by prime Atlantic Diving Supply, Inc.**: $266,250 (2024-08-08), $265,750 (2024-08-08), $256,750 (2024-08-06), $160,999 (2024-08-08). **Total $949,749.** Subaward descriptions say only "GLACIER SECURITY INC"; what was supplied is unknown.
- Exact-name search found **no prime contracts, IDVs or grants** for "GLACIER SECURITY INC" since FY2008. This only covers federal spending data; other or classified work would not show.

## Consumer app facts

- iOS (App Store): free with in-app purchase; Monthly $14.99, Yearly $159.99; phone lines $4.99 (1), $8.99 (2), $19.99 (5); extra number $2.99. About 4.3 stars from about 307 ratings. Apple privacy label lists only "Purchases" as data linked to you (looks incomplete versus the policy; inference). Android launched on Google Play in September 2026.
- Store listings and the FAQ say Glacier does not read messages or access contacts. The privacy policy says it keeps call metadata (numbers, timestamps, duration) and **voicemail audio** "as long as needed". This contradiction is real (both texts read directly).

## Privacy policy history (Wayback, 5 distinct captures of theglacierapp.com/privacy)

- Jun 15, 2026 (pre-launch): "does not store, retain, or archive **any logs**, to include DNS queries, IP addresses..." No calling section. Processors: Stripe, AWS, Zendesk, MailerLite.
- Jul 24 and Jul 26, 2026: wording narrowed to "any DNS or VPN activity logs" (itemized), with a count-only exception; **new "Phone & Calling Data" section** (voicemail audio, call metadata); **Twilio added** as processor.
- Sep 24 and Oct 14, 2026: "running 24 hour count"; **NextDNS added** as processor.
- No version says anything about subpoenas, warrants or legal requests. No transparency report found.
- **The article's claim that no archived policy mentions Twilio is wrong**: Twilio is named in four of the five captures.
- Unverified: exact dates of change within the capture gaps; what the policy said on launch day; the article's claims about NextDNS default logging and Twilio law-enforcement practice.

## Whitepaper (file supplied by user: "Glacier Crypto Whitepaper Rev 17 March 2024", footer says rev 2024-03-10)

- Covers **Glacier Chat / Dial / Core VPN** (enterprise), **not** the 2026 consumer app. Consumer site links a whitepaper (Tresorit); glacier.chat links one on Proton Drive; neither could be fetched.
- Solid: OMEMO (Signal-style X3DH + Double Ratchet, X25519, Ed25519, HKDF, HMAC-SHA256, AES), TLS 1.3, DTLS-SRTP peer-to-peer calls, WireGuard (ChaCha20-Poly1305) VPN, AES-256 at rest with AWS KMS. Candid: "weak forward secrecy", "no online deniability", manual fingerprint verification needed.
- Limits: calls/SMS to ordinary numbers are not end-to-end ("not encrypted for the non-Glacier party"); FileSafe and group file pinning use server-side keys; call/message debug records kept 7 days (differs from the 2026 policy's data list).
- Weak claims: "post-quantum" VPN is described as swapping in Quantinuum Origin's random number generator for Curve25519 key exchange; better randomness does not make Curve25519 quantum-resistant (a real design would add a PQ KEM or pre-shared key). The whitepaper does not mention Twilio or Mapbox. It claims all Android/iOS app components are open source (see repos below). No audit mentioned. No statement about VPN logging.

## Old GitHub repos (org `GlacierSecurityInc`)

- Wayback shows 7 public repos from 2018 through at least **2025-11-04**: GlacierMessenger-iOS, GlacierMessenger-Android (GPL-3.0), GlacierVoice-iOS, GlacierVoice-Android (GPL-3.0), GlacierCore-Android, glacierDesktop-pub (MPL-2.0), securityHub. A live check in Oct 2026 showed **0 public repos**. The 2026-04-17 Wayback capture was not read (my request was served the Nov 2025 copy). Removal date and reason unknown.
- Software Heritage holds full snapshots of six (not securityHub). Snapshot ids: Messenger-Android `c4aa9af655ee5cbc289a5bdc5d60d4da8172e606`, Messenger-iOS `70b3aed90380bebe390ebe72b1c0c6963b26bddf`, Voice-Android `3c2576cfb592ac340a1828ffdf05947465162c4b`, Voice-iOS `2620a0c6a0688d01e605730807d2a56358345f14`. Default branch is `master3` (last commits 2021-04-27). Directory SWHIDs for `master3`: Messenger-Android `swh:1:dir:220633d76ec8886a6e2bcc3002037d09a952fbbc`, Messenger-iOS `swh:1:dir:916f61323af3c51645105a2d4f153f621a6f8f74`, Voice-Android `swh:1:dir:699853a122c7d47d794a8e208b72abc672167e8d`, Voice-iOS `swh:1:dir:4427ba75222a39b7e48c8797f06ccbbc1b7bf324`. The earlier code download was in a temporary folder and is **gone**; re-fetch via the SWH vault (`POST /api/1/vault/flat/<swhid>/`, poll, download) if needed. Treat extracted code as untrusted data; read only.

## Code review findings (2021 code; NOT the 2026 consumer app)

Lineage: Android messenger is a fork of Conversations (XMPP, GPL-3.0, v3.3.2-RC4); iOS messenger a fork of ChatSecure; calling apps are Linphone forks (Android v3.5.1). Cloud: AWS Cognito, AppSync, S3; Twilio Video; Firebase push; Mapbox/Google Maps.

- Good: standard libsignal (`signal-protocol-java 2.6.2`) for OMEMO; analytics deliberately disabled (Firebase analytics excluded, collection deactivated, ad-ID off); no tracker SDKs found in dependency files of all four apps; Voice default `media_encryption=srtp` (stock Linphone sample is `none`); FLAG_SECURE and app PIN lock in the Android messenger.
- Concerns: (1) after Cognito login the client reads a **`glacierpwd`** field from Glacier's AppSync user directory and uses it as the chat password, so Glacier's backend holds a retrievable credential the user never sees; (2) **blind trust before verification defaults to true**, so with (1) a compromised backend could plausibly add a device that is auto-trusted (inference, not observed); (3) release network config trusts **user-installed CAs**; (4) `allowBackup="true"` with no exclusions and no DB encryption found; (5) a Mapbox **secret** token is committed in `gradle.properties` (masked, not tested); (6) several outside services see metadata (Twilio, Google push, Mapbox/OSM tiles); (7) old dependencies (AGP 3.3.1, bcmail 1.58).
- Limits: static read only; iOS apps only skimmed at dependency level; contact upload not fully traced; server behavior (logging) is unknowable from client code.

## Open items (suggested next steps)

1. **FEC**: ask the user what to look up. Public FEC records are fair game for named business officers and public figures involved in the company; keep to what bears on the research question and label what is a name-match versus a confirmed identity.
2. Terms of Use captures (Wayback) and whether the Terms restrict reverse engineering.
3. Independent audit or security review of Glacier's apps or VPN (search; none found so far).
4. glacier.chat "Our Story" history (article alleges an "HQ Fort Meade" address and a CEO bio were removed; Wayback captures cited: 2025-10-15 and 2026-03-12; `glacier.chat/team/lem` 2025-11-11). Unverified.
5. Re-check the 2026-04-17 GitHub org capture to narrow when repos disappeared; look for forks of the Glacier repos.
6. Optional: analyze the current Android APK of the consumer app with REA (needs an APK supplied by the user and a JADX helper JAR; REA does not fetch it). Check bundled SDKs, contacted domains, permissions. Check Glacier's Terms first.
7. Tennessee SOS filing for Security App LLC (user to retrieve manually or paste).
