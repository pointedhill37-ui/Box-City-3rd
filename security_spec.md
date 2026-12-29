# Security Specification — Box City Player Progress (Private Owner-Only Build)

## 1. Data Invariants
- This build is locked to the verified owner accounts only (`request.auth != null && request.auth.token.email_verified == true && request.auth.token.email in ['wolfcamp37@gmail.com', 'pointedhill37@gmail.com']`).
- Every save document lives at `/players/{playerId}` where `playerId` strictly equals `request.auth.uid` and matches `^[a-zA-Z0-9_\-]+$` (`<= 128` chars).
- No PII (email, phone, address) is stored inside `/players/{playerId}`.
- All read (`get`) and write (`create`, `update`) operations require an authenticated, email-verified owner account (`isOwnerAccount()`).
- `unlockedChampions` is strictly bounded (`size() <= 9`) and may only contain the 9 canonical Champion palette IDs (`champ_joe`, `champ_stone`, `champ_hitman`, `champ_pacman`, `champ_sugar`, `champ_gypsy`, `street_red`, `champ_greatest`, `champ_champ`).
- `highScore` and `vsWins` are non-negative integers within bounds and may never decrease on update (`incoming().highScore >= existing().highScore`, `incoming().vsWins >= existing().vsWins`).
- Previously unlocked Champions are monotonic/permanent on update (`incoming().unlockedChampions.hasAll(existing().unlockedChampions)`).
- `ownerId` and `createdAt` are immutable; `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read or write to `/players/user123`.
2. Verified non-owner Google user (`other@gmail.com`, `email_verified == true`) reading or writing `/players/otherUid`.
3. Spoofed owner email with `email_verified == false` (`pointedhill37@gmail.com` or `wolfcamp37@gmail.com`, `email_verified == false`) reading or writing `/players/user123`.
4. Cross-user read (`get` `/players/otherUser` even as owner).
5. Collection listing (`list` `/players` even as owner).
6. Identity spoofing on create (`playerId == ownerUid`, `ownerId: "otherUser"`).
7. Shadow/ghost field injection (`isAdmin: true` or `godMode: true` added to payload).
8. Oversized document ID (`playerId` > 128 chars or containing invalid symbols).
9. Arbitrary/injected fighter ID inside `unlockedChampions` (e.g. `["hero", "invalid_boss"]`).
10. Unbounded array overflow (`unlockedChampions` with 10+ items).
11. Client-forged timestamp (`createdAt` or `updatedAt` not equal to `request.time`) or mutating immutable `ownerId` / `createdAt` during update.
12. Progress regression attack (wiping `unlockedChampions` or lowering `highScore` / `vsWins` on update) or `delete` on `/players/{playerId}`.
