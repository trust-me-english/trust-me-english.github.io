# trust-me-english-site

Public pages for Trust Me English, served by GitHub Pages:

- `privacy.html`: Privacy Policy (English, legally binding version).
- `privacy.ru.html`: Russian translation.
- `terms.html`: Terms of Service (English).
- `terms.ru.html`: Russian translation.
- `index.html`, `en.html`, `es.html`: the home page in Russian, English and Spanish. The Spanish page is hidden (no links to it, `noindex`) until the app works in Spanish. The three files share one layout: change the layout in all of them.
- `home.css`: styles of the home page. `styles.css` belongs to the policy and terms pages.
- `language.js`: sends a first-time visitor of `/` to the page in the browser language and remembers the language chosen in the menu.
- `fonts/`: Golos Text and M PLUS Rounded 1c (SIL Open Font License), served from the site so that visitors' addresses do not go to Google.

Plain HTML, no build step.

When the app is in the App Store, replace every `<span class="store">` with `<a class="store" href="...">` and change its text, three places on each home page. On the English and Spanish pages remove the `note` line once the app teaches speakers of other languages.

## Publishing

The repository is `trust-me-english/trust-me-english.github.io` on GitHub, served by GitHub Pages from `main`, folder `/ (root)`, at trustmeenglish.com (the `CNAME` file; DNS is at Cloudflare):

- https://trustmeenglish.com/privacy.html
- https://trustmeenglish.com/privacy.ru.html
- https://trustmeenglish.com/terms.html
- https://trustmeenglish.com/terms.ru.html

The privacy policy and terms URLs go to App Store Connect, TikTok for Developers and Meta for Developers.
