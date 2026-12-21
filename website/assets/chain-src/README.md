# 3D chain (home page background)

`../elmat7oon-chain.js` is built from `chain.js` here, with Three.js 0.187 bundled in:

    npm i three@0.187.0 esbuild
    npx esbuild chain.js --bundle --minify --format=iife --target=es2020 --legal-comments=none --outfile=../elmat7oon-chain.js

Add it to a page with `<script src="/assets/elmat7oon-chain.js" defer></script>` before `</body>`.
It loads after the page, skips weak devices, and sits behind the page content.
Tints per section: add `data-chain="amber|nila|hib|paprika|mint"` to a `main > section`, otherwise they cycle.
Test switches: `?chain=off`, `?chain=on`.
