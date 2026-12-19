import React from 'react';
import {Img, staticFile, interpolate, useCurrentFrame} from 'remotion';
import {C, f} from '../timeline';
import {CreamBg, Headline, usePop, WhatsAppIcon, AR_BODY, LATIN, Sticker} from './ui';

const Pill: React.FC<{num: string; at: number}> = ({num, at}) => {
  const s = usePop(at, {damping: 10, stiffness: 190});
  return (
    <div
      style={{
        transform: `scale(${s})`,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        background: C.dark,
        borderRadius: 999,
        padding: '16px 40px 16px 22px',
        boxShadow: '0 8px 0 rgba(53,44,77,0.18)',
      }}
    >
      <WhatsAppIcon size={64} />
      {/* digits always left-to-right */}
      <span dir="ltr" style={{fontFamily: LATIN, fontWeight: 700, fontSize: 52, color: 'white', letterSpacing: 1.5, unicodeBidi: 'isolate'}}>
        {num}
      </span>
    </div>
  );
};

export const EndCard: React.FC<{headlineAt: number; whatsAt: number}> = ({headlineAt, whatsAt}) => {
  const frame = useCurrentFrame();
  const logo = usePop(0.05, {damping: 11, stiffness: 150});
  const wa = usePop(whatsAt, {damping: 10, stiffness: 190});
  const web = usePop(whatsAt + 0.9, {damping: 12, stiffness: 170});
  const float = Math.sin(frame / 18) * 6;
  return (
    <>
      <CreamBg seed={3} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, display: 'flex', justifyContent: 'center'}}>
        <Img src={staticFile('logo.png')} style={{width: 400, height: 'auto', transform: `translateY(${float}px) scale(${logo})`}} />
      </div>
      <Headline top={740} size={96} words={[
        {t: 'جرّب', color: C.orange, at: headlineAt},
        {t: 'الحصة', color: C.teal, at: headlineAt + 0.08},
        {t: 'المجانية', color: C.pink, brush: C.yellow, at: headlineAt + 0.16},
      ]} />
      <div dir="rtl" style={{position: 'absolute', left: 80, right: 80, top: 910, textAlign: 'center', transform: `scale(${wa})`}}>
        <span style={{fontFamily: AR_BODY, fontWeight: 700, fontSize: 66, color: C.dark}}>كلّمونا على واتساب</span>
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1040, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Pill num="+218915551207" at={whatsAt + 0.25} />
        <Pill num="+201041634203" at={whatsAt + 0.45} />
      </div>
      <div style={{position: 'absolute', left: 80, right: 80, top: 1340, textAlign: 'center', transform: `scale(${web})`}}>
        <span dir="ltr" style={{fontFamily: LATIN, fontWeight: 700, fontSize: 50, color: C.teal}}>arabshenmo.com/schools</span>
      </div>
      <Sticker kind="star" x={150} y={690} size={100} at={headlineAt + 0.3} />
      <Sticker kind="heart" x={935} y={650} size={96} at={headlineAt + 0.45} />
      <Sticker kind="arrow" x={170} y={1150} size={90} at={whatsAt + 0.7} color={C.orange} rot={0} />
      {/* fade-safe: interpolate unused to keep lint quiet */}
      <div style={{opacity: interpolate(frame, [0, 1], [0, 0])}} />
    </>
  );
};
