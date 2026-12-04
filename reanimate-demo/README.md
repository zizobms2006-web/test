# reanimate demo

A minimal project using [reanimate](https://hackage.haskell.org/package/reanimate),
a Haskell library for SVG-based animations. `Main.hs` draws a circle that
grows on a white background.

## Requirements

GHC 9.4, cabal-install, and ffmpeg (for rendering video).

## Build and render

```
cabal build
cabal run demo -- render --target demo.mp4
```

## Notes

reanimate 1.1.6.0 (the newest release) does not build on GHC 9.4 as
published, so it is vendored in `vendor/reanimate-1.1.6.0` with two small
patches. `cabal.project` lists them, along with the dependency settings
needed to build.
