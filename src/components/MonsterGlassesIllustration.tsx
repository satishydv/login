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

  // Torso stays grounded at the bottom
  const torsoX = useTransform(smoothX, [-1, 1], [-3, 3]);
  const torsoY = useTransform(smoothY, [-1, 1], [-1.5, 1.5]);

  // Back hair & neck move slightly less than head for 2.5D parallax
  const backHairX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const backHairY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const backHairRotate = useTransform(smoothX, [-1, 1], [-2, 2]);

  const neckX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const neckY = useTransform(smoothY, [-1, 1], [-5, 5]);

  // Main Head / Face group
  const headX = useTransform(smoothX, [-1, 1], [-22, 24]);
  const headY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const headRotateY = useTransform(smoothX, [-1, 1], [-13, 14]);
  const headRotateX = useTransform(smoothY, [-1, 1], [10, -10]);
  const headRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 3.5 + x * y * 1.4
  );

  // Nose & lips subtle parallax proud of cheek plane
  const featuresX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const featuresY = useTransform(smoothY, [-1, 1], [-3, 3]);

  // Bangs follow head + slight sway
  const bangsX = useTransform(smoothX, [-1, 1], [-25, 27]);
  const bangsY = useTransform(smoothY, [-1, 1], [-20, 20]);
  const bangsRotateZ = useTransform(smoothX, [-1, 1], [-3.8, 3.8]);

  // Sunglasses sit forward on the nose -> strongest parallax
  const glassesX = useTransform(smoothX, [-1, 1], [-32, 34]);
  const glassesY = useTransform(smoothY, [-1, 1], [-23, 23]);
  const glassesRotateY = useTransform(smoothX, [-1, 1], [-15, 16]);
  const glassesRotateX = useTransform(smoothY, [-1, 1], [11, -11]);
  const glassesRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 4.2 + x * y * 1.6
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
          'linear-gradient(158deg, #150D2B 0%, #241446 35%, #3E246B 70%, #5C3A8B 100%)',
        perspective: '950px',
      }}
    >
      {/* Subtle purple atmospheric glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8"
        style={{
          x: reducedMotion ? staticZero : bgX,
          y: reducedMotion ? staticZero : bgY,
          background:
            'radial-gradient(circle at 20% 88%, rgba(114, 72, 166, 0.42) 0%, rgba(26, 15, 50, 0) 58%)',
        }}
      />

      <svg
        viewBox="0 0 640 700"
        preserveAspectRatio="xMidYMid slice"
        className="relative w-full h-full block"
        role="img"
        aria-label="Stylized woman wearing sunglasses reflecting monsters that tracks your cursor"
      >
        <defs>
          {/* Left & Right inner lens clip paths */}
          <clipPath id="left-lens-clip">
            <polygon points="10,308 74,234 182,238 238,314 190,408 86,432 18,378" />
          </clipPath>
          <clipPath id="right-lens-clip">
            <polygon points="256,296 346,196 472,172 574,234 548,350 432,394 298,386" />
          </clipPath>

          {/* Teal lens glass gradients */}
          <linearGradient id="left-lens-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6595A2" />
            <stop offset="48%" stopColor="#396673" />
            <stop offset="100%" stopColor="#1F3B45" />
          </linearGradient>

          <linearGradient id="right-lens-grad" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#6C9BA8" />
            <stop offset="50%" stopColor="#386572" />
            <stop offset="100%" stopColor="#1D3843" />
          </linearGradient>

          {/* Curved hair highlight gradient */}
          <linearGradient id="hair-streak" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#322361" />
            <stop offset="58%" stopColor="#26194E" />
            <stop offset="100%" stopColor="#120B29" />
          </linearGradient>

          {/* Crisp warm left cheek rim highlight */}
          <linearGradient id="cheek-rim" x1="0%" y1="10%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#ED976A" />
            <stop offset="55%" stopColor="#E18155" />
            <stop offset="100%" stopColor="#C2643E" />
          </linearGradient>
        </defs>

        {/* LAYER 1: Back Hair (Framed neatly behind right cheek & crown, leaving left backdrop clear) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : backHairX,
            y: reducedMotion ? staticZero : backHairY,
            rotateZ: reducedMotion ? staticZero : backHairRotate,
            transformOrigin: '300px 260px',
          }}
        >
          <path
            d="M12,-40 L595,-40 L592,485 C572,535 510,565 445,575 L350,530 L120,380 L12,290 Z"
            fill="#07040F"
          />
          {/* Subtle indigo hair sheen on right side */}
          <path
            d="M522,220 C545,305 548,415 535,515 L566,505 C578,405 574,295 552,210 Z"
            fill="#1D133C"
            opacity="0.7"
          />
        </motion.g>

        {/* LAYER 2: Slender Neck & Jawline Cast Shadow */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : neckX,
            y: reducedMotion ? staticZero : neckY,
          }}
        >
          {/* Neck column */}
          <path
            d="M236,522 L428,478 L495,595 L268,668 Z"
            fill="#5E3021"
            stroke="#090507"
            strokeWidth="3.5"
          />
          {/* Left rim highlight on neck */}
          <path
            d="M242,545 C256,584 282,618 312,646 L274,660 C248,626 232,588 228,554 Z"
            fill="#DF8358"
            opacity="0.92"
          />
          {/* Crisp dark cast shadow under jaw */}
          <path
            d="M238,530 C295,568 370,545 430,475 L476,558 C412,608 338,620 278,582 Z"
            fill="#140908"
          />
        </motion.g>

        {/* LAYER 3: Black Turtleneck / Shoulder Silhouette (anchored) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : torsoX,
            y: reducedMotion ? staticZero : torsoY,
          }}
        >
          <path
            d="M175,715 C245,672 340,625 435,575 C512,535 585,512 655,504 L655,720 L175,720 Z"
            fill="#09070C"
          />
          <path
            d="M225,686 C322,638 425,582 540,536"
            fill="none"
            stroke="#1C1527"
            strokeWidth="2.5"
            opacity="0.65"
          />
        </motion.g>

        {/* LAYER 4: Main Head / Face (Sleek tapered jawline & sharp comic features) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : headX,
            y: reducedMotion ? staticZero : headY,
            rotateX: reducedMotion ? staticZero : headRotateX,
            rotateY: reducedMotion ? staticZero : headRotateY,
            rotateZ: reducedMotion ? staticZero : headRotateZ,
            transformOrigin: '275px 380px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Sleek tapered face silhouette */}
          <path
            d="M84,250 C76,348 88,438 122,494 C156,548 206,582 246,588 C286,592 358,554 404,492 C448,432 470,342 468,234 L398,170 L138,176 Z"
            fill="#703B28"
            stroke="#080406"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* Right cheek & jaw shadow */}
          <path
            d="M464,242 C468,342 444,430 400,492 C356,552 292,585 248,587 C292,554 342,502 374,434 C402,374 416,306 418,238 Z"
            fill="#3B1C13"
          />

          {/* Forehead cast shadow right under bangs */}
          <path
            d="M92,226 L462,216 L458,284 C412,260 342,264 275,286 C210,264 142,268 88,286 Z"
            fill="#4D2518"
            opacity="0.65"
          />

          {/* Warm cheek midtone glow */}
          <ellipse
            cx="196"
            cy="398"
            rx="54"
            ry="66"
            transform="rotate(-12 196 398)"
            fill="#884A34"
            opacity="0.45"
          />

          {/* Crisp thin warm peach-terracotta rim highlight along left jaw & chin */}
          <path
            d="M94,412 C104,468 134,518 172,550 C200,574 226,584 246,586 C218,570 186,538 160,498 C136,462 122,424 116,386 Z"
            fill="url(#cheek-rim)"
          />

          {/* Crisp outer jawline ink stroke */}
          <path
            d="M94,415 C106,482 146,542 196,570 C222,585 246,590 264,586 C318,576 376,534 412,480"
            fill="none"
            stroke="#080406"
            strokeWidth="4.8"
            strokeLinecap="round"
          />

          {/* Facial Features (Nose & Lips) */}
          <motion.g
            style={{
              x: reducedMotion ? staticZero : featuresX,
              y: reducedMotion ? staticZero : featuresY,
            }}
          >
            {/* Soft organic shadow along right side of nose bridge (no harsh triangles) */}
            <path
              d="M258,340 C268,364 276,388 282,410 C272,414 260,415 252,412 C254,390 254,364 258,340 Z"
              fill="#4A2216"
              opacity="0.58"
            />
            {/* Subtle warm highlight along nose tip */}
            <ellipse
              cx="241"
              cy="404"
              rx="10"
              ry="16"
              transform="rotate(-8 241 404)"
              fill="#945139"
              opacity="0.45"
            />

            {/* Hand-inked nostrils & delicate wing strokes */}
            <path
              d="M204,424 C205,414 212,408 220,409"
              fill="none"
              stroke="#090406"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M262,386 C272,386 284,394 288,408"
              fill="none"
              stroke="#090406"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Nostrils */}
            <path
              d="M214,425 C218,417 229,416 234,422 C233,427 220,430 214,425 Z"
              fill="#090406"
            />
            <path
              d="M260,416 C264,409 276,408 282,414 C279,420 266,422 260,416 Z"
              fill="#090406"
            />
            {/* Crisp horizontal under-tip ink shadow */}
            <path
              d="M235,427 Q248,430 259,422"
              fill="none"
              stroke="#090406"
              strokeWidth="4.2"
              strokeLinecap="round"
            />

            {/* Sharp Sculpted Editorial Comic Lips */}
            <g transform="translate(-8, -4)">
              {/* Upper Lip with crisp Cupid's bow */}
              <path
                d="M196,506 C214,492 228,476 240,476 C248,476 254,485 260,485 C266,485 274,473 284,472 C297,471 312,484 328,492 C308,500 284,506 260,506 C236,506 214,507 196,506 Z"
                fill="#4C0D1B"
              />
              {/* Subtle dark upper lip top edge accent */}
              <path
                d="M198,505 C216,491 230,477 241,477 C248,477 254,485 260,485 C266,485 274,474 284,473 C296,472 310,483 325,491"
                fill="none"
                stroke="#18050A"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Lower Lip base crimson */}
              <path
                d="M199,506 C224,506 244,507 260,506 C282,506 306,499 326,492 C320,522 298,542 268,544 C236,546 210,530 199,506 Z"
                fill="#9E1A2D"
              />

              {/* Sharp faceted glossy highlight on left-center of lower lip */}
              <path
                d="M214,513 C232,513 248,514 260,514 C256,530 242,538 226,534 C218,531 214,522 214,513 Z"
                fill="#E24E5B"
              />

              {/* Deep right-side shadow on lower lip */}
              <path
                d="M282,504 C298,500 314,495 324,493 C318,516 302,534 278,541 C285,529 286,517 282,504 Z"
                fill="#4C0B17"
              />

              {/* Bold center mouth parting stroke */}
              <path
                d="M196,506 C224,506 246,510 260,510 C278,510 304,499 328,492"
                fill="none"
                stroke="#0B0406"
                strokeWidth="3.8"
                strokeLinecap="round"
              />

              {/* Lower lip outline accent */}
              <path
                d="M206,518 C218,536 240,545 268,544 C294,542 314,526 323,502"
                fill="none"
                stroke="#18050A"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Tapered chin cleft brush stroke under lip */}
              <path
                d="M238,554 Q264,554 286,545"
                fill="none"
                stroke="#0A0406"
                strokeWidth="6.2"
                strokeLinecap="round"
              />
            </g>
          </motion.g>
        </motion.g>

        {/* LAYER 5: Bangs Hair (Curved purple streaks + choppy fringe leaving forehead bridge visible) */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : bangsX,
            y: reducedMotion ? staticZero : bangsY,
            rotateX: reducedMotion ? staticZero : headRotateX,
            rotateY: reducedMotion ? staticZero : headRotateY,
            rotateZ: reducedMotion ? staticZero : bangsRotateZ,
            transformOrigin: '275px 220px',
          }}
        >
          {/* Main bangs silhouette — dips cleanly at sides while exposing warm brow/forehead V above bridge */}
          <path
            d="M12,-45 L568,-45 L568,242 L528,255 L514,194 L484,238 L442,226 L402,160 L382,225 L314,242 L264,252 L222,228 L175,244 L112,248 L74,202 L50,256 L12,272 Z"
            fill="#07040F"
          />

          {/* Natural gently curved vertical purple highlight streaks */}
          <path
            d="M52,-40 C58,45 64,135 62,212 L88,225 C92,145 86,50 80,-40 Z"
            fill="url(#hair-streak)"
          />
          <path
            d="M122,-40 C130,50 136,142 138,236 L168,236 C166,142 158,50 150,-40 Z"
            fill="url(#hair-streak)"
          />
          <path
            d="M204,-40 C212,55 218,145 218,224 L250,232 C248,148 242,55 234,-40 Z"
            fill="url(#hair-streak)"
          />
          <path
            d="M286,-40 C292,55 296,142 294,236 L326,232 C328,140 322,55 318,-40 Z"
            fill="url(#hair-streak)"
          />
          <path
            d="M372,-40 C376,50 378,136 374,218 L404,212 C408,132 406,48 402,-40 Z"
            fill="url(#hair-streak)"
          />
          <path
            d="M454,-40 C458,50 462,135 462,222 L494,226 C494,138 490,48 486,-40 Z"
            fill="url(#hair-streak)"
          />

          {/* Soft dark-indigo bangs tip accents (blended naturally, no floating boxes) */}
          <path
            d="M14,270 L50,256 L74,202 L112,248 L175,244 L222,228 L264,252 L314,242 L382,225 L402,160 L442,226 L484,238 L514,194 L528,255"
            fill="none"
            stroke="#06030C"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* LAYER 6: Sleek Octagonal Sunglasses + Monster Reflections */}
        <motion.g
          style={{
            x: reducedMotion ? staticZero : glassesX,
            y: reducedMotion ? staticZero : glassesY,
            rotateX: reducedMotion ? staticZero : glassesRotateX,
            rotateY: reducedMotion ? staticZero : glassesRotateY,
            rotateZ: reducedMotion ? staticZero : glassesRotateZ,
            transformOrigin: '275px 310px',
          }}
        >
          {/* Teal nose bridge */}
          <path
            d="M218,306 C232,292 248,287 264,290 L260,305 C246,304 234,308 225,318 Z"
            fill="#4D7E8B"
            stroke="#16161B"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />

          {/* ================= LEFT LENS ================= */}
          <polygon
            points="2,306 70,226 186,232 246,315 194,416 84,442 10,384"
            fill="#17171D"
            stroke="#0D0D12"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polyline
            points="10,308 74,234 182,238 238,314"
            fill="none"
            stroke="#3B4148"
            strokeWidth="2"
          />

          <g clipPath="url(#left-lens-clip)">
            <rect x="0" y="210" width="260" height="245" fill="url(#left-lens-grad)" />

            {/* Subtle background perspective lines inside glass */}
            <g opacity="0.18">
              <polygon points="0,310 260,266 260,288 0,332" fill="#A6D4E0" />
              <polygon points="0,372 260,328 260,340 0,384" fill="#11242B" />
            </g>

            {/* Reflected Mummy & Dracula */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : reflectionX,
                y: reducedMotion ? staticZero : reflectionY,
              }}
            >
              {/* --- MUMMY --- */}
              <g transform="translate(82, 316) rotate(-14)">
                <rect
                  x="-68"
                  y="-92"
                  width="114"
                  height="156"
                  rx="20"
                  fill="#9BC2D2"
                  stroke="#12181E"
                  strokeWidth="3"
                />
                <path
                  d="M-68,-72 L-68,44 C-68,56 -58,64 -46,64 L-36,64 L-36,-92 L-48,-92 C-60,-92 -68,-82 -68,-72 Z"
                  fill="#77A0B2"
                />
                {/* Overlapping bandages */}
                <path
                  d="M-67,-58 L46,-72 L46,-54 L-67,-40 Z"
                  fill="#B5D5E2"
                  stroke="#14191F"
                  strokeWidth="2.2"
                />
                <path
                  d="M-67,-14 L46,-26 L46,-8 L-67,4 Z"
                  fill="#85AEBF"
                  stroke="#14191F"
                  strokeWidth="2.2"
                />
                <path
                  d="M-67,24 L46,12 L46,32 L-67,44 Z"
                  fill="#B5D5E2"
                  stroke="#14191F"
                  strokeWidth="2.2"
                />
                {/* Oval eyes */}
                <ellipse cx="-24" cy="-28" rx="12" ry="18" fill="#13181D" />
                <ellipse cx="14" cy="-31" rx="12" ry="18" fill="#13181D" />
                {/* Arched brow */}
                <path
                  d="M4,-60 Q18,-68 32,-58"
                  fill="none"
                  stroke="#13181D"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                {/* Happy toothy smile */}
                <path
                  d="M-34,12 Q-4,34 28,8 L24,36 Q-4,54 -32,34 Z"
                  fill="#13181D"
                />
                <path d="M-26,16 L-12,20 L-12,30 L-26,26 Z" fill="#FFFFFF" />
                <path d="M10,18 L24,13 L24,24 L10,28 Z" fill="#FFFFFF" />
              </g>

              {/* --- DRACULA --- */}
              <g transform="translate(172, 384) rotate(-17)">
                {/* Black collar & white shirt V */}
                <path
                  d="M-78,34 L-50,-32 L48,-32 L76,34 L62,88 L-64,88 Z"
                  fill="#101419"
                />
                <polygon points="-14,32 14,32 0,58" fill="#D9ECF3" />
                {/* Chiseled face */}
                <path
                  d="M-36,-44 L40,-44 L33,22 L0,48 L-31,22 Z"
                  fill="#9DC4D6"
                  stroke="#101419"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <path d="M-36,-44 L-6,-44 L-12,36 L-31,22 Z" fill="#6E97AC" />
                {/* Pointy ear */}
                <path
                  d="M-34,-20 L-52,-32 L-40,-2 Z"
                  fill="#9DC4D6"
                  stroke="#101419"
                  strokeWidth="2.2"
                />
                {/* Slicked-back hair with widow's peak */}
                <path
                  d="M-42,-42 C-38,-72 -16,-78 4,-76 C24,-74 42,-64 44,-40 L20,-50 L4,-28 L-14,-52 Z"
                  fill="#0D1115"
                />
                {/* Angry slanted brows */}
                <path d="M-24,-30 L-4,-17 L-9,-12 L-28,-23 Z" fill="#0D1115" />
                <path d="M30,-28 L10,-15 L14,-10 L34,-21 Z" fill="#0D1115" />
                {/* Eyes */}
                <ellipse cx="-13" cy="-14" rx="6.5" ry="8.5" fill="#FFFFFF" />
                <circle cx="-11" cy="-13" r="3.6" fill="#0D1115" />
                <ellipse cx="18" cy="-13" rx="6.5" ry="8.5" fill="#FFFFFF" />
                <circle cx="17" cy="-12" r="3.6" fill="#0D1115" />
                {/* Nose */}
                <path
                  d="M3,-12 L7,7 L-4,11"
                  fill="none"
                  stroke="#101419"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Fangs */}
                <path d="M-16,20 Q2,13 20,20 L13,36 Q2,42 -11,36 Z" fill="#0D1115" />
                <polygon points="-13,20 -5,19 -9,30" fill="#FFFFFF" />
                <polygon points="9,19 17,20 13,30" fill="#FFFFFF" />
              </g>
            </motion.g>

            {/* Glass glare streaks */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : sheenX,
                y: reducedMotion ? staticZero : sheenY,
              }}
              opacity="0.2"
            >
              <polygon points="18,215 62,215 -14,445 -58,445" fill="#D7F2F9" />
              <polygon points="82,215 98,215 22,445 6,445" fill="#D7F2F9" />
              <polygon points="172,215 218,215 142,445 96,445" fill="#BEE7F2" opacity="0.55" />
            </motion.g>
          </g>

          {/* ================= RIGHT LENS ================= */}
          <polygon
            points="248,296 342,188 474,162 584,230 556,358 434,402 290,394"
            fill="#17171D"
            stroke="#0D0D12"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polyline
            points="256,296 346,196 472,172 574,234"
            fill="none"
            stroke="#3B4148"
            strokeWidth="2"
          />

          <g clipPath="url(#right-lens-clip)">
            <rect x="240" y="155" width="355" height="260" fill="url(#right-lens-grad)" />

            {/* Subtle background perspective lines */}
            <g opacity="0.18">
              <polygon points="240,262 600,214 600,234 240,282" fill="#A6D4E0" />
              <polygon points="240,336 600,296 600,308 240,348" fill="#11242B" />
            </g>

            {/* Reflected Frankenstein's Monster */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : reflectionX,
                y: reducedMotion ? staticZero : reflectionY,
              }}
            >
              <g transform="translate(422, 304) rotate(-11)">
                <path
                  d="M-88,68 L-68,18 L72,18 L94,76 L94,128 L-88,128 Z"
                  fill="#12171B"
                />
                {/* Boxy head */}
                <path
                  d="M-58,-92 L64,-92 L68,46 L28,74 L-48,62 Z"
                  fill="#96BDD1"
                  stroke="#11161B"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                {/* Left cheek shadow */}
                <path d="M-58,-92 L-26,-92 L-24,65 L-48,62 Z" fill="#6B93A8" />
                {/* Rounded ear */}
                <path
                  d="M62,-26 C88,-34 98,-16 92,12 C86,36 66,42 58,30 Z"
                  fill="#96BDD1"
                  stroke="#11161B"
                  strokeWidth="3"
                />
                <path
                  d="M70,-12 C80,-15 84,-2 78,11 C74,18 68,16 66,11"
                  fill="none"
                  stroke="#11161B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Flat-top hair */}
                <path
                  d="M-68,-90 L-58,-118 L70,-112 L72,-74 L44,-82 L34,-62 L24,-78 L10,-60 L-4,-76 L-20,-60 L-34,-78 L-52,-64 Z"
                  fill="#0E1216"
                />
                {/* Forehead XXXX stitches */}
                <g stroke="#14191F" strokeWidth="2" strokeLinecap="round">
                  <line x1="-2" y1="-55" x2="38" y2="-59" />
                  <line x1="2" y1="-61" x2="9" y2="-49" />
                  <line x1="9" y1="-61" x2="2" y2="-49" />
                  <line x1="14" y1="-62" x2="21" y2="-50" />
                  <line x1="21" y1="-62" x2="14" y2="-50" />
                  <line x1="26" y1="-63" x2="33" y2="-51" />
                  <line x1="33" y1="-63" x2="26" y2="-51" />
                </g>
                {/* Heavy brow bar */}
                <path d="M-70,-32 L50,-36 L46,-19 L-68,-15 Z" fill="#1C1417" />
                {/* Tired yellow eyes */}
                <path
                  d="M-44,-15 L-11,-17 C-11,4 -44,6 -44,-15 Z"
                  fill="#DDA838"
                  stroke="#11161B"
                  strokeWidth="2.8"
                />
                <circle cx="-27" cy="-9" r="4" fill="#11161B" />
                <path
                  d="M6,-18 L43,-20 C43,3 6,5 6,-18 Z"
                  fill="#DDA838"
                  stroke="#11161B"
                  strokeWidth="2.8"
                />
                <circle cx="24" cy="-10" r="4" fill="#11161B" />
                {/* Under-eye lines */}
                <path
                  d="M-40,7 Q-26,13 -12,6"
                  fill="none"
                  stroke="#11161B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M10,6 Q26,13 40,5"
                  fill="none"
                  stroke="#11161B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Boxy nose */}
                <path
                  d="M-11,-15 L-20,26 L9,28 L4,-15"
                  fill="#7DA5BA"
                  stroke="#11161B"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                {/* Mouth & blocky teeth */}
                <path d="M-35,42 L34,34 L37,64 L-31,70 Z" fill="#11151A" />
                <rect x="-11" y="40" width="15" height="15" fill="#FFFFFF" />
                <rect x="13" y="51" width="15" height="15" fill="#FFFFFF" />
              </g>
            </motion.g>

            {/* Glass glare streaks */}
            <motion.g
              style={{
                x: reducedMotion ? staticZero : sheenX,
                y: reducedMotion ? staticZero : sheenY,
              }}
              opacity="0.2"
            >
              <polygon points="305,160 352,160 274,415 227,415" fill="#D7F2F9" />
              <polygon points="370,160 388,160 310,415 292,415" fill="#D7F2F9" />
              <polygon points="482,160 530,160 452,415 404,415" fill="#BEE7F2" opacity="0.5" />
            </motion.g>
          </g>
        </motion.g>
      </svg>
    </div>
  );
};
