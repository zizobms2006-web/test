import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, interpolate, useCurrentFrame, Freeze, Easing} from 'remotion';
import {BEATS, C, f, wordAt, voEnd} from './timeline';
import {Headline, Subtitle, Card, CreamBg, Sticker, CheckMark} from './components/ui';
import {BeadBars} from './components/BeadBars';
import {Abacus3D} from './components/Abacus3D';
import {EndCard} from './components/EndCard';

const [b1, b2, b3, b4, b5, b6, b7] = BEATS;

/** Portrait class clip in a rounded white card; y0 = first source row shown (of 848), w = card width. */
const PortraitCard: React.FC<{src: string; startFrom?: number; dur: number; w?: number; y0?: number; top?: number; tilt?: number; zoom?: (frame: number) => number; origin?: string; minScale?: number}> = ({
  src, startFrom = 0, dur, w = 760, y0 = 0, top = 470, tilt = -1.2, zoom, origin = '50% 40%', minScale,
}) => {
  const frame = useCurrentFrame();
  const inner = w - 24;
  const k = inner / 480; // source px -> screen px
  const h = Math.min(1880 - top, (848 - y0) * k + 24);
  const z = zoom ? zoom(frame) : interpolate(frame, [0, f(dur)], [1.0, 1.04], {extrapolateRight: 'clamp'});
  return (
    <>
      <CreamBg seed={startFrom + y0} />
      <Card top={top} width={w} height={h} tilt={tilt} minScale={minScale}>
        <div style={{position: 'absolute', left: 0, top: -y0 * k, width: inner, height: 848 * k, transform: `scale(${z})`, transformOrigin: origin}}>
          <OffthreadVideo muted src={staticFile(src)} startFrom={startFrom} style={{width: '100%', height: '100%'}} />
        </div>
      </Card>
    </>
  );
};

/** Landscape clip in a rounded white card on cream. */
/** punch: reframe (snap zoom) at `at` seconds so the picture changes at least every 2.5 s */
type Punch = {at: number; scale: number; origin: string};
const CardClip: React.FC<{src: string; startFrom?: number; top?: number; freezeAt?: number; dur: number; tilt?: number; w?: number; punch?: Punch}> = ({src, startFrom = 0, top = 560, freezeAt, dur, tilt, w = 980, punch}) => {
  const frame = useCurrentFrame();
  const base = interpolate(frame, [0, f(dur)], [1.0, 1.06], {extrapolateRight: 'clamp'});
  const p = punch ? interpolate(frame, [f(punch.at), f(punch.at) + 3], [1, punch.scale], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 1;
  const z = base * p;
  const vid = <OffthreadVideo muted src={staticFile(src)} startFrom={startFrom} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, transformOrigin: punch?.origin ?? '50% 50%'}} />;
  return (
    <>
      <CreamBg seed={startFrom} />
      <Card top={top} tilt={tilt} width={w} height={Math.round((w - 24) * 0.75) + 24}>
        {freezeAt !== undefined && frame >= freezeAt ? <Freeze frame={freezeAt}>{vid}</Freeze> : vid}
      </Card>
    </>
  );
};

/* ---------- Beat 1: the real stopwatch starts ---------- */
// punch-in toward the stopwatch on the first frames, then a slow creep
const b1Zoom = (frame: number) => {
  if (frame < 4) return interpolate(frame, [0, 3], [1.0, 1.1], {easing: Easing.out(Easing.cubic)});
  if (frame < f(1.45)) return interpolate(frame, [4, f(1.45)], [1.1, 1.12]);
  return interpolate(frame, [f(1.45), f(1.45) + 3, f(b1.dur)], [1.12, 1.26, 1.28], {easing: Easing.out(Easing.cubic)});
};
const Beat1: React.FC = () => (
  <>
    <PortraitCard src="tc_a.mp4" dur={b1.dur} w={900} y0={250} zoom={b1Zoom} origin="35% 75%" minScale={0.94} tilt={-1.5} />
    <Headline slam top={250} size={102} words={[
      {t: 'Focus', color: C.yellow, brush: C.teal, at: wordAt(b1, 'Ready')},
      {t: 'challenge', color: C.orange, at: wordAt(b1, 'Ready') + 0.07},
    ]} />
    <Sticker kind="star" x={960} y={440} size={100} at={wordAt(b1, 'timer')} />
  </>
);

/* ---------- Beat 2 ---------- */
const Beat2: React.FC = () => (
  <>
    <CardClip src="bf_a.mp4" dur={b2.dur} punch={{at: wordAt(b2, 'rushing'), scale: 1.2, origin: '52% 45%'}} />
    <Headline top={250} size={128} words={[
      {t: 'Not', color: C.pink, at: wordAt(b2, 'rushing')},
      {t: 'a', color: C.sky, at: wordAt(b2, 'rushing') + 0.07},
      {t: 'race', color: C.orange, brush: C.yellow, at: wordAt(b2, 'rushing') + 0.14},
    ]} />
  </>
);

/* ---------- Beat 3: question → step → answer ---------- */
const Beat3: React.FC = () => {
  const frame = useCurrentFrame();
  const tStep = wordAt(b3, 'focusing') - 0.02;
  const tAns = wordAt(b3, 'and') ;
  // push-in on the worksheet (photo only moves, it is never altered)
  const pz = interpolate(frame, [0, f(tStep)], [1.0, 1.12], {extrapolateRight: 'clamp', easing: Easing.out(Easing.quad)});
  const pT = interpolate(pz, [1.0, 1.12], [-400, -560]);
  const pL = 540 - 900 * pz;
  const hl = interpolate(frame, [f(wordAt(b3, 'reading')), f(wordAt(b3, 'question') + 0.45)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  return (
    <>
      <Sequence durationInFrames={f(tStep)}>
        <AbsoluteFill style={{overflow: 'hidden', background: C.cream}}>
          {/* 2160x2880 photo scaled to 1440x1920, framed on the worksheet, pushing in toward it */}
          <div style={{position: 'absolute', width: 1440, height: 1920, left: pL, top: pT, transform: `scale(${pz})`, transformOrigin: '0 0'}}>
            <Img src={staticFile('girl.jpg')} style={{width: 1440, height: 1920}} />
            {/* yellow highlighter stroke across the worksheet rows (overlay only) */}
            <svg viewBox="0 0 1440 1920" style={{position: 'absolute', inset: 0, width: 1440, height: 1920}}>
              <defs>
                <clipPath id="hlclip">
                  <rect x={1200 - 400 * hl} y={1380} width={400 * hl} height={110} />
                </clipPath>
              </defs>
              <path d="M810 1442 C900 1434 1040 1438 1190 1428" stroke={C.yellow} strokeOpacity={0.62} strokeWidth={46} strokeLinecap="round" fill="none" clipPath="url(#hlclip)" style={{mixBlendMode: 'multiply'}} />
            </svg>
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={f(tStep)} durationInFrames={f(tAns) - f(tStep)}>
        <PortraitCard src="tc_b.mp4" dur={tAns - tStep} w={760} y0={0} />
      </Sequence>
      <Sequence from={f(tAns)}>
        <CardClip src="cb_a.mp4" dur={b3.dur - tAns} tilt={1.5} />
      </Sequence>
      <Headline top={270} size={70} words={[
        {t: 'Question', color: C.orange, brush: C.yellow, at: wordAt(b3, 'question')},
        {t: '→', color: C.dark, arrow: true, at: wordAt(b3, 'focusing')},
        {t: 'Step', color: C.teal, brush: C.yellow, at: wordAt(b3, 'step')},
        {t: '→', color: C.dark, arrow: true, at: wordAt(b3, 'answering') - 0.08},
        {t: 'Answer', color: C.pink, brush: C.yellow, at: wordAt(b3, 'answering')},
      ]} />
    </>
  );
};

/* ---------- Beat 4: every child at their own pace ---------- */
const Beat4: React.FC = () => (
  <>
    <CardClip src="bt_a.mp4" dur={b4.dur} top={470} w={900} punch={{at: wordAt(b4, 'and'), scale: 1.18, origin: '42% 50%'}} />
    <Headline top={250} size={106} words={[
      {t: 'Their', color: C.sky, at: wordAt(b4, 'their')},
      {t: 'own', color: C.orange, at: wordAt(b4, 'own')},
      {t: 'pace', color: C.teal, brush: C.yellow, at: wordAt(b4, 'own') + 0.1},
    ]} />
    <BeadBars top={1172} at={wordAt(b4, 'starts')} />
  </>
);

/* ---------- Beat 5: fast cuts + 3D abacus ---------- */
export const B5_CUTS = [0.9, 1.9, 2.9, 5.4]; // shot boundaries inside beat 5
const Beat5: React.FC = () => {
  const [c1, c2, c3, c4] = B5_CUTS;
  const end = b5.dur;
  const abacusMoves = [0.2, 0.5, 0.8, 1.1, 1.4];
  return (
    <>
      <Sequence durationInFrames={f(c1)}>
        <PortraitCard src="tc_c.mp4" dur={c1} y0={0} />
      </Sequence>
      <Sequence from={f(c1)} durationInFrames={f(c2) - f(c1)}>
        <PortraitCard src="tc_d.mp4" dur={c2 - c1} y0={0} tilt={1.2} />
      </Sequence>
      <Sequence from={f(c2)} durationInFrames={f(c3) - f(c2)}>
        <PortraitCard src="tc_e.mp4" dur={c3 - c2} w={680} y0={120} />
      </Sequence>
      <Sequence from={f(c3)} durationInFrames={f(c4) - f(c3)}>
        <CreamBg seed={9} />
        <AbsoluteFill style={{top: 470}}>
          <Abacus3D width={1080} height={880} moveTimes={abacusMoves} />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={f(c4)} durationInFrames={f(end) - f(c4)}>
        <CardClip src="cb_b.mp4" dur={end - c4} />
      </Sequence>
      <Headline top={250} size={130} words={[
        {t: 'Step', color: C.teal, at: wordAt(b5, 'steps')},
        {t: 'by', color: C.pink, at: wordAt(b5, 'steps') + 0.07},
        {t: 'step', color: C.orange, brush: C.yellow, at: wordAt(b5, 'steps') + 0.14},
      ]} />
    </>
  );
};

/* ---------- Beat 6: the smile ---------- */
export const B6_FREEZE = 69; // frame inside bf_b.mp4 with the best smile (23.8 s in boy_focus.mp4)
const Beat6: React.FC = () => {
  const frame = useCurrentFrame();
  const frozen = frame >= B6_FREEZE;
  const at = B6_FREEZE / 30;
  return (
    <>
      <CardClip src="bf_b.mp4" dur={b6.dur} freezeAt={B6_FREEZE} punch={{at: B6_FREEZE / 30, scale: 1.14, origin: '48% 40%'}} />
      {frozen ? <AbsoluteFill style={{background: 'white', opacity: interpolate(frame, [B6_FREEZE, B6_FREEZE + 5], [0.35, 0], {extrapolateRight: 'clamp'})}} /> : null}
      <CheckMark x={880} y={760} size={230} at={at} />
      <Sticker kind="star" x={110} y={480} size={96} at={at + 0.15} />
      <Sticker kind="heart" x={930} y={1240} size={90} at={at + 0.3} />
      <Headline top={230} size={96} words={[
        {t: 'Understanding', color: C.teal, brush: C.yellow, at: wordAt(b6, 'understanding')},
        {t: 'before', color: C.pink, at: wordAt(b6, 'understanding') + 0.08},
        {t: 'speed', color: C.orange, at: wordAt(b6, 'understanding') + 0.16},
      ]} />
    </>
  );
};

/* ---------- Beat 7 ---------- */
const Beat7: React.FC = () => <EndCard headlineAt={wordAt(b7, 'free')} whatsAt={wordAt(b7, 'WhatsApp')} />;

export const B5_SUB = ['With steady practice, clear steps,', 'and tools like the abacus, kids can grow more confident with numbers.'];
// burned-in subtitles = the English voiceover, word for word
const SUB_EN: Record<number, string> = {
  1: 'Ready? Start the timer!',
  2: "But this challenge isn't about rushing your child.",
  3: "It's about reading the question, focusing on each step, and answering calmly.",
  4: "Every child starts at their own pace, and that's okay.",
  6: "At Arab Shenmo, we don't start with speed. We start with understanding and focus.",
};

// long lines are split in two cues so each burned-in subtitle stays at 2 lines or less
const SPLIT: Record<number, {at: string; nth?: number; parts: [string, string]}> = {
  3: {at: 'focusing', parts: ["It's about reading the question,", 'focusing on each step, and answering calmly.']},
  5: {at: 'tools', parts: [B5_SUB[0], B5_SUB[1]]},
  6: {at: 'We', nth: 1, parts: ["At Arab Shenmo, we don't start with speed.", 'We start with understanding and focus.']},
};

const BEAT_COMPONENTS = [Beat1, Beat2, Beat3, Beat4, Beat5, Beat6, Beat7];

export const Reel: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    {BEATS.map((b, i) => {
      const Comp = BEAT_COMPONENTS[i];
      return (
        <Sequence key={b.id} from={f(b.start)} durationInFrames={f(b.start + b.dur) - f(b.start)} name={`Beat ${b.id}`}>
          <Comp />
          {SPLIT[b.id] ? (
            <>
              <Subtitle text={SPLIT[b.id].parts[0]} from={b.voOff} to={wordAt(b, SPLIT[b.id].at, SPLIT[b.id].nth)} />
              <Subtitle text={SPLIT[b.id].parts[1]} from={wordAt(b, SPLIT[b.id].at, SPLIT[b.id].nth)} to={Math.min(b.dur, voEnd(b) + 0.35)} />
            </>
          ) : b.id !== 7 ? (
            <Subtitle text={SUB_EN[b.id]} from={b.voOff} to={Math.min(b.dur, voEnd(b) + 0.35)} top={b.id === 1 ? 1440 : 1370} />
          ) : null}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);

/* ---------- Cover: strongest real frame + "Timer challenge" ---------- */
export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <PortraitCard src="tc_a.mp4" startFrom={12} dur={1} w={900} y0={250} zoom={() => 1.1} origin="35% 75%" minScale={1} tilt={-1.5} />
    <Headline top={250} size={106} words={[
      {t: 'Timer', color: C.yellow, brush: C.teal, at: -1},
      {t: 'challenge', color: C.orange, at: -1},
    ]} />
    <Sticker kind="star" x={960} y={440} size={110} at={-1} />
  </AbsoluteFill>
);
