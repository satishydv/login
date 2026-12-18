import React, { useState } from 'react';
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

const PORTRAIT_IMAGE_SRC = '/src/assets/images/lady_portrait_base_1797568454710.jpg';

export const MonsterGlassesIllustration: React.FC<MonsterGlassesIllustrationProps> = ({
  cursorX,
  cursorY,
  reducedMotion = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  const smoothX = useSpring(cursorX, SPRING_CONFIG);
  const smoothY = useSpring(cursorY, SPRING_CONFIG);

  // Portrait base 2.5D head-tracking transforms
  const headX = useTransform(smoothX, [-1, 1], [-22, 24]);
  const headY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const headRotateY = useTransform(smoothX, [-1, 1], [-13, 14]);
  const headRotateX = useTransform(smoothY, [-1, 1], [10, -10]);
  const headRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 3.5 + x * y * 1.4
  );

  // Sunglasses sit forward in Z space -> stronger parallax than portrait face
  const glassesX = useTransform(smoothX, [-1, 1], [-32, 34]);
  const glassesY = useTransform(smoothY, [-1, 1], [-24, 24]);
  const glassesRotateY = useTransform(smoothX, [-1, 1], [-15, 16]);
  const glassesRotateX = useTransform(smoothY, [-1, 1], [11.5, -11.5]);
  const glassesRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 4.2 + x * y * 1.6
  );

  // Monster reflections glide inside the lenses with counter-parallax
  const reflectionX = useTransform(smoothX, [-1, 1], [22, -22]);
  const reflectionY = useTransform(smoothY, [-1, 1], [17, -17]);

  // Specular glass glare streaks sweep across the lens surface
  const sheenX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const sheenY = useTransform(smoothY, [-1, 1], [-15, 15]);

  const staticZero = 0;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none flex items-center justify-center"
      style={{
        background:
          'linear-gradient(155deg, #160C33 0%, #26144C 36%, #412570 72%, #5C3A8D 100%)',
        perspective: '950px',
      }}
    >
      {/* Full-bleed stage where object-cover img and xMidYMid slice SVG share exact 1:1 framing */}
      <div
        className="relative w-full h-full"
        style={{ transform: 'scale(1.09)' }}
      >
          {/* LAYER 1: Generated Comic-Vector Portrait Base (2.5D Cursor Tracking) */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{
              x: reducedMotion ? staticZero : headX,
              y: reducedMotion ? staticZero : headY,
              rotateX: reducedMotion ? staticZero : headRotateX,
              rotateY: reducedMotion ? staticZero : headRotateY,
              rotateZ: reducedMotion ? staticZero : headRotateZ,
              transformOrigin: '48% 58%',
              transformStyle: 'preserve-3d',
            }}
          >
            {!imageFailed ? (
              <img
                src={PORTRAIT_IMAGE_SRC}
                alt="Stylized woman portrait tracking cursor"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                draggable={false}
                className="w-full h-full object-cover block pointer-events-none"
              />
            ) : (
              <div
                aria-hidden="true"
                className="w-full h-full"
                style={{
                  background:
                    'radial-gradient(circle at 46% 54%, #6C3927 0%, #241446 58%, #160C33 100%)',
                }}
              />
            )}
          </motion.div>

          {/* LAYER 2: Interactive Octagonal Sunglasses + Monster Reflections Overlay */}
          <motion.div
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{
              x: reducedMotion ? staticZero : glassesX,
              y: reducedMotion ? staticZero : glassesY,
              rotateX: reducedMotion ? staticZero : glassesRotateX,
              rotateY: reducedMotion ? staticZero : glassesRotateY,
              rotateZ: reducedMotion ? staticZero : glassesRotateZ,
              transformOrigin: '48% 46%',
              transformStyle: 'preserve-3d',
              filter: 'drop-shadow(0px 10px 14px rgba(10, 4, 18, 0.45))',
            }}
          >
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full block"
              role="img"
              aria-label="Octagonal sunglasses reflecting Mummy, Dracula, and Frankenstein"
            >
              <defs>
                {/* Exact inner lens clip paths */}
                <clipPath id="hybrid-left-lens-clip">
                  <polygon points="32,468 122,354 322,362 424,478 348,608 178,636 48,550" />
                </clipPath>
                <clipPath id="hybrid-right-lens-clip">
                  <polygon points="484,442 602,306 798,266 936,352 894,514 714,580 538,574" />
                </clipPath>

                {/* Teal glass gradients */}
                <linearGradient id="hybrid-left-lens-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6597A5" />
                  <stop offset="50%" stopColor="#356270" />
                  <stop offset="100%" stopColor="#1B3641" />
                </linearGradient>

                <linearGradient id="hybrid-right-lens-grad" x1="15%" y1="0%" x2="85%" y2="100%">
                  <stop offset="0%" stopColor="#6C9CA9" />
                  <stop offset="52%" stopColor="#34606E" />
                  <stop offset="100%" stopColor="#19343F" />
                </linearGradient>
              </defs>

              {/* Teal nose bridge */}
              <polygon
                points="426,464 462,434 490,448 450,486"
                fill="#447988"
              />

              {/* ================= LEFT LENS ================= */}
              <polygon
                points="16,466 112,338 332,346 444,476 362,626 172,656 34,558"
                fill="#17171B"
                stroke="#0D0D11"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <polyline
                points="32,468 122,354 322,362 424,478"
                fill="none"
                stroke="#373D44"
                strokeWidth="2.5"
              />

              <g clipPath="url(#hybrid-left-lens-clip)">
                <rect x="0" y="330" width="460" height="330" fill="url(#hybrid-left-lens-grad)" />

                {/* Subtle glass perspective bands */}
                <g opacity="0.22">
                  <polygon points="-10,475 460,370 460,418 -10,522" fill="#9ED3E1" />
                  <polygon points="-10,575 460,470 460,498 -10,602" fill="#10252E" />
                </g>

                {/* Reflected Mummy & Dracula with counter-parallax */}
                <motion.g
                  style={{
                    x: reducedMotion ? staticZero : reflectionX,
                    y: reducedMotion ? staticZero : reflectionY,
                  }}
                >
                  {/* --- MUMMY --- */}
                  <g transform="translate(174, 496) rotate(-16)">
                    <rect
                      x="-106"
                      y="-148"
                      width="186"
                      height="252"
                      rx="32"
                      fill="#9BC2D2"
                    />
                    <path
                      d="M-106,-116 L-106,72 C-106,92 -90,104 -70,104 L-50,104 L-50,-148 L-74,-148 C-92,-148 -106,-134 -106,-116 Z"
                      fill="#7DA5B8"
                    />
                    {/* Bandage wrap folds */}
                    <path d="M-106,-96 L80,-120 L80,-82 L-106,-58 Z" fill="#B4D4E1" />
                    <path d="M-106,-18 L80,-38 L80,-6 L-106,14 Z" fill="#87AFC0" />
                    <path d="M-106,44 L80,26 L80,62 L-106,80 Z" fill="#B4D4E1" />
                    <g stroke="#182128" strokeWidth="2.6" opacity="0.85">
                      <line x1="-106" y1="-94" x2="80" y2="-118" />
                      <line x1="-106" y1="-56" x2="80" y2="-80" />
                      <line x1="-106" y1="14" x2="80" y2="-6" />
                      <line x1="-106" y1="46" x2="80" y2="26" />
                    </g>
                    {/* Tilted solid black oval eyes */}
                    <ellipse cx="-35" cy="-46" rx="20" ry="32" fill="#0D1014" />
                    <ellipse cx="24" cy="-52" rx="20" ry="32" fill="#0D1014" />
                    {/* Short angled brow */}
                    <path
                      d="M6,-96 L50,-102"
                      stroke="#0D1014"
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    {/* Thin curved smile line + 2 white teeth */}
                    <path
                      d="M-56,22 Q-6,54 46,12"
                      fill="none"
                      stroke="#0D1014"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                    />
                    <path d="M-36,30 L-18,36 L-18,52 L-36,46 Z" fill="#FFFFFF" />
                    <path d="M18,26 L36,19 L36,35 L18,42 Z" fill="#FFFFFF" />
                  </g>

                  {/* --- DRACULA --- */}
                  <g transform="translate(324, 594) rotate(-14)">
                    {/* Black high collar cape */}
                    <path
                      d="M-126,62 L-78,-52 L76,-52 L120,62 L98,142 L-104,142 Z"
                      fill="#0E1115"
                    />
                    <polygon points="-20,50 20,50 0,92" fill="#E3F2F7" />
                    {/* Angular pale blue face */}
                    <path
                      d="M-54,-68 L58,-68 L50,30 L0,68 L-44,30 Z"
                      fill="#96BDD1"
                    />
                    <path d="M-54,-68 L-8,-68 L-18,50 L-44,30 Z" fill="#6993A8" />
                    {/* Pointy ear */}
                    <path
                      d="M-50,-30 L-78,-48 L-58,0 Z"
                      fill="#96BDD1"
                      stroke="#0E1115"
                      strokeWidth="3"
                    />
                    {/* Swept black hair with widow's peak */}
                    <path
                      d="M-62,-64 C-56,-106 -24,-114 6,-112 C36,-110 62,-94 64,-62 L30,-74 L6,-42 L-20,-76 Z"
                      fill="#101419"
                    />
                    {/* Fierce slanted V eyebrows */}
                    <path d="M-38,-48 L-6,-26 L-14,-16 L-44,-36 Z" fill="#0A0D10" />
                    <path d="M46,-42 L14,-22 L22,-14 L52,-30 Z" fill="#0A0D10" />
                    {/* White eyes with dark pupils */}
                    <ellipse cx="-20" cy="-20" rx="10" ry="13" fill="#FFFFFF" />
                    <circle cx="-18" cy="-19" r="5.5" fill="#0A0D10" />
                    <ellipse cx="26" cy="-19" rx="10" ry="13" fill="#FFFFFF" />
                    <circle cx="25" cy="-18" r="5.5" fill="#0A0D10" />
                    {/* Nose line */}
                    <path
                      d="M3,-18 L12,12 L-4,18"
                      fill="none"
                      stroke="#0E1115"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Smirk + fangs */}
                    <path
                      d="M-20,32 Q3,26 26,32"
                      fill="none"
                      stroke="#0E1115"
                      strokeWidth="3.6"
                      strokeLinecap="round"
                    />
                    <polygon points="-16,32 -7,31 -12,43" fill="#FFFFFF" />
                    <polygon points="12,31 21,32 16,43" fill="#FFFFFF" />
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
                  <polygon points="44,340 112,340 -14,680 -82,680" fill="#D5F1F8" />
                  <polygon points="142,340 168,340 42,680 16,680" fill="#D5F1F8" />
                  <polygon points="274,340 344,340 218,680 148,680" fill="#BEE7F2" opacity="0.55" />
                </motion.g>
              </g>

              {/* ================= RIGHT LENS ================= */}
              <polygon
                points="468,442 592,288 804,248 954,348 910,532 714,600 526,592"
                fill="#17171B"
                stroke="#0D0D11"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <polyline
                points="484,442 602,306 798,266 936,352"
                fill="none"
                stroke="#373D44"
                strokeWidth="2.5"
              />

              <g clipPath="url(#hybrid-right-lens-clip)">
                <rect x="460" y="240" width="500" height="365" fill="url(#hybrid-right-lens-grad)" />

                {/* Subtle glass perspective bands */}
                <g opacity="0.22">
                  <polygon points="460,395 960,295 960,340 460,440" fill="#9ED3E1" />
                  <polygon points="460,505 960,415 960,445 460,535" fill="#10252E" />
                </g>

                {/* Reflected Frankenstein's Monster with counter-parallax */}
                <motion.g
                  style={{
                    x: reducedMotion ? staticZero : reflectionX,
                    y: reducedMotion ? staticZero : reflectionY,
                  }}
                >
                  <g transform="translate(730, 444) rotate(-14)">
                    <path
                      d="M-140,108 L-106,26 L112,26 L146,114 L146,198 L-140,198 Z"
                      fill="#0E1318"
                    />
                    {/* Boxy blue-grey head */}
                    <path
                      d="M-92,-144 L100,-144 L106,70 L44,114 L-74,96 Z"
                      fill="#94BDD1"
                    />
                    <path d="M-92,-144 L-42,-144 L-38,102 L-74,96 Z" fill="#6B94A9" />
                    {/* Prominent rounded ear */}
                    <path
                      d="M96,-42 C138,-54 156,-24 144,20 C134,56 106,64 90,46 Z"
                      fill="#94BDD1"
                      stroke="#0F1419"
                      strokeWidth="4"
                    />
                    <path
                      d="M108,-18 C124,-22 130,-4 120,18 C114,28 104,26 100,18"
                      fill="none"
                      stroke="#0F1419"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {/* Flat-top jagged black hair */}
                    <path
                      d="M-108,-140 L-94,-184 L108,-176 L112,-114 L68,-128 L52,-96 L38,-124 L14,-94 L-6,-120 L-32,-94 L-56,-124 L-84,-100 Z"
                      fill="#0A0D12"
                    />
                    {/* Forehead XXXX stitches */}
                    <g stroke="#141A20" strokeWidth="3" strokeLinecap="round">
                      <line x1="-3" y1="-84" x2="58" y2="-90" />
                      <line x1="3" y1="-94" x2="14" y2="-76" />
                      <line x1="14" y1="-94" x2="3" y2="-76" />
                      <line x1="22" y1="-95" x2="33" y2="-77" />
                      <line x1="33" y1="-95" x2="22" y2="-77" />
                      <line x1="41" y1="-96" x2="52" y2="-78" />
                      <line x1="52" y1="-96" x2="41" y2="-78" />
                    </g>
                    {/* Heavy dark brow bar */}
                    <path
                      d="M-120,-50 L82,-56 L76,-26 L-116,-20 Z"
                      fill="#241315"
                    />
                    {/* Tired golden-amber eyes */}
                    <path
                      d="M-68,-24 L-16,-26 C-16,8 -68,10 -68,-24 Z"
                      fill="#DDA636"
                      stroke="#0F1419"
                      strokeWidth="3.8"
                    />
                    <circle cx="-41" cy="-13" r="6" fill="#0F1419" />
                    <path
                      d="M9,-28 L66,-30 C66,6 9,8 9,-28 Z"
                      fill="#DDA636"
                      stroke="#0F1419"
                      strokeWidth="3.8"
                    />
                    <circle cx="37" cy="-15" r="6" fill="#0F1419" />
                    {/* Under-eye wrinkle bags */}
                    <path
                      d="M-64,12 Q-41,22 -18,10 M-58,24 Q-38,31 -20,22"
                      fill="none"
                      stroke="#0F1419"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15,10 Q41,22 64,9 M20,22 Q41,31 58,21"
                      fill="none"
                      stroke="#0F1419"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Long angular nose */}
                    <path
                      d="M-16,-24 L-30,42 L15,44 L6,-24"
                      fill="#7DA5BA"
                      stroke="#0F1419"
                      strokeWidth="3.8"
                      strokeLinejoin="round"
                    />
                    {/* Mouth & buck teeth */}
                    <path d="M-54,64 L52,52 L58,100 L-48,108 Z" fill="#0E1217" />
                    <rect x="-18" y="61" width="25" height="25" fill="#FFFFFF" />
                    <rect x="22" y="80" width="22" height="22" fill="#FFFFFF" />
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
                  <polygon points="544,250 618,250 496,610 422,610" fill="#D5F1F8" />
                  <polygon points="646,250 674,250 552,610 524,610" fill="#D5F1F8" />
                  <polygon points="808,250 878,250 756,610 686,610" fill="#BEE7F2" opacity="0.52" />
                </motion.g>
              </g>
            </svg>
          </motion.div>
        </div>
      </div>
    );
  };
