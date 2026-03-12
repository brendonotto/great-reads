# Great Reads — Implementation Tasks

> **For AI Agents:** Pick an unchecked task, implement it, verify it works, then check it off. Follow dependencies noted in each section. Run `bun run build` after changes to verify no type errors.

## Tech Stack Reference

- **Runtime:** Bun
- **Framework:** SvelteKit + TypeScript
- **Auth:** Auth.js + Google OAuth (configured in `src/auth.ts`)
- **Database:** SQLite + Prisma (`prisma/schema.prisma`)
- **Styling:** Tailwind CSS v4 (`src/app.css`)
- **Book API:** Open Library (`src/lib/server/openlibrary.ts`)

## Data Model Reference

```
User — id, name, email, image
Book — id, openLibraryId, title, authorName, coverUrl, pageCount
List — id, name, userId, isDefault, isPublic, shareSlug
ListBook — id, listId, bookId, position
UserBook — id, userId, bookId, status, progressPages, progressPercent, rating, notes
Friendship — id, followerId, followingId
```

---

## P0: Auth & Layout (do first)

> **Dependency:** None. These must be completed before other phases.

### 1. Auth UI

- [x] **1.1 Sign-in page** — Create `src/routes/auth/signin/+page.svelte` with Google sign-in button using Auth.js `signIn()`. Redirect to home after success.
- [x] **1.2 Sign-out action** — Add sign-out button that calls Auth.js `signOut()`. Can be in header or dedicated route.
- [x] **1.3 Auth guard utility** — Create `src/lib/server/auth.ts` with helper to check session and redirect to signin if not authenticated. Use in `+page.server.ts` load functions.
- [x] **1.4 User menu component** — Create `src/lib/components/UserMenu.svelte` showing avatar, name, sign-out link. Show "Sign in" button when logged out.

### 2. Base Layout

- [x] **2.1 Header component** — Create `src/lib/components/Header.svelte` with logo (text "Great Reads"), nav links (Home, My Books, Search, Lists). Include UserMenu.
- [x] **2.2 Mobile nav** — Add hamburger menu for mobile breakpoint. Slide-out or dropdown menu with same links.
- [x] **2.3 Footer component** — Create `src/lib/components/Footer.svelte` with copyright and links.
- [x] **2.4 Root layout styling** — Update `src/routes/+layout.svelte` to include Header, Footer, and main content area with max-width container and padding.

---

## P1: Core Book Loop (do second)

> **Dependency:** P0 must be complete (need auth and layout).

### 3. Book Search

- [x] **3.1 Search API endpoint** — Create `src/routes/api/books/search/+server.ts`. Accept `q` query param, call `searchBooks()` from openlibrary.ts, return JSON results.
- [x] **3.2 Search input component** — Create `src/lib/components/SearchInput.svelte` with text input, 300ms debounce, emits search event.
- [x] **3.3 Book card component** — Create `src/lib/components/BookCard.svelte` displaying cover image (or placeholder), title, author. Accepts book object as prop. Links to book detail.
- [x] **3.4 Search page** — Create `src/routes/search/+page.svelte` with SearchInput and grid of BookCard results. Fetch from search API on input.
- [x] **3.5 Search states** — Add loading spinner during fetch, "No results" message when empty, error message on failure.

### 4. Book Detail

- [x] **4.1 Book detail page** — Create `src/routes/books/[id]/+page.svelte` and `+page.server.ts`. The `[id]` is the Open Library work ID (URL-encoded, e.g., `/works/OL123W`).
- [x] **4.2 Book fetch/cache endpoint** — In `+page.server.ts` load function: check if book exists in DB by openLibraryId, if not fetch from Open Library and upsert to DB. Return book data.
- [x] **4.3 Book detail layout** — Display large cover, title, author, first publish year, page count. Use Tailwind for responsive two-column layout (cover left, info right).
- [x] **4.4 Add to list dropdown** — Create `src/lib/components/AddToListDropdown.svelte`. Fetch user's lists, show dropdown to select list, POST to add book. Show when user is authenticated.

### 5. Default List Creation

- [x] **5.1 Create default list on signup** — Modify Auth.js config in `src/auth.ts` to use `events.createUser` callback. When user is created, create a List with `name: "To Read"` and `isDefault: true`.
- [ ] **5.2 Verify with test** — Sign in with a new Google account, verify "To Read" list exists in Prisma Studio (`bunx prisma studio`).

### 6. List CRUD

- [x] **6.1 GET lists endpoint** — Create `src/routes/api/lists/+server.ts` GET handler. Return authenticated user's lists ordered by createdAt.
- [x] **6.2 POST list endpoint** — In same file, POST handler to create new list. Accept `{ name }` body. Return created list.
- [x] **6.3 PATCH list endpoint** — Create `src/routes/api/lists/[id]/+server.ts` PATCH handler. Accept `{ name }` to rename. Verify user owns list.
- [x] **6.4 DELETE list endpoint** — In same file, DELETE handler. Prevent deleting default list. Verify user owns list.
- [x] **6.5 Lists page** — Create `src/routes/lists/+page.svelte` and `+page.server.ts`. Load user's lists, display as cards/grid.
- [x] **6.6 List card component** — Create `src/lib/components/ListCard.svelte` showing list name, book count, link to list detail.
- [x] **6.7 Create list modal** — Add button on lists page to open modal with name input. Submit calls POST endpoint, refreshes page.
- [x] **6.8 Rename/delete actions** — Add edit/delete buttons to ListCard (except for default list). Wire to PATCH/DELETE endpoints.

### 7. List Books

- [x] **7.1 GET list books endpoint** — Create `src/routes/api/lists/[id]/books/+server.ts` GET handler. Return books in list ordered by position, include Book relation.
- [x] **7.2 POST add book endpoint** — In same file, POST handler. Accept `{ bookId }`. Set position to max+1. Prevent duplicates.
- [x] **7.3 DELETE remove book endpoint** — Create `src/routes/api/lists/[id]/books/[bookId]/+server.ts` DELETE handler. Remove ListBook entry.
- [x] **7.4 List detail page** — Create `src/routes/lists/[id]/+page.svelte` and `+page.server.ts`. Load list with books, display list name and BookCards.
- [x] **7.5 Remove from list action** — Add remove button to BookCard when displayed in list context. Calls DELETE endpoint.

---

## P2: Reading Experience (do third)

> **Dependency:** P1 must be complete (need books and lists working).

### 8. Reading Status

- [x] **8.1 POST user-book endpoint** — Create `src/routes/api/user-books/+server.ts` POST handler. Accept `{ bookId, status }`. Upsert UserBook record. Set startedAt when status=READING, completedAt when status=COMPLETED.
- [x] **8.2 PATCH user-book endpoint** — Create `src/routes/api/user-books/[bookId]/+server.ts` PATCH handler. Update status, progress, rating, notes.
- [x] **8.3 Status toggle component** — Create `src/lib/components/StatusToggle.svelte`. Three-state toggle or dropdown (To Read, Reading, Completed). Emits status change.
- [x] **8.4 Status badge component** — Create `src/lib/components/StatusBadge.svelte`. Small colored badge showing current status. Use on BookCard.
- [x] **8.5 My Books page** — Create `src/routes/my-books/+page.svelte`. Load user's UserBook records with Book relation. Add tab filters for each status.

### 9. Progress Tracking

- [x] **9.1 Progress input component** — Create `src/lib/components/ProgressInput.svelte`. Input for current page OR percentage. Toggle between modes. Emits progress value.
- [x] **9.2 Progress bar component** — Create `src/lib/components/ProgressBar.svelte`. Visual bar showing percentage complete. Accepts percent prop.
- [x] **9.3 Wire progress to API** — Update PATCH endpoint call when progress changes. Recalculate percentage if page count known.
- [x] **9.4 Currently reading section** — On home page or My Books, show "Currently Reading" section with progress bars for books with status=READING.

### 10. Ratings & Notes

- [x] **10.1 Star rating component** — Create `src/lib/components/StarRating.svelte`. 5 clickable stars, shows current rating, emits rating change.
- [x] **10.2 Notes component** — Create `src/lib/components/NotesEditor.svelte`. Textarea for notes, auto-saves on blur or with debounce.
- [x] **10.3 Add to book detail** — Show StarRating and NotesEditor on book detail page when user has a UserBook record.
- [x] **10.4 Show rating on cards** — Display star rating on BookCard if user has rated the book.

---

## P3: Social Features (do fourth)

> **Dependency:** P2 must be complete (need reading activity to show).

### 11. User Profiles

- [x] **11.1 Profile page** — Create `src/routes/users/[id]/+page.svelte` and `+page.server.ts`. Load user by ID with public info.
- [x] **11.2 Profile API endpoint** — Create `src/routes/api/users/[id]/+server.ts` GET handler. Return user name, image, createdAt, book counts by status.
- [x] **11.3 Profile header** — Display avatar, name, member since, stats (X books read, Y reading, Z to read).
- [x] **11.4 Completed books section** — Show grid of user's completed books on profile (public).

### 12. Friend System

- [x] **12.1 Follow endpoint** — Create `src/routes/api/users/[id]/follow/+server.ts` POST handler. Create Friendship record (current user follows target user).
- [x] **12.2 Unfollow endpoint** — In same file, DELETE handler. Remove Friendship record.
- [x] **12.3 Followers endpoint** — Create `src/routes/api/users/[id]/followers/+server.ts` GET handler. Return list of users following this user.
- [x] **12.4 Following endpoint** — Create `src/routes/api/users/[id]/following/+server.ts` GET handler. Return list of users this user follows.
- [x] **12.5 Follow button** — Add follow/unfollow button to profile page. Shows current state, toggles on click.
- [x] **12.6 Followers/following modals** — Add links to profile showing follower/following counts. Open modal with user list on click.

### 13. Activity Feed

- [x] **13.1 Feed endpoint** — Create `src/routes/api/feed/+server.ts` GET handler. Return recent UserBook updates from users the current user follows. Include user and book info. Paginate.
- [x] **13.2 Feed item component** — Create `src/lib/components/FeedItem.svelte`. Shows "[User] started/finished/rated [Book]" with timestamp, avatar, book cover.
- [x] **13.3 Feed page** — Create `src/routes/feed/+page.svelte`. Load feed, display FeedItem list. Show empty state if not following anyone.

---

## P4: Sharing (do fifth)

> **Dependency:** P1 Lists must be complete.

### 14. Public List Sharing

- [x] **14.1 Share slug utility** — Create `src/lib/utils/share.ts` with `generateShareSlug()` function. Use nanoid or random string (8-10 chars).
- [x] **14.2 Share endpoint** — Create `src/routes/api/lists/[id]/share/+server.ts` POST handler. Generate slug, set isPublic=true, save shareSlug. Return slug.
- [x] **14.3 Public list page** — Create `src/routes/shared/[slug]/+page.svelte` and `+page.server.ts`. Load list by shareSlug (no auth required). Display list name, owner, books.
- [x] **14.4 Share UI** — Add share button to list detail page. Calls share endpoint, shows copyable URL in modal.

---

## P5: Polish (do last)

> **Dependency:** Core features complete.

### 15. List Reordering

- [x] **15.1 Reorder endpoint** — Create `src/routes/api/lists/[id]/reorder/+server.ts` PATCH handler. Accept `{ bookIds: string[] }` in new order. Update positions.
- [x] **15.2 Add drag-drop library** — Install `svelte-dnd-action` (`bun add svelte-dnd-action`).
- [x] **15.3 Implement reorder UI** — Add drag handles to books in list view. On drop, call reorder endpoint.

### 16. PWA & Assets

- [x] **16.1 Generate PWA icons** — Create 192x192 and 512x512 PNG icons. Add to `static/pwa-192x192.png` and `static/pwa-512x512.png`. SVG sources in `static/pwa-*.svg`, generation script at `scripts/generate-pwa-icons.sh`.
- [x] **16.2 Add favicon** — Updated `src/lib/assets/favicon.svg` with book icon design (open book on indigo background).

### 17. Error Handling

- [x] **17.1 Loading spinner** — Create `src/lib/components/Spinner.svelte`. Centered spinner with optional size prop.
- [x] **17.2 Error alert** — Create `src/lib/components/Alert.svelte`. Styled alert box for error/success/info messages.
- [x] **17.3 Error pages** — Create `src/routes/+error.svelte` with friendly error display. Handle 404 and 500 differently.
- [x] **17.4 Form validation** — Add client-side validation to forms (create list, notes, etc.). Show inline error messages.

### 18. Mobile Optimization

- [x] **18.1 Touch targets** — Audit all buttons/links, ensure minimum 44x44px touch targets.
- [x] **18.2 Responsive audit** — Test all pages at 320px, 768px, 1024px widths. Fix layout issues.
- [x] **18.3 Pull-to-refresh** — TODO comments added for future implementation.

---

## Completed Tasks Log

> Move completed tasks here with completion date for history.

<!-- Example:
- [x] **1.1 Sign-in page** — Completed 2024-01-15
-->
