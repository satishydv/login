import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

export type CharacterState =
  | 'idle'
  | 'email_error'
  | 'password_focus'
  | 'password_error'
  | 'success';

interface MonsterGlassesIllustrationProps {
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
  reducedMotion?: boolean;
  characterState?: CharacterState;
  errorPulse?: number;
}

const SPRING_CONFIG = {
  stiffness: 155,
  damping: 22,
  mass: 0.72,
};

const PORTRAIT_BASE_SRC = '/src/assets/images/lady_portrait_base_1797568454710.jpg';
const PORTRAIT_SMILE_SRC = '/src/assets/images/lady_portrait_smile_1797614373782.jpg';

const LEFT_LENS_IDLE_SRC = '/src/assets/images/left_lens_monsters_1797569042459.jpg';
const LEFT_LENS_PRIVACY_SRC = '/src/assets/images/left_lens_privacy_1797614372726.jpg';
const LEFT_LENS_SHRUG_SRC = '/src/assets/images/left_lens_shrug_1797614372680.jpg';

const RIGHT_LENS_IDLE_SRC = '/src/assets/images/right_lens_frankenstein_1797569041106.jpg';
const RIGHT_LENS_PRIVACY_SRC = '/src/assets/images/right_lens_privacy_1797614371427.jpg';

interface BubbleCopy {
  line1: string;
  line2?: string;
  positionClass: string;
  showMailIcon?: boolean;
}

const BUBBLE_CONFIG: Record<CharacterState, BubbleCopy> = {
  idle: {
    line1: 'Welcome back!',
    line2: 'Ready to log in?',
    positionClass: 'top-3 right-3 lg:top-auto lg:bottom-[15%] lg:-right-[5%]',
  },
  email_error: {
    line1: 'Hey! You can only enter',
    line2: 'an email here!',
    positionClass: 'top-3 right-3 lg:top-auto lg:bottom-[18%] lg:-right-[7%]',
    showMailIcon: true,
  },
  password_focus: {
    line1: "Don't worry, I'm not",
    line2: 'looking at your password!',
    positionClass: 'top-3 right-3 lg:top-auto lg:bottom-[16%] lg:-right-[6%]',
  },
  password_error: {
    line1: 'Oops, wrong password!',
    line2: 'Give it another try!',
    positionClass: 'top-3 right-3 lg:top-auto lg:bottom-[13%] lg:-right-[5%]',
  },
  success: {
    line1: "Awesome! You're all",
    line2: 'signed in!',
    positionClass: 'top-3 right-3 lg:top-auto lg:bottom-[17%] lg:-right-[5%]',
  },
};

export const MonsterGlassesIllustration: React.FC<MonsterGlassesIllustrationProps> = ({
  cursorX,
  cursorY,
  reducedMotion = false,
  characterState = 'idle',
  errorPulse = 0,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  const smoothX = useSpring(cursorX, SPRING_CONFIG);
  const smoothY = useSpring(cursorY, SPRING_CONFIG);

  // Portrait 2.5D cursor-tracking transforms
  const headX = useTransform(smoothX, [-1, 1], [-18, 20]);
  const headY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const headRotateY = useTransform(smoothX, [-1, 1], [-11, 12]);
  const headRotateX = useTransform(smoothY, [-1, 1], [8, -8]);
  const headRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 3 + x * y * 1.1
  );

  // Sunglasses sit forward in Z space -> stronger parallax than portrait face
  const glassesX = useTransform(smoothX, [-1, 1], [-28, 30]);
  const glassesY = useTransform(smoothY, [-1, 1], [-20, 20]);
  const glassesRotateY = useTransform(smoothX, [-1, 1], [-13, 14]);
  const glassesRotateX = useTransform(smoothY, [-1, 1], [9.5, -9.5]);
  const glassesRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 3.8 + x * y * 1.3
  );

  // Monster reflections glide inside the lenses with counter-parallax
  const reflectionX = useTransform(smoothX, [-1, 1], [22, -22]);
  const reflectionY = useTransform(smoothY, [-1, 1], [17, -17]);

  // Specular glass glare streaks sweep across the lens surface
  const sheenX = useTransform(smoothX, [-1, 1], [-26, 26]);
  const sheenY = useTransform(smoothY, [-1, 1], [-15, 15]);

  const staticZero = 0;

  const isSmiling = characterState === 'email_error' || characterState === 'success';
  const isPrivacy = characterState === 'password_focus';
  const isPasswordError = characterState === 'password_error';
  const showMummyBlink =
    !reducedMotion && (characterState === 'idle' || characterState === 'email_error' || characterState === 'success');

  const bubble = BUBBLE_CONFIG[characterState];

  return (
    <div
      className="relative w-full h-full select-none overflow-hidden lg:overflow-visible"
      style={{ perspective: '950px' }}
    >
      {/* Shake wrapper triggered on form errors */}
      <motion.div
        key={`shake-${errorPulse}`}
        className="relative w-full h-full overflow-hidden lg:overflow-visible"
        animate={
          !reducedMotion && errorPulse > 0
            ? { x: [0, -7, 7, -5, 5, -2, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.36, ease: 'easeInOut' }}
      >
        {/* Clipped Uniform Purple Backdrop + Full-Bleed Portrait Layer */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, #272a57 0%, #2a2d5a 10%, #302d5c 20%, #33305d 30%, #3a3265 40%, #42346b 50%, #48376e 60%, #4e3974 70%, #563d78 80%, #5d3e7a 90%, #64407f 100%)',
          }}
        >
          {/* Moving Portrait Stage (shares exact xMidYMax slice mapping with sunglasses layer) */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{
              x: reducedMotion ? staticZero : headX,
              y: reducedMotion ? staticZero : headY,
              rotateX: reducedMotion ? staticZero : headRotateX,
              rotateY: reducedMotion ? staticZero : headRotateY,
              rotateZ: reducedMotion ? staticZero : headRotateZ,
              transformOrigin: '48% 60%',
              transformStyle: 'preserve-3d',
            }}
          >
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="xMidYMax slice"
              overflow="visible"
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label="Stylized woman portrait tracking cursor"
            >
              <defs>
                {/* Exact pixel-sampled vertical background gradient aligned to y=0..1000 */}
                <linearGradient
                  id="portrait-bg-bleed"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1000"
                >
                  <stop offset="0%" stopColor="#272a57" />
                  <stop offset="10%" stopColor="#2a2d5a" />
                  <stop offset="20%" stopColor="#302d5c" />
                  <stop offset="30%" stopColor="#33305d" />
                  <stop offset="40%" stopColor="#3a3265" />
                  <stop offset="50%" stopColor="#42346b" />
                  <stop offset="60%" stopColor="#48376e" />
                  <stop offset="70%" stopColor="#4e3974" />
                  <stop offset="80%" stopColor="#563d78" />
                  <stop offset="90%" stopColor="#5d3e7a" />
                  <stop offset="100%" stopColor="#64407f" />
                </linearGradient>

                <linearGradient
                  id="portrait-bg-bottom"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="990"
                  x2="0"
                  y2="1480"
                >
                  <stop offset="0%" stopColor="#64407f" />
                  <stop offset="100%" stopColor="#6a4385" />
                </linearGradient>

                <linearGradient
                  id="portrait-bg-top"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="-360"
                  x2="0"
                  y2="0"
                >
                  <stop offset="0%" stopColor="#252853" />
                  <stop offset="100%" stopColor="#272a57" />
                </linearGradient>

                <linearGradient
                  id="left-hair-ext"
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="495"
                >
                  <stop offset="0%" stopColor="#1a1c33" />
                  <stop offset="28%" stopColor="#1b1a3a" />
                  <stop offset="40%" stopColor="#080224" />
                  <stop offset="88%" stopColor="#080224" />
                  <stop offset="100%" stopColor="#251b5f" />
                </linearGradient>
              </defs>

              {/* Exact uniform purple backdrop bleed covering all 4 outer directions */}
              <rect x="-450" y="-360" width="1900" height="368" fill="url(#portrait-bg-top)" />
              <rect x="-450" y="0" width="1900" height="1000" fill="url(#portrait-bg-bleed)" />
              <rect x="-450" y="996" width="1900" height="520" fill="url(#portrait-bg-bottom)" />

              {/* Seamless left hair continuation past x=0 */}
              <path
                d="M-260,-360 L6,0 L6,496 Q-52,440 -106,360 Q-188,235 -236,85 Q-258,10 -260,-100 Z"
                fill="url(#left-hair-ext)"
              />
              <path
                d="M-2,482 Q-56,428 -110,348 Q-192,224 -238,76"
                fill="none"
                stroke="#010101"
                strokeWidth="13"
                strokeLinecap="round"
              />

              {/* Seamless hair crown continuation above y=0 */}
              <g>
                <path
                  d="M-260,-360 L880,-360 Q926,-165 939,6 L-260,6 Z"
                  fill="#1a1c33"
                />
                <path d="M112,-360 L152,-360 L184,6 L141,6 Z" fill="#2c2656" />
                <path d="M236,-360 L276,-360 L232,6 L190,6 Z" fill="#2c2656" />
                <path d="M348,-360 L388,-360 L424,6 L384,6 Z" fill="#2c2656" />
                <path d="M594,-360 L637,-360 L673,6 L630,6 Z" fill="#2c2656" />
                <path d="M717,-360 L758,-360 L794,6 L753,6 Z" fill="#2c2656" />
                <path
                  d="M938,8 Q926,-165 880,-360"
                  fill="none"
                  stroke="#000000"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              </g>

              {/* Base Portrait Image */}
              {!imageFailed && (
                <>
                  <image
                    href={PORTRAIT_BASE_SRC}
                    x="0"
                    y="0"
                    width="1000"
                    height="1000"
                    preserveAspectRatio="none"
                    onError={() => setImageFailed(true)}
                  />
                  {/* Smiling / Talking Expression Crossfade */}
                  <motion.image
                    href={PORTRAIT_SMILE_SRC}
                    x="0"
                    y="0"
                    width="1000"
                    height="1000"
                    preserveAspectRatio="none"
                    initial={false}
                    animate={{ opacity: isSmiling ? 1 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2, ease: 'easeOut' }}
                  />
                </>
              )}

              {/* Seamless black turtleneck / body extension below y=998 & right shoulder */}
              <path
                d="M-240,1275 L468,998 L998,998 L998,918 L1360,1085 L1360,1520 L-240,1520 Z"
                fill="#010101"
              />
            </svg>
          </motion.div>
        </div>

        {/* Unclipped Oversized Sunglasses Layer */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden lg:overflow-visible">
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{
              x: reducedMotion ? staticZero : glassesX,
              y: reducedMotion ? staticZero : glassesY,
              rotateX: reducedMotion ? staticZero : glassesRotateX,
              rotateY: reducedMotion ? staticZero : glassesRotateY,
              rotateZ: reducedMotion ? staticZero : glassesRotateZ,
              transformOrigin: '48% 45%',
              transformStyle: 'preserve-3d',
              filter: 'drop-shadow(0px 10px 16px rgba(10, 4, 18, 0.42))',
            }}
          >
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="xMidYMax slice"
              overflow="visible"
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label="Octagonal sunglasses reflecting Mummy, Dracula, and Frankenstein"
            >
              <defs>
                <clipPath id="hybrid-left-lens-clip">
                  <polygon points="-20,450 78,322 304,332 422,458 338,602 146,634 2,542" />
                </clipPath>
                <clipPath id="hybrid-right-lens-clip">
                  <polygon points="484,418 618,268 846,224 1052,322 1000,502 774,574 550,568" />
                </clipPath>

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

                <linearGradient id="mummy-lid-left" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9AC2D5" />
                  <stop offset="100%" stopColor="#83ACC0" />
                </linearGradient>
                <linearGradient id="mummy-lid-right" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8DB6C9" />
                  <stop offset="100%" stopColor="#77A1B5" />
                </linearGradient>

                <clipPath id="mummy-left-eye-clip">
                  <ellipse
                    cx="74"
                    cy="381"
                    rx="25"
                    ry="44"
                    transform="rotate(8 74 381)"
                  />
                </clipPath>
                <clipPath id="mummy-right-eye-clip">
                  <ellipse
                    cx="139"
                    cy="394"
                    rx="26"
                    ry="43"
                    transform="rotate(12 139 394)"
                  />
                </clipPath>
              </defs>

              <g transform="translate(8, 12)">
                {/* Teal nose bridge */}
                <polygon
                  points="420,446 462,410 492,426 446,472"
                  fill="#447988"
                />

                {/* ================= LEFT LENS ================= */}
                <polygon
                  points="-38,448 68,304 314,314 442,456 352,620 138,654 -14,550"
                  fill="#17171B"
                  stroke="#0D0D11"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <polyline
                  points="-20,450 78,322 304,332 422,458"
                  fill="none"
                  stroke="#373D44"
                  strokeWidth="2.5"
                />

                <g clipPath="url(#hybrid-left-lens-clip)">
                  <rect x="-50" y="300" width="500" height="360" fill="url(#hybrid-left-lens-grad)" />

                  <motion.g
                    style={{
                      x: reducedMotion ? staticZero : reflectionX,
                      y: reducedMotion ? staticZero : reflectionY,
                    }}
                  >
                    {/* Idle Mummy & Dracula */}
                    <image
                      href={LEFT_LENS_IDLE_SRC}
                      x="-68"
                      y="294"
                      width="530"
                      height="398"
                      preserveAspectRatio="xMidYMid slice"
                    />

                    {/* Mummy Blink Overlay (active only when showing idle Mummy eyes) */}
                    {showMummyBlink && (
                      <g>
                        <motion.g
                          animate={{
                            y: [0, 0, 5, 0, 0, 5, 0, 5, 0, 0],
                          }}
                          transition={{
                            duration: 6.2,
                            repeat: Infinity,
                            times: [0, 0.36, 0.385, 0.41, 0.74, 0.76, 0.78, 0.8, 0.825, 1],
                            ease: 'easeInOut',
                          }}
                        >
                          <path
                            d="M52,334 Q76,325 100,331"
                            fill="none"
                            stroke="#111922"
                            strokeWidth="8"
                            strokeLinecap="round"
                            opacity="0.88"
                          />
                          <path
                            d="M124,336 Q149,339 172,352"
                            fill="none"
                            stroke="#111922"
                            strokeWidth="8.5"
                            strokeLinecap="round"
                            opacity="0.9"
                          />
                        </motion.g>

                        <g clipPath="url(#mummy-left-eye-clip)">
                          <motion.g
                            initial={{ y: -106 }}
                            animate={{
                              y: [-106, -106, 0, -106, -106, 0, -106, 0, -106, -106],
                            }}
                            transition={{
                              duration: 6.2,
                              repeat: Infinity,
                              times: [0, 0.36, 0.385, 0.41, 0.74, 0.76, 0.78, 0.8, 0.825, 1],
                              ease: 'easeInOut',
                            }}
                          >
                            <rect
                              x="38"
                              y="324"
                              width="74"
                              height="108"
                              fill="url(#mummy-lid-left)"
                            />
                            <path
                              d="M44,394 Q74,407 102,394"
                              fill="none"
                              stroke="#0D1217"
                              strokeWidth="4.6"
                              strokeLinecap="round"
                            />
                          </motion.g>
                        </g>

                        <g clipPath="url(#mummy-right-eye-clip)">
                          <motion.g
                            initial={{ y: -106 }}
                            animate={{
                              y: [-106, -106, 0, -106, -106, 0, -106, 0, -106, -106],
                            }}
                            transition={{
                              duration: 6.2,
                              repeat: Infinity,
                              times: [0, 0.36, 0.385, 0.41, 0.74, 0.76, 0.78, 0.8, 0.825, 1],
                              ease: 'easeInOut',
                            }}
                          >
                            <rect
                              x="104"
                              y="336"
                              width="74"
                              height="108"
                              fill="url(#mummy-lid-right)"
                            />
                            <path
                              d="M110,406 Q139,418 167,407"
                              fill="none"
                              stroke="#0D1217"
                              strokeWidth="4.6"
                              strokeLinecap="round"
                            />
                          </motion.g>
                        </g>
                      </g>
                    )}

                    {/* Password Privacy State: Mummy squinting + Dracula hiding behind cape */}
                    <motion.image
                      href={LEFT_LENS_PRIVACY_SRC}
                      x="-68"
                      y="294"
                      width="530"
                      height="398"
                      preserveAspectRatio="xMidYMid slice"
                      initial={false}
                      animate={{ opacity: isPrivacy ? 1 : 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
                    />

                    {/* Incorrect Password State: Dracula shrugging playfully */}
                    <motion.image
                      href={LEFT_LENS_SHRUG_SRC}
                      x="-68"
                      y="294"
                      width="530"
                      height="398"
                      preserveAspectRatio="xMidYMid slice"
                      initial={false}
                      animate={{ opacity: isPasswordError ? 1 : 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                    />
                  </motion.g>

                  {/* Diagonal specular glass glare streaks */}
                  <motion.g
                    style={{
                      x: reducedMotion ? staticZero : sheenX,
                      y: reducedMotion ? staticZero : sheenY,
                    }}
                    opacity="0.14"
                  >
                    <polygon points="-4,310 74,310 -66,670 -144,670" fill="#D5F1F8" />
                    <polygon points="104,310 134,310 -6,670 -36,670" fill="#D5F1F8" />
                    <polygon points="244,310 322,310 182,670 104,670" fill="#BEE7F2" opacity="0.55" />
                  </motion.g>
                </g>

                {/* ================= RIGHT LENS ================= */}
                <polygon
                  points="466,420 608,250 852,204 1072,318 1018,520 776,594 538,588"
                  fill="#17171B"
                  stroke="#0D0D11"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <polyline
                  points="484,418 618,268 846,224 1052,322"
                  fill="none"
                  stroke="#373D44"
                  strokeWidth="2.5"
                />

                <g clipPath="url(#hybrid-right-lens-clip)">
                  <rect x="460" y="200" width="610" height="400" fill="url(#hybrid-right-lens-grad)" />

                  <motion.g
                    style={{
                      x: reducedMotion ? staticZero : reflectionX,
                      y: reducedMotion ? staticZero : reflectionY,
                    }}
                  >
                    {/* Idle Frankenstein */}
                    <image
                      href={RIGHT_LENS_IDLE_SRC}
                      x="456"
                      y="206"
                      width="616"
                      height="462"
                      preserveAspectRatio="xMidYMid slice"
                    />

                    {/* Password Privacy State: Frankenstein covering both eyes */}
                    <motion.image
                      href={RIGHT_LENS_PRIVACY_SRC}
                      x="456"
                      y="206"
                      width="616"
                      height="462"
                      preserveAspectRatio="xMidYMid slice"
                      initial={false}
                      animate={{ opacity: isPrivacy ? 1 : 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
                    />
                  </motion.g>

                  {/* Diagonal specular glass glare streaks */}
                  <motion.g
                    style={{
                      x: reducedMotion ? staticZero : sheenX,
                      y: reducedMotion ? staticZero : sheenY,
                    }}
                    opacity="0.14"
                  >
                    <polygon points="560,210 644,210 502,600 418,600" fill="#D5F1F8" />
                    <polygon points="676,210 706,210 564,600 534,600" fill="#D5F1F8" />
                    <polygon points="862,210 942,210 800,600 720,600" fill="#BEE7F2" opacity="0.52" />
                  </motion.g>
                </g>
              </g>
            </svg>
          </motion.div>
        </div>

        {/* Unified Lady Dialogue Bubble (dark plum gradient, lavender rim, smooth curved tail) */}
        <div
          className={`pointer-events-none absolute z-40 transition-all duration-300 ${bubble.positionClass}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={characterState}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              role="status"
              aria-live="polite"
              className="relative"
              style={{ filter: 'drop-shadow(0px 10px 22px rgba(17, 8, 36, 0.34))' }}
            >
              {/* Single seamless SVG contour so the curved tail shares the exact lavender border & dark gradient */}
              <svg
                aria-hidden="true"
                viewBox="0 0 264 90"
                preserveAspectRatio="none"
                className="block w-[228px] h-[74px] sm:w-[244px] sm:h-[78px] lg:w-[264px] lg:h-[84px]"
              >
                <defs>
                  <linearGradient id="lady-bubble-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#352159" />
                    <stop offset="52%" stopColor="#21123C" />
                    <stop offset="100%" stopColor="#120826" />
                  </linearGradient>
                  <linearGradient id="lady-bubble-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9A80D4" />
                    <stop offset="45%" stopColor="#6D53A3" />
                    <stop offset="100%" stopColor="#3C2966" />
                  </linearGradient>
                </defs>
                {/* Smooth rounded bubble with sweeping curved comic tail flowing from lower-left */}
                <path
                  d="M44,5 L240,5 C252,5 259,12 259,24 L259,62 C259,74 252,81 240,81 L44,81 C32,81 25,75 24,66 C20,76 12,82 4,84 C14,76 21,66 23,54 L23,24 C23,12 32,5 44,5 Z"
                  fill="url(#lady-bubble-fill)"
                  stroke="url(#lady-bubble-stroke)"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Crisp white centered-left message text */}
              <div className="absolute inset-0 flex flex-col justify-center pl-[38px] pr-5 sm:pl-[42px] lg:pl-[44px] lg:pr-6 pb-[4px] text-white text-[12px] sm:text-[12.5px] lg:text-[13px] font-medium leading-[1.35] tracking-[0.005em]">
                <p className="m-0 whitespace-nowrap">{bubble.line1}</p>
                {bubble.line2 && (
                  <p className="m-0 flex items-center gap-1.5 whitespace-nowrap">
                    <span>{bubble.line2}</span>
                    {bubble.showMailIcon && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 18 14"
                        className="w-[15px] h-[12px] shrink-0 inline-block"
                      >
                        <rect
                          x="1"
                          y="1"
                          width="16"
                          height="12"
                          rx="2"
                          fill="#E5E7EB"
                          stroke="#9CA3AF"
                          strokeWidth="1"
                        />
                        <path
                          d="M1.5,2 L9,7.8 L16.5,2"
                          fill="none"
                          stroke="#6B7280"
                          strokeWidth="1.2"
                          strokeLinejoin="round"
                        />
                        <circle cx="9" cy="7.5" r="2.2" fill="#5D4EE6" />
                      </svg>
                    )}
                  </p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
