import { Lottie } from 'lottie-react';

/**
 * Self-contained Lottie v5 vector JSON for live retail pulse beacon
 * (never fails offline or CORS during Demo Day).
 */
const PULSE_BEACON_JSON = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 64,
  h: 64,
  nm: 'PulseBeacon',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'OuterRing',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [85], e: [0] },
            { t: 55, s: [0] },
          ],
        },
        s: {
          a: 1,
          k: [
            { t: 0, s: [35, 35, 100], e: [100, 100, 100] },
            { t: 55, s: [100, 100, 100] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [48, 48] },
          nm: 'RingEllipse',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.06, 0.72, 0.51, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 4 },
          nm: 'RingStroke',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'CoreDot',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        s: {
          a: 1,
          k: [
            { t: 0, s: [90, 90, 100], e: [115, 115, 100] },
            { t: 30, s: [115, 115, 100], e: [90, 90, 100] },
            { t: 60, s: [90, 90, 100] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [18, 18] },
          nm: 'Dot',
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.2, 0.83, 0.6, 1] },
          o: { a: 0, k: 100 },
          nm: 'DotFill',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

/**
 * Self-contained Lottie v5 vector JSON for rescue savings sparkle burst.
 */
const RESCUE_SPARK_JSON = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 60,
  w: 80,
  h: 80,
  nm: 'RescueSpark',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'SpinStar',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [180] },
            { t: 60, s: [180] },
          ],
        },
        s: {
          a: 1,
          k: [
            { t: 0, s: [85, 85, 100], e: [108, 108, 100] },
            { t: 30, s: [108, 108, 100], e: [85, 85, 100] },
            { t: 60, s: [85, 85, 100] },
          ],
        },
        p: { a: 0, k: [40, 40, 0] },
        a: { a: 0, k: [0, 0, 0] },
      },
      shapes: [
        {
          ty: 'sr',
          sy: 1,
          pt: { a: 0, k: 4 },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 },
          ir: { a: 0, k: 10 },
          or: { a: 0, k: 26 },
          is: { a: 0, k: 0 },
          os: { a: 0, k: 0 },
          nm: 'Star',
        },
        {
          ty: 'fl',
          c: { a: 0, k: [0.52, 0.8, 0.09, 1] },
          o: { a: 0, k: 100 },
          nm: 'StarFill',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'GlowHalo',
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [70], e: [10] },
            { t: 60, s: [70] },
          ],
        },
        s: {
          a: 1,
          k: [
            { t: 0, s: [60, 60, 100], e: [100, 100, 100] },
            { t: 60, s: [60, 60, 100] },
          ],
        },
        p: { a: 0, k: [40, 40, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        {
          ty: 'el',
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [62, 62] },
          nm: 'Halo',
        },
        {
          ty: 'st',
          c: { a: 0, k: [0.08, 0.72, 0.65, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 3 },
          nm: 'HaloStroke',
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

/**
 * Self-contained Lottie v5 vector JSON for Bangla Voice audio equalizer bars.
 */
const VOICE_WAVE_JSON = {
  v: '5.7.4',
  fr: 30,
  ip: 0,
  op: 40,
  w: 64,
  h: 40,
  nm: 'VoiceWave',
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: 'Bar1',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 45, 100], e: [100, 115, 100] },
            { t: 20, s: [100, 115, 100], e: [100, 45, 100] },
            { t: 40, s: [100, 45, 100] },
          ],
        },
        p: { a: 0, k: [16, 20, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        { ty: 'rc', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [6, 24] }, r: { a: 0, k: 3 } },
        { ty: 'fl', c: { a: 0, k: [0.2, 0.83, 0.6, 1] }, o: { a: 0, k: 100 } },
      ],
      ip: 0,
      op: 40,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: 'Bar2',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 110, 100], e: [100, 40, 100] },
            { t: 20, s: [100, 40, 100], e: [100, 110, 100] },
            { t: 40, s: [100, 110, 100] },
          ],
        },
        p: { a: 0, k: [32, 20, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        { ty: 'rc', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [6, 28] }, r: { a: 0, k: 3 } },
        { ty: 'fl', c: { a: 0, k: [0.98, 0.75, 0.14, 1] }, o: { a: 0, k: 100 } },
      ],
      ip: 0,
      op: 40,
      st: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: 'Bar3',
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        s: {
          a: 1,
          k: [
            { t: 0, s: [100, 55, 100], e: [100, 105, 100] },
            { t: 20, s: [100, 105, 100], e: [100, 55, 100] },
            { t: 40, s: [100, 55, 100] },
          ],
        },
        p: { a: 0, k: [48, 20, 0] },
        a: { a: 0, k: [0, 0, 0] },
        r: { a: 0, k: 0 },
      },
      shapes: [
        { ty: 'rc', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [6, 24] }, r: { a: 0, k: 3 } },
        { ty: 'fl', c: { a: 0, k: [0.2, 0.83, 0.6, 1] }, o: { a: 0, k: 100 } },
      ],
      ip: 0,
      op: 40,
      st: 0,
    },
  ],
};

export function PulseBeaconLottie({ className = 'h-6 w-6' }: { className?: string }) {
  return <Lottie src={PULSE_BEACON_JSON} autoplay loop className={className} />;
}

export function RescueSparkLottie({ className = 'h-10 w-10' }: { className?: string }) {
  return <Lottie src={RESCUE_SPARK_JSON} autoplay loop className={className} />;
}

export function VoiceWaveLottie({ className = 'h-7 w-10' }: { className?: string }) {
  return <Lottie src={VOICE_WAVE_JSON} autoplay loop className={className} />;
}
