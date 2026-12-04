#!/usr/bin/env stack
{-# LANGUAGE OverloadedStrings #-}
module Main (main) where

import Reanimate

-- A simple demo: a circle that grows, then fades out, on a white background.
main :: IO ()
main = reanimate $ addStatic (mkBackground "white") $
  signalA (curveS 2) $ setDuration 3 $ animate $ \t ->
    withFillColor "steelblue" $ withStrokeWidth 0 $
      mkCircle (0.5 + 3 * t)
