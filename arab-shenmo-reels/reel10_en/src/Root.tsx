import React from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import '@fontsource/baloo-bhaijaan-2/800.css';
import '@fontsource/cairo/700.css';
import '@fontsource/montserrat/700.css';
import {Reel, Cover} from './Reel';
import {FPS, TOTAL_FRAMES} from './timeline';

// Make sure every font face (Arabic and Latin subsets) is loaded before a frame is captured.
const handle = delayRender('fonts');
Promise.all([
  document.fonts.load('800 100px "Baloo Bhaijaan 2"', 'تحدّي تركيز'),
  document.fonts.load('800 100px "Baloo Bhaijaan 2"', '←'),
  document.fonts.load('800 100px "Baloo Bhaijaan 2"', 'Focus Challenge → Step'),
  document.fonts.load('700 40px "Cairo"', 'كلّمونا على واتساب'),
  document.fonts.load('700 40px "Montserrat"', '+218 arabshenmo.com'),
])
  .then(() => document.fonts.ready)
  .then(() => continueRender(handle));

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Reel10" component={Reel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Cover" component={Cover} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  </>
);
