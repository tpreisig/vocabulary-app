# EloquApp and VocabApp

Two Vocabulary Apps implemented with Express.js and EJS as a demo for template scripting with EJS.\
\
Keep in mind that template scripting with EJS is prone to XSS attacks. EJS is not uniquely cursed, but it is a frequent XSS magnet in the wild. EJS does HTML-escape by default with `<%= value %>`. The trap is the nearly identical `<%- value %>` tag that dumps raw HTML which might be rather hard to spot in 400-line template.

Helpful Elaboration:
* **Visual Similarity:** In code reviews or large files (like a 400-line template), the single-character distinction between an equals sign (`=`) and a hyphen/dash (`-`) is very difficult to catch at a glance.
* **Need for Rich Text / Formatted Content:** Developers frequently want to display user-provided formatting (e.g., blog post bodies, markdown-rendered descriptions, or styled bios). To prevent the HTML tags from being displayed as literal text, developers often reflexively switch to `<%- value %>` without first passing the value through an HTML sanitizer (such as `DOMPurify` or `sanitize-html`).
* **Lack of Contextual Awareness:** Even when developers use the "safe" `<%= %>` tag, EJS uses basic HTML entity encoding. It is not context-aware. If a developer injects data inside a `<script>` tag, an event handler (e.g., `onclick="..."`), or a URI attribute (`<a href="<%= url %>">`), standard HTML escaping will not prevent Cross-Site Scripting (XSS) (e.g., via `javascript:...` links or string escapes in JS context).

A 2018 study of real JavaScript apps found XSS in 43% of EJS projects versus 38% for Pug and only 12% for AngularJS.

## EloquApp

![screenshot](/EloquApp/assets/eloquApp.png)

## VocabApp

![screenshot](/VocabApp/assets/vocabApp.png)
