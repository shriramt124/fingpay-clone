# Manual test guide: Admin and Blog

## Setup (once)

```bash
npm run qa:setup          # creates the QA admin + one sample blog post (safe to re-run)
npm run dev               # http://localhost:3000
```

QA login is in `docs/qa/credentials.local.txt` (git-ignored). Email: `qa@fingpay.test`.
Need a new password? `npm run qa:setup -- --reset`.

When you finish, remove everything the QA setup created:

```bash
npm run qa:cleanup
```

> The database is shared with the live site. Anything you change in the admin
> (hide a testimonial, publish a post) is visible on https://fingpay.vercel.app only after a
> deploy, but local edits **do** write to the real database. Undo or delete your changes
> when you are done.

## 1. Login and security

| # | Do this | Expected |
|---|---------|----------|
| 1.1 | Open `/admin` while signed out | Redirects to `/admin/login` |
| 1.2 | Sign in with a wrong password | Generic "Email or password is incorrect" and your email stays filled |
| 1.3 | Sign in 5 times with a wrong password | Account is locked for 15 minutes (even the right password is refused). Run `npm run qa:setup -- --reset` to unlock |
| 1.4 | Sign in correctly | Dashboard with counts per content type |
| 1.5 | Click **Sign out**, then press the browser Back button | You land on the login page, not the dashboard |
| 1.6 | Keyboard only: Tab through the login form and press Enter | Focus ring is always visible; the form submits |

## 2. Blog (the main feature)

1. **Blog posts** in the sidebar: the QA sample post is listed as Published.
2. **Write a post**: title, summary, cover image (PNG/JPEG/WebP/GIF up to 4 MB), body.
3. In the body try the toolbar: Bold, Italic, Heading, Subheading, lists, Quote, Link, Image (asks for alt text), Undo/Redo.
4. **Save draft**: not visible at `/blog`. **Publish**: appears at `/blog` and `/blog/<slug>` straight away.
5. **Edit** a published post, change the title, publish again: the public page updates.
6. **Delete** (two clicks: Delete, then Yes, delete): the post disappears and its page returns 404.
7. Safety check: in the Link box enter `javascript:alert(1)`; it must be refused or removed. Public pages must never run scripts.
8. Try to publish with an empty body: you get an error and nothing is published.

## 3. Website content (what the user asked for)

For each of Testimonials, Featured testimonial, Media posts, Leadership team, Client logos, Banking partners, Impact numbers, Open jobs:

- **Add** an item (required fields show an error summary if empty).
- **Edit** it. **Hide / Show** it. **Move up / down**. **Delete** it.
- Upload an image where there is an image field.
- Open the website home page in another tab and check that the change appears
  (Testimonials: section "What our Partners say"; Open jobs: bottom tab "Join Us").

Quick check that matters most: **Hide** a testimonial, reload `/`, it is gone. **Show**, it returns.

## 4. Admins page

- Add `second@fingpay.test` with a password shorter than 12 characters: error.
- Add it with a long password: it appears in the list.
- Remove it (two clicks). Your own row has no Remove button.
- Change your password (wrong current password gives an error). If you change the QA password, `qa:setup -- --reset` sets a new one.

## 5. Accessibility spot checks

- Use only the keyboard on `/admin/blog/new` (Tab, Shift+Tab, Enter, Space). Every control reachable and labelled.
- Zoom the browser to 200%: nothing overlaps or is cut off.
- Narrow the window to phone width: the admin menu and forms still work.
- Optional: turn on VoiceOver (Cmd+F5); errors and "Saved" messages should be announced.

## Cleanup

```bash
npm run qa:cleanup
```

It removes QA posts (slug starts with `qa-`) and QA admins (`@fingpay.test`). Uploaded
test images stay in Vercel Blob storage; delete them from the Vercel dashboard (Storage, fingpay-media).
