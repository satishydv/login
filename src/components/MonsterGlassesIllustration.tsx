import React from 'react';
import { motion, MotionValue, useSpring, useTransform } from 'framer-motion';

interface MonsterGlassesIllustrationProps {
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  reducedMotion?: boolean;
}

const SPRING_CONFIG = {
  stiffness: 155,
  damping: 22,
  mass: 0.72,
};

export const MonsterGlassesIllustration: React.FC<MonsterGlassesIllustrationProps> = ({
  cursorX,
  cursorY,
  reducedMotion = false,
}) => {
  const smoothX = useSpring(cursorX, SPRING_CONFIG);
  const smoothY = useSpring(cursorY, SPRING_CONFIG);

  const bgX = useTransform(smoothX, [-1, 1], [5, -5]);
  const bgY = useTransform(smoothY, [-1, 1], [4, -4]);

  // Torso stays grounded at the bottom right
  const torsoX = useTransform(smoothX, [-1, 1], [-3, 3]);
  const torsoY = useTransform(smoothY, [-1, 1], [-1.5, 1.5]);

  // Back hair & neck move slightly less than head for 2.5D parallax
  const backHairX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const backHairY = useTransform(smoothY, [-1, 1], [-7, 7]);
  const backHairRotate = useTransform(smoothX, [-1, 1], [-1.8, 1.8]);

  const neckX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const neckY = useTransform(smoothY, [-1, 1], [-5, 5]);

  // Main Head / Face group
  const headX = useTransform(smoothX, [-1, 1], [-22, 24]);
  const headY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const headRotateY = useTransform(smoothX, [-1, 1], [-13, 14]);
  const headRotateX = useTransform(smoothY, [-1, 1], [10, -10]);
  const headRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 3.6 + x * y * 1.4
  );

  // Nose & lips subtle parallax proud of cheek plane
  const featuresX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const featuresY = useTransform(smoothY, [-1, 1], [-3, 3]);

  // Bangs follow head + slight secondary sway
  const bangsX = useTransform(smoothX, [-1, 1], [-24, 26]);
  const bangsY = useTransform(smoothY, [-1, 1], [-19, 19]);
  const bangsRotateZ = useTransform(smoothX, [-1, 1], [-3.8, 3.8]);

  // Sunglasses sit forward on the nose -> strongest parallax
  const glassesX = useTransform(smoothX, [-1, 1], [-31, 33]);
  const glassesY = useTransform(smoothY, [-1, 1], [-22, 22]);
  const glassesRotateY = useTransform(smoothX, [-1, 1], [-15, 16]);
  const glassesRotateX = useTransform(smoothY, [-1, 1], [11, -11]);
  const glassesRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 4.2 + x * y * 1.5
  );

  // Reflected monsters shift opposite inside lenses for real curved-glass depth
  const reflectionX = useTransform(smoothX, [-1, 1], [13, -13]);
  const reflectionY = useTransform(smoothY, [-1, 1], [10, -10]);

  // Specular glare streaks sweep across the glass surface
  const sheenX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const sheenY = useTransform(smoothY, [-1, 1], [-9, 9]);

  const staticZero = 0;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(155deg, #160C33 0%, #26144C 36%, #412570 72%, #5C3A8D 100%)',
        perspective: '950px',
      }}
    >
      {/* Subtle purple ambient glow on bottom-left */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8"
        style={{
          x: reducedMotion ? staticZero : bgX,
          y: reducedMotion ? staticZero : bgY,
          background:
            'radial-gradient(circle at 18% 88%, rgba(114, 72, 168, 0.45) 0%, rgba(25, 14, 48, 0) 58%)',
        }}
      />

      <svg
        viewBox="0 0 640 680"
        preserveAspectRatio="xMidYMid slice"
        className="relative w-full h-full block"
        role="img"
        aria-label="Stylized woman wearing sunglasses reflecting monsters that tracks your cursor"
      >
        <defs>
          {/* Left & Right inner lens clip paths matching exact angular octagon frames */}
          <clipPath id="left-lens-clip">
            <polygon points="14,328 74,248 202,254 272,344 222,454 114,476 28,402" />
          </clipPath>
          <clipPath id="right-lens-clip">
            <polygon points="310,322 386,218 514,188 604,252 576,374 456,428 346,422" />
          </clipPath>

          {/* Teal glass lens gradients */}
          <linearGradient id="left-lens-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6293A1" />
            <stop offset="50%" stopColor="#356270" />
            <stop offset="100%" stopColor="#1B3641" />
          </linearGradient>

          <linearGradient id="right-lens-grad" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#6A9AA8" />
            <stop offset="52%" stopColor="#34606E" />
            <stop offset="100%" stopColor="#19343F" />
          </linearGradient>

          {/* Hair streak indigo-violet gradient */}
          <linearGradient id="hair-streak" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#302060" />
            <stop offset="62%" stopColor="#26174F" />
            <stop offset="100%" stopColor="#180C3B" />
          </linearGradient>

          {/* Left jaw rim highlight */}
          <linearGradient id="cheek-rim" x1="0%" y1="15%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#ED9064" />
            <stop offset="58%" stopColor="#E58458" />
            <stop offset="100%" stopColor="#D67349" />
          </linearGradient>
        </defs>

        {/* Subtle far-left edge accent line visible in reference */}
        <path
          d="M0,0 L8,0 L8,680 L0,680 Z"
          fill="#1B2B4B"
          opacity="0.45"
        />

        {/* LAYER 1: Back Hair (Clean framing behind right temple only, leaving purple backdrop clear on left) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : backHairX,
            y: reducedMotion ? staticZero : backHairY,
            rotateZ: reducedMotion ? staticZero : backHairRotate,
            transformOrigin: '320px 260px',
          }}
        >
          <path
            d="M24,-40 L620,-40 L612,390 C590,425 562,455 520,475 L180,350 L24,265 Z"
            fill="#140933"
          />
          <path
            d="M545,175 L616,175 L610,395 L535,435 Z"
            fill="#0A041E"
          />
        </motion.g>

        {/* LAYER 2: Neck & Cast Jaw Shadow */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : neckX,
            y: reducedMotion ? staticZero : neckY,
          }}
        >
          {/* Neck base */}
          <path
            d="M326,570 L538,492 L585,620 L358,672 Z"
            fill="#4D2519"
          />
          {/* Left-edge warm highlight wedge right under chin */}
          <path
            d="M342,638 C354,648 364,656 376,662 L352,670 C340,660 334,650 330,642 Z"
            fill="#CF6F48"
            opacity="0.8"
          />
          {/* Sharp black jaw shadow under right jawline */}
          <path
            d="M332,635 C382,612 456,554 532,482 L556,536 C490,594 416,642 355,654 Z"
            fill="#0B0406"
          />
        </motion.g>

        {/* LAYER 3: Black Turtleneck / Shoulder (anchored bottom right) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : torsoX,
            y: reducedMotion ? staticZero : torsoY,
          }}
        >
          <path
            d="M235,682 C310,660 400,625 495,580 C555,552 605,532 650,522 L650,695 L235,695 Z"
            fill="#070509"
          />
        </motion.g>

        {/* LAYER 4: Main Head / Face (Exact tilted angular silhouette & lighting from reference) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : headX,
            y: reducedMotion ? staticZero : headY,
            rotateX: reducedMotion ? staticZero : headRotateX,
            rotateY: reducedMotion ? staticZero : headRotateY,
            rotateZ: reducedMotion ? staticZero : headRotateZ,
            transformOrigin: '330px 410px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Face silhouette — tilted slightly left, sweeping down to sleek chin at (332, 638) */}
          <path
            d="M142,272 C136,365 144,448 164,496 C192,558 260,618 318,638 C340,645 362,642 384,625 C436,584 504,506 544,424 C562,386 572,330 568,238 L465,174 L175,185 Z"
            fill="#6C3927"
          />

          {/* Diagonal shadow split across right half of face (nose bridge -> chin) */}
          <path
            d="M312,300 L568,245 C572,335 562,388 544,424 C504,506 436,584 384,625 C364,640 344,644 326,640 C346,596 364,538 352,475 C340,418 316,356 312,300 Z"
            fill="#4B2317"
          />

          {/* Deeper corner cheek shadow on far right */}
          <path
            d="M548,370 C556,396 544,428 520,466 C484,522 430,582 384,622 C432,560 486,472 522,385 Z"
            fill="#32150E"
            opacity="0.65"
          />

          {/* Subtle forehead shadow under bangs */}
          <path
            d="M150,230 L548,204 L544,274 C480,256 390,264 316,294 C244,270 190,276 146,296 Z"
            fill="#482115"
            opacity="0.72"
          />

          {/* Crisp bright salmon-peach left cheek/jaw rim light */}
          <path
            d="M156,466 C182,530 248,598 316,628 C338,638 358,638 375,626 C350,630 326,620 296,600 C244,565 198,512 174,458 Z"
            fill="url(#cheek-rim)"
          />

          {/* Bold tapered comic ink jawline outline */}
          <path
            d="M154,464 C180,532 248,604 318,636 C342,646 365,642 388,622 C442,576 508,498 545,422"
            fill="none"
            stroke="#070406"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Extra thick ink accent right along chin/bottom-right jaw turn */}
          <path
            d="M324,638 C346,645 368,638 392,618 C416,596 444,566 468,534"
            fill="none"
            stroke="#070406"
            strokeWidth="6.5"
            strokeLinecap="round"
          />

          {/* Facial Features (Nose & Lips) */}
          <motion.g
            style={{
              x: reducedMotion ? staticZero : featuresX,
              y: reducedMotion ? staticZero : featuresY,
            }}
          >
            {/* Nose bridge subtle right-side vertical shadow */}
            <path
              d="M312,350 C324,386 336,422 346,456 C332,462 316,464 304,458 C306,424 308,386 312,350 Z"
              fill="#421D13"
              opacity="0.72"
            />
            {/* Delicate bridge line detail */}
            <path
              d="M300,378 L302,394 M314,384 L318,402"
              stroke="#2C120B"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Hand-inked nostrils & curved nose wing strokes (matching reference) */}
            <path
              d="M276,462 C278,452 284,446 290,444"
              fill="none"
              stroke="#080406"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M352,424 C362,426 368,438 364,452"
              fill="none"
              stroke="#080406"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Left & Right nostrils */}
            <path
              d="M286,465 C289,457 298,456 303,461 C301,467 290,470 286,465 Z"
              fill="#070406"
            />
            <path
              d="M336,454 C340,446 352,445 358,451 C354,458 341,460 336,454 Z"
              fill="#070406"
            />
            {/* Small crisp downward tip shadow */}
            <polygon points="315,463 326,461 321,471" fill="#070406" />

            {/* Sculpted Borderless Comic Lips (Matching exact reference shapes & colors) */}
            <g>
              {/* Upper Lip deep plum-burgundy */}
              <path
                d="M280,556 C298,536 310,518 322,518 C329,518 334,527 340,527 C346,527 354,512 365,510 C376,508 386,522 396,534 C376,544 356,552 336,554 C316,556 298,556 280,556 Z"
                fill="#470A18"
              />

              {/* Lower Lip rich crimson base */}
              <path
                d="M283,556 C306,556 322,556 336,554 C356,552 376,543 394,534 C390,564 372,588 344,594 C314,598 292,580 283,556 Z"
                fill="#8F1629"
              />

              {/* Angular coral-red glossy highlight facet on left-center belly */}
              <path
                d="M294,562 C310,562 326,562 336,562 C333,576 320,584 306,580 C298,578 294,570 294,562 Z"
                fill="#D83847"
              />

              {/* Deep plum-black right-side lower lip shading */}
              <path
                d="M362,546 C376,542 386,538 393,535 C389,562 372,584 344,593 C356,582 364,566 362,546 Z"
                fill="#370610"
              />

              {/* Bold expressive center mouth line */}
              <path
                d="M280,556 C304,554 322,548 336,554 C352,548 372,538 396,534"
                fill="none"
                stroke="#0B0305"
                strokeWidth="3.8"
                strokeLinecap="round"
              />

              {/* Thick sweeping chin shadow stroke under lower lip */}
              <path
                d="M314,603 Q344,603 372,586"
                fill="none"
                stroke="#080305"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
            </g>
          </motion.g>
        </motion.g>

        {/* LAYER 5: Bangs & Deep Indigo Crown (Matching reference jagged shadows, streaks & forehead spikes) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : bangsX,
            y: reducedMotion ? staticZero : bangsY,
            rotateX: reducedMotion ? staticZero : headRotateX,
            rotateY: reducedMotion ? staticZero : headRotateY,
            rotateZ: reducedMotion ? staticZero : bangsRotateZ,
            transformOrigin: '320px 210px',
          }}
        >
          {/* Main deep indigo-purple hair mass (leaves thin purple backdrop strip on far left!) */}
          <path
            d="M24,-40 L608,-40 L592,226 L562,216 L544,185 L515,212 L475,205 L446,162 L428,210 L356,246 L316,272 L292,248 L244,268 L188,256 L142,228 L96,258 L54,244 L24,258 Z"
            fill="#190C3E"
          />

          {/* Tapered vertical lighter-purple hair streaks */}
          <path d="M58,-40 L84,-40 L82,222 L60,224 Z" fill="url(#hair-streak)" />
          <path d="M124,-40 L156,-40 L164,232 L134,230 Z" fill="url(#hair-streak)" />
          <path d="M214,-40 L248,-40 L242,250 L210,248 Z" fill="url(#hair-streak)" />
          <path d="M306,-40 L338,-40 L336,246 L304,248 Z" fill="url(#hair-streak)" />
          <path d="M402,-40 L432,-40 L424,210 L394,214 Z" fill="url(#hair-streak)" />
          <path d="M484,-40 L514,-40 L512,205 L482,208 Z" fill="url(#hair-streak)" />
          <path d="M552,-40 L578,-40 L576,204 L550,206 Z" fill="url(#hair-streak)" />

          {/* Jagged dark crown shadow mountains across mid-hair (iconic look from reference) */}
          <polygon
            points="24,188 94,122 152,188 228,116 292,182 372,110 448,176 522,102 595,168 592,228 24,258"
            fill="#09031C"
            opacity="0.88"
          />

          {/* Crisp black hand-inked bangs spikes hanging onto forehead & right temple */}
          <path
            d="M24,254 L56,242 L74,215 L96,258 L142,228 L188,256 L244,268 L280,236 L308,284 L322,258 L358,244 L428,210 L446,158 L466,214 L515,212 L544,185 L562,216 L592,226"
            fill="none"
            stroke="#05020A"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Prominent curved black spike right over center-left bridge & right temple */}
          <path d="M294,230 L312,288 L322,244 Z" fill="#05020A" />
          <path d="M438,144 L466,218 L450,208 Z" fill="#05020A" />
          <path d="M546,166 L584,216 L556,212 Z" fill="#05020A" />
        </motion.g>

        {/* LAYER 6: Giant Asymmetrical Octagonal Sunglasses + Monster Reflections */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : glassesX,
            y: reducedMotion ? staticZero : glassesY,
            rotateX: reducedMotion ? staticZero : glassesRotateX,
            rotateY: reducedMotion ? staticZero : glassesRotateY,
            rotateZ: reducedMotion ? staticZero : glassesRotateZ,
            transformOrigin: '310px 330px',
          }}
        >
          {/* Small teal nose bridge tucked cleanly between lenses */}
          <polygon
            points="275,334 296,312 314,322 290,348"
            fill="#437887"
          />

          {/* ================= LEFT LENS ================= */}
          {/* Thick asymmetrical outer dark frame */}
          <polygon
            points="4,326 68,238 206,244 286,342 232,468 112,494 18,408"
            fill="#17171B"
            stroke="#0E0E12"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polyline
            points="14,328 74,248 202,254 272,344"
            fill="none"
            stroke="#32383F"
            strokeWidth="1.8"
          />

          <g clipPath="url(#left-lens-clip)">
            <rect x="0" y="230" width="300" height="270" fill="url(#left-lens-grad)" />

            {/* Diagonal dark/light interior glass bands */}
            <g opacity="0.24">
              <polygon points="-10,335 300,260 300,295 -10,370" fill="#9ED3E1" />
              <polygon points="-10,410 300,335 300,355 -10,430" fill="#10252E" />
            </g>

            {/* Reflected Mummy & Dracula with counter-parallax */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : reflectionX,
                y: reducedMotion ? staticZero : reflectionY,
              }}
            >
              {/* --- MUMMY (Tilted left, curved smile line + 2 white buck teeth!) --- */}
              <g transform="translate(106, 355) rotate(-16)">
                {/* Mummy head */}
                <rect
                  x="-72"
                  y="-102"
                  width="126"
                  height="172"
                  rx="22"
                  fill="#9BC2D2"
                />
                {/* Left shaded edge */}
                <path
                  d="M-72,-80 L-72,48 C-72,62 -62,70 -48,70 L-34,70 L-34,-102 L-50,-102 C-62,-102 -72,-92 -72,-80 Z"
                  fill="#7DA5B8"
                />
                {/* Overlapping bandage folds & crisp horizontal ink lines */}
                <path
                  d="M-72,-66 L54,-82 L54,-56 L-72,-40 Z"
                  fill="#B4D4E1"
                />
                <path
                  d="M-72,-12 L54,-26 L54,-4 L-72,10 Z"
                  fill="#87AFC0"
                />
                <path
                  d="M-72,30 L54,18 L54,42 L-72,54 Z"
                  fill="#B4D4E1"
                />
                <g stroke="#182128" strokeWidth="1.8" opacity="0.85">
                  <line x1="-72" y1="-64" x2="54" y2="-80" />
                  <line x1="-72" y1="-38" x2="54" y2="-54" />
                  <line x1="-72" y1="10" x2="54" y2="-4" />
                  <line x1="-72" y1="32" x2="54" y2="18" />
                </g>
                {/* Big tilted solid black oval eyes */}
                <ellipse cx="-24" cy="-32" rx="14" ry="22" fill="#0D1014" />
                <ellipse cx="16" cy="-36" rx="14" ry="22" fill="#0D1014" />
                {/* Short angled brows */}
                <path
                  d="M4,-66 L34,-70"
                  stroke="#0D1014"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Iconic thin curved smile line with 2 white teeth hanging below */}
                <path
                  d="M-38,14 Q-4,36 32,8"
                  fill="none"
                  stroke="#0D1014"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path d="M-24,20 L-12,24 L-12,35 L-24,31 Z" fill="#FFFFFF" />
                <path d="M12,18 L24,13 L24,24 L12,29 Z" fill="#FFFFFF" />
              </g>

              {/* --- DRACULA (Bottom-right of left lens, sharp brows + white eyes + cape) --- */}
              <g transform="translate(206, 424) rotate(-14)">
                {/* Black high cape shoulder */}
                <path
                  d="M-86,42 L-54,-36 L52,-36 L82,42 L68,96 L-72,96 Z"
                  fill="#0E1115"
                />
                {/* White shirt V & tie */}
                <polygon points="-14,34 14,34 0,62" fill="#E3F2F7" />
                {/* Sharp pale blue angular face */}
                <path
                  d="M-36,-46 L40,-46 L34,20 L0,46 L-30,20 Z"
                  fill="#96BDD1"
                />
                <path d="M-36,-46 L-6,-46 L-12,34 L-30,20 Z" fill="#6993A8" />
                {/* Pointy left ear */}
                <path
                  d="M-34,-20 L-54,-32 L-40,0 Z"
                  fill="#96BDD1"
                  stroke="#0E1115"
                  strokeWidth="2"
                />
                {/* Swept dark hair with widow's peak */}
                <path
                  d="M-42,-44 C-38,-72 -16,-78 4,-76 C24,-74 42,-64 44,-42 L20,-50 L4,-28 L-14,-52 Z"
                  fill="#101419"
                />
                {/* Fierce slanted V eyebrows */}
                <path d="M-26,-32 L-4,-17 L-9,-11 L-30,-24 Z" fill="#0A0D10" />
                <path d="M32,-28 L10,-15 L15,-9 L36,-20 Z" fill="#0A0D10" />
                {/* White eyes with sharp pupils */}
                <ellipse cx="-14" cy="-14" rx="7" ry="9" fill="#FFFFFF" />
                <circle cx="-12" cy="-13" r="4" fill="#0A0D10" />
                <ellipse cx="18" cy="-13" rx="7" ry="9" fill="#FFFFFF" />
                <circle cx="17" cy="-12" r="4" fill="#0A0D10" />
                {/* Angular nose stroke */}
                <path
                  d="M2,-12 L8,8 L-3,12"
                  fill="none"
                  stroke="#0E1115"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Smirk with tiny fangs */}
                <path
                  d="M-14,22 Q2,18 18,22"
                  fill="none"
                  stroke="#0E1115"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <polygon points="-11,22 -5,21 -8,29" fill="#FFFFFF" />
                <polygon points="8,21 14,22 11,29" fill="#FFFFFF" />
              </g>
            </motion.g>

            {/* Diagonal specular glass glare streaks */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : sheenX,
                y: reducedMotion ? staticZero : sheenY,
              }}
              opacity="0.22"
            >
              <polygon points="26,235 72,235 -12,485 -58,485" fill="#D5F1F8" />
              <polygon points="94,235 112,235 28,485 10,485" fill="#D5F1F8" />
              <polygon points="184,235 232,235 148,485 100,485" fill="#BEE7F2" opacity="0.55" />
            </motion.g>
          </g>

          {/* ================= RIGHT LENS ================= */}
          {/* Thick asymmetrical outer dark frame */}
          <polygon
            points="300,322 380,206 518,176 616,248 586,386 456,442 338,434"
            fill="#17171B"
            stroke="#0E0E12"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polyline
            points="310,322 386,218 514,188 604,252"
            fill="none"
            stroke="#32383F"
            strokeWidth="1.8"
          />

          <g clipPath="url(#right-lens-clip)">
            <rect x="295" y="170" width="330" height="280" fill="url(#right-lens-grad)" />

            {/* Diagonal dark/light interior glass bands */}
            <g opacity="0.22">
              <polygon points="295,280 630,210 630,240 295,310" fill="#9ED3E1" />
              <polygon points="295,360 630,295 630,315 295,380" fill="#10252E" />
            </g>

            {/* Reflected Frankenstein's Monster with counter-parallax */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : reflectionX,
                y: reducedMotion ? staticZero : reflectionY,
              }}
            >
              <g transform="translate(468, 326) rotate(-14)">
                {/* Dark jacket/neck shadow behind */}
                <path
                  d="M-96,74 L-72,18 L76,18 L100,78 L100,136 L-96,136 Z"
                  fill="#0E1318"
                />
                {/* Boxy pale blue-grey head */}
                <path
                  d="M-62,-98 L68,-98 L72,48 L30,78 L-50,66 Z"
                  fill="#94BDD1"
                />
                {/* Left cheek shading */}
                <path d="M-62,-98 L-28,-98 L-26,70 L-50,66 Z" fill="#6B94A9" />
                {/* Prominent rounded ear */}
                <path
                  d="M66,-28 C94,-36 106,-16 98,14 C92,38 72,44 62,32 Z"
                  fill="#94BDD1"
                  stroke="#0F1419"
                  strokeWidth="2.8"
                />
                <path
                  d="M74,-12 C84,-15 88,-2 82,12 C78,20 70,18 68,12"
                  fill="none"
                  stroke="#0F1419"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Jagged flat-top black hair */}
                <path
                  d="M-74,-96 L-64,-126 L74,-120 L76,-78 L46,-88 L36,-66 L26,-84 L10,-64 L-4,-82 L-22,-64 L-38,-84 L-58,-68 Z"
                  fill="#0A0D12"
                />
                {/* Forehead XXXX stitch scar */}
                <g stroke="#141A20" strokeWidth="2" strokeLinecap="round">
                  <line x1="-2" y1="-58" x2="40" y2="-62" />
                  <line x1="2" y1="-64" x2="10" y2="-52" />
                  <line x1="10" y1="-64" x2="2" y2="-52" />
                  <line x1="15" y1="-65" x2="23" y2="-53" />
                  <line x1="23" y1="-65" x2="15" y2="-53" />
                  <line x1="28" y1="-66" x2="36" y2="-54" />
                  <line x1="36" y1="-66" x2="28" y2="-54" />
                </g>
                {/* Massive heavy dark brow bar jutting out */}
                <path
                  d="M-82,-34 L56,-38 L52,-18 L-80,-14 Z"
                  fill="#241315"
                />
                {/* Tired golden-amber eyes */}
                <path
                  d="M-46,-16 L-11,-18 C-11,5 -46,7 -46,-16 Z"
                  fill="#DDA636"
                  stroke="#0F1419"
                  strokeWidth="2.6"
                />
                <circle cx="-28" cy="-9" r="4" fill="#0F1419" />
                <path
                  d="M6,-19 L45,-21 C45,4 6,6 6,-19 Z"
                  fill="#DDA636"
                  stroke="#0F1419"
                  strokeWidth="2.6"
                />
                <circle cx="25" cy="-10" r="4" fill="#0F1419" />
                {/* Double under-eye wrinkle bags */}
                <path
                  d="M-44,8 Q-28,15 -12,7 M-40,16 Q-26,21 -14,15"
                  fill="none"
                  stroke="#0F1419"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M10,7 Q28,15 44,6 M14,15 Q28,21 40,14"
                  fill="none"
                  stroke="#0F1419"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Long angular nose */}
                <path
                  d="M-11,-16 L-20,28 L10,30 L4,-16"
                  fill="#7DA5BA"
                  stroke="#0F1419"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                {/* Shadowed mouth + big white buck tooth */}
                <path d="M-36,44 L36,36 L40,68 L-32,74 Z" fill="#0E1217" />
                <rect x="-12" y="42" width="17" height="17" fill="#FFFFFF" />
                <rect x="15" y="55" width="15" height="15" fill="#FFFFFF" />
              </g>
            </motion.g>

            {/* Diagonal specular glass glare streaks */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : sheenX,
                y: reducedMotion ? staticZero : sheenY,
              }}
              opacity="0.22"
            >
              <polygon points="348,175 398,175 316,440 266,440" fill="#D5F1F8" />
              <polygon points="418,175 436,175 354,440 336,440" fill="#D5F1F8" />
              <polygon points="528,175 576,175 494,440 446,440" fill="#BEE7F2" opacity="0.52" />
            </motion.g>
          </g>
        </motion.g>
      </svg>
    </div>
  );
};
