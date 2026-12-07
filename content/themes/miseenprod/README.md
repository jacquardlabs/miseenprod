# miseenprod theme: Rapid Log

A dot-grid notebook. One ruled margin runs down every page: entry numbers, dates, bullets, and marks sit left of it, text sits right.

## Authoring conventions

| To get | Do this in Ghost |
|---|---|
| Signal (red star, listed at `/signals/`) | Mark the post **Featured** |
| Thread (blue arrow, "RAG thread, part 2 of 4", listed at `/threads/`) | Add the internal tag `#thread`. The post's **first** public tag names the thread; its tag page lists the thread oldest first |
| Quick log under "In the margins" on the home page | Add the internal tag `#margin` |
| "Amended" beside the entry in lists | Add the internal tag `#amended` |
| Correction in red pen, dated in the gutter | In a **Markdown** or **HTML** card: `<del>old</del> <ins datetime="2026-12-02">new</ins>` |
| Margin notes (wide screens; footnotes elsewhere) | Footnotes in a **Markdown** card: `text[^1]` and `[^1]: The note.` |
| Mise en place block | In an **HTML** card: `<dl class="mise"><dt>Corpus</dt><dd>2.68 million passages</dd></dl>` |
| Language in the gutter of a code block | Set the language on the code card, or after the opening fence in Markdown |
| "fig. N" in the gutter | Use an image card; figures number themselves |
| Contents in the left margin (wide screens) | Use 3 or more `h2` headings |

Entry numbers count posts by publication date: the first post is 001. Backdating a post renumbers every later entry.

## Routes

`/signals/` and `/threads/` come from `content/settings/routes.yaml`. Ghost keeps its active routes in its content volume; if either URL returns 404 after a deploy, upload that file in Settings → Labs → Routes.

## Fonts

Body text is [iA Writer Quattro](https://github.com/iaolo/iA-Fonts) by iA, unmodified, under the SIL Open Font License (`assets/fonts/iAWriterQuattro-LICENSE.md`). Headings, code, and the gutter are JetBrains Mono (`assets/fonts/OFL.txt`).
