# How to update your site

Edit files on GitHub (open a file, click the pencil icon, then **Commit changes**).
The site rebuilds by itself in about 2 minutes:
https://kieunjang.github.io/prof-jang/

| What you want to change | File |
|---|---|
| Name, photo, position line, and the sidebar links (Google Scholar, ORCID, email) | `_config.yml`, `author:` section. `bio` is the line under your name; `email_text` is the address shown as plain text; put your photo in `images/` and set `avatar` |
| About text on the home page | `_pages/about.md` (the text below the `---` lines) |
| Publications | `_data/publications.yml`: sections (Monograph, Journal Articles, …) with a `year` and `text` per entry; instructions are at the top of the file. Add `selected: true` to an entry to show it under Selected Publications on the home page |
| Recent Talks | `_data/talks.yml` (`year` and `text` per talk, newest first) |
| Teaching | `_pages/teaching.md` (plain text; `
| Layout of all main pages (left column + content) | `_layouts/minimal.html` |
| Menu at the top of inner pages | `_data/navigation.yml` |
| Colours and fonts | `_sass/theme/_academic_light.scss` (colours and fonts: EB Garamond for titles, Source Serif 4 for text) and `_sass/layout/_academic.scss` (layout) |

More help: the Academic Pages documentation at https://academicpages.github.io/ and
https://github.com/academicpages/academicpages.github.io
