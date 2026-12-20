# reply-go-legal

Static legal pages for the **Reply go** Meta app (Messenger Platform):

| Page | File | Use in Meta App Dashboard |
|------|------|---------------------------|
| Home | `index.html` | App website (optional) |
| Privacy Policy | `privacy-policy.html` | *Settings → Basic → Privacy Policy URL* |
| Data Deletion | `data-deletion.html` | *Settings → Basic → User Data Deletion (instructions URL)* |
| Terms of Service | `terms.html` | *Settings → Basic → Terms of Service URL* |

The pages are plain HTML/CSS (no build step, no tracking, no cookies).

## Before publishing
Three details only the owner can supply are shown as highlighted `{{PLACEHOLDERS}}`. Fill them with:

```bash
node scripts/fill-placeholders.js CONTACT_EMAIL=you@example.com OPERATOR_NAME="Your name or company" GOVERNING_LAW="Your country"
node scripts/check.js --strict   # fails while anything is unfilled or a link is broken
```

See `REVIEW.md` for the full review checklist.

## Publishing with GitHub Pages
Settings → Pages → *Deploy from a branch* → `main` / `/ (root)`. GitHub Pages serves HTTPS automatically.
