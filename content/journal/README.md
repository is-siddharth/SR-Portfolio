# How to Add a New Journal Entry

Every `.md` file you place in this folder automatically appears in the **Reader's Edition → Journal** chapter on the website!

## Template

Create a file like `my-new-idea.md`:

```markdown
---
title: "Your Entry Title"
date: "2026-12-28"
category: "Idea & Hypothesis"
excerpt: "One crisp sentence shown on the journal card."
image: "/images/your-visual.jpg"
imageCaption: "Optional caption under the visual"
---

Write your story, note, or hypothesis here.

> Pull quotes use a leading angle bracket.

- Bullet lists work automatically
- Supports **bold**, *italic*, inline `code`, and [links](https://example.com)
- Drop images into `public/images/` and reference them with `image: "/images/file.jpg"` or `![Caption](/images/file.jpg)`
```

### Supported Categories
- `Book Update`
- `Idea & Hypothesis`
- `Philosophy`
- `Story`
- `Visual Note`
