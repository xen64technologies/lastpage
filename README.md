# LastPage — ebook store

Plain HTML/CSS/JS. No framework and no build step: what is in this folder is the website.

## Add a new book (2 minutes)

1. **Images**: create a folder `assets/books/<book-id>/` and put in:
   - `cover.jpg`: 1000 × 1400 px (5:7 ratio), under ~300 KB
   - `sample-1.jpg`, `sample-2.jpg`, … (optional "Look inside" pages)
2. **Details**: open `products.js`, copy the **TEMPLATE** at the bottom, paste it where it says
   `/* ---- paste new books here ---- */`, and fill it in.
3. **Payment**: in Razorpay Dashboard → *Payment Button*, create a button for the book's price and
   paste its ID into that book's `razorpayButtonId: "pl_..."`.
4. **Publish**: in VS Code → *Source Control* → write a message → *Commit* → *Sync / Push*.
   Netlify puts it live in about a minute.

The book then appears automatically on **Books**, **Pricing**, the **Home** page (if `featured: true`)
and its own page: `product.html?id=<book-id>`.

| Want to… | Do this in `products.js` |
|---|---|
| Announce a book before it's ready | `status: "coming-soon",` |
| Hide a book without deleting it | `hidden: true,` |
| Feature a book on the Home page | `featured: true,` (up to 3 are shown) |
| No cover image yet | `cover: "",` (a clean cover is drawn automatically using `coverColor` / `coverAccent`) |
| Change a price | edit `price:`, **and** update the amount in that book's Razorpay button |

Tip: open the browser console (F12). If `products.js` has a missing id/title or a duplicate id,
a `[LastPage]` warning tells you which book.

## Store details (email, phone, Instagram, address)

These are in the `CONFIG` block near the bottom of every `.html` page. Keep them identical across all pages.
In VS Code, use **Find & Replace in files** (Ctrl+Shift+H).

## Files

| File | What it is |
|---|---|
| `products.js` | **Your catalogue.** The only file you edit to add or change books |
| `index.html` | Home (with the one-time splash intro) |
| `books.html` | All books, with topic filters |
| `product.html` | One page that shows any book (`?id=<book-id>`) |
| `pricing.html`, `about.html`, `contact.html` | Store pages |
| `terms.html`, `privacy.html`, `refund.html`, `shipping.html` | Policies (needed for Razorpay) |
| `handbook.html` | Old link that forwards to the Embedded Controllers Handbook page |
| `assets/js/store.js` | Store engine that draws books from `products.js` (no need to edit) |
| `assets/books/` | One folder of images per book |

## One-time setup: GitHub → Netlify auto-deploy

1. Create an empty repository on github.com (e.g. `lastpage-store`).
2. In VS Code: *Source Control* → **Publish to GitHub** (or `git init`, commit, add the remote, push).
3. On app.netlify.com: **Add new site → Import an existing project → GitHub** → choose the repo.
   Leave *Build command* empty and set *Publish directory* to `.` (`netlify.toml` already sets this).
4. From now on, every push to GitHub goes live automatically.
