# Temima Cabinets — Static HTML/CSS/JS Build

This is a plain HTML/CSS/JavaScript conversion of the original React + TypeScript +
Vite project. No build tools or frameworks are required to run it — everything is
plain, framework-free code that runs directly in the browser.

## How to use it

Just double-click `index.html` — it opens directly in your browser (even via a
plain `file:///` path, no server needed). All pages are handled client-side by
`js/bundle.js` using hash-based routing (`#/`, `#/category`, `#/product/:slug`,
`#/quote`, `#/cart`, `#/checkout`).

You can also serve the folder with any static file server if you prefer
(e.g. `python3 -m http.server`) — both ways work.

## Structure

```
index.html            Page shell, loads the compiled CSS and js/bundle.js
css/style.css          Fonts, color variables, and small animation/utility CSS
css/tailwind.css       Compiled, production Tailwind CSS (utility classes used
                       throughout the site — self-hosted, no CDN dependency)
js/bundle.js           The actual script the page loads — a single bundled,
                       plain <script> file (no ES modules), so it works when
                       index.html is opened directly (file:// works fine)
js/app.js, js/*.js,
js/pages/*.js          Source files (ES modules) that bundle.js was built
                       from — kept here for readability/editing, not loaded
                       directly by index.html
assets/                Images and logo
```

## If you edit the JS source files

`index.html` loads `js/bundle.js`, not the individual source files, so after
editing anything under `js/` you need to rebuild the bundle:

```
npm install
npm run build:js
```


## Rebuilding the CSS (optional)

The Tailwind classes are already compiled into `css/tailwind.css`. If you add
new class names to the `js/` source files and want to regenerate it:

```
npm install
npm run build:css
```
