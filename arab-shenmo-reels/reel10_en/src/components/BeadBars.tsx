import React from 'react';
import {interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, f} from '../timeline';

// Three friendly bead progress bars that fill at different speeds. No numbers, no times.
export const BeadBars: React.FC<{top: number; at: number}> = ({top, at}) => {
  const frame = useCurrentFrame();
  const rows = [
    {color: C.orange, dur: 2.0},
    {color: C.teal, dur: 2.8},
    {color: C.pink, dur: 3.4},
  ];
  const N = 10;
  const appear = interpolate(frame, [f(at), f(at) + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
  return (
    <div
      style={{
        position: 'absolute',
        left: 150,
        right: 150,
        top,
        padding: '14px 26px',
        background: 'white',
        borderRadius: 30,
        border: `5px solid ${C.dark}`,
        boxShadow: '0 8px 0 rgba(53,44,77,0.15)',
        transform: `scale(${appear})`,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      {rows.map((r, ri) => {
        const filled = interpolate(frame, [f(at + 0.2 + ri * 0.1), f(at + 0.2 + ri * 0.1 + r.dur)], [0, N], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div key={ri} style={{position: 'relative', height: 30, display: 'flex', alignItems: 'center'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 13, height: 5, borderRadius: 3, background: C.dark, opacity: 0.35}} />
            {/* beads travel right-to-left, the Arabic reading direction */}
            {Array.from({length: N}).map((_, i) => {
              // bead i sits in the left cluster; the j-th bead to move is i = N-1-j and lands in the right cluster
              const j = N - 1 - i;
              const on = Math.min(1, Math.max(0, filled - j));
              const left = interpolate(Easing.inOut(Easing.cubic)(on), [0, 1], [i * 5.4, 94.6 - j * 5.4 - 5.4]);
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${left}%`,
                    width: 38,
                    height: 30,
                    borderRadius: '50%',
                    background: on > 0.5 ? r.color : '#E9DFCB',
                    border: `4px solid ${C.dark}`,
                    boxSizing: 'border-box',
                    transform: `scale(${1 + 0.18 * Math.sin(Math.PI * on)})`,
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
