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

  // Portrait 2.5D cursor-tracking transforms
  const headX = useTransform(smoothX, [-1, 1], [-18, 20]);
  const headY = useTransform(smoothY, [-1, 1], [-14, 14]);
  const headRotateY = useTransform(smoothX, [-1, 1], [-12, 13]);
  const headRotateX = useTransform(smoothY, [-1, 1], [9, -9]);
  const headRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 3.2 + x * y * 1.2
  );

  // Sunglasses sit forward in Z space -> stronger parallax than portrait face
  const glassesX = useTransform(smoothX, [-1, 1], [-28, 30]);
  const glassesY = useTransform(smoothY, [-1, 1], [-20, 20]);
  const glassesRotateY = useTransform(smoothX, [-1, 1], [-14, 15]);
  const glassesRotateX = useTransform(smoothY, [-1, 1], [10.5, -10.5]);
  const glassesRotateZ = useTransform(
    [smoothX, smoothY],
    ([x, y]: number[]) => x * 4 + x * y * 1.4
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
      className="relative w-full h-full select-none overflow-hidden lg:overflow-visible"
      style={{ perspective: '950px' }}
    >
      {/* Clipped Purple Backdrop + Portrait Layer (stays cleanly inside left panel) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          background:
            'linear-gradient(155deg, #160C33 0%, #26144C 36%, #412570 72%, #5C3A8D 100%)',
        }}
      >
        {/* Subtle dark hair top-band & black turtleneck bottom-right extension for uncropped framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[14%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 8, 42, 0.95) 0%, rgba(16, 8, 42, 0) 100%)',
          }}
        />

        {/* Anchored square character stage (container-query sizing prevents vertical cropping on wide screens) */}
        <div
          className="relative w-full h-full flex items-end justify-end"
          style={{ containerType: 'size' }}
        >
          <div
            className="relative"
            style={{
              width: 'min(100cqw, 98cqh)',
              height: 'min(100cqw, 98cqh)',
            }}
          >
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
              {/* Seamless bottom-right turtleneck extension behind scaled portrait */}
              <svg
                viewBox="0 0 1000 1000"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M340,1040 C480,970 690,895 1020,830 L1040,1060 L340,1060 Z"
                  fill="#050408"
                />
                {/* Top indigo hair continuation */}
                <rect x="60" y="-40" width="940" height="110" fill="#13092F" />
              </svg>

              {/* Portrait image scaled to 92% and flush to right border so full face, chin, neck, and bangs stay uncropped */}
              <div
                className="absolute"
                style={{
                  left: '6%',
                  top: '5%',
                  width: '94%',
                  height: '92%',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 11%, black 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 11%, black 100%), linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
                  maskComposite: 'intersect',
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
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Unclipped Oversized Sunglasses Layer (extends outside left hair edge & onto white login panel) */}
      <div
        className="pointer-events-none absolute inset-0 flex items-end justify-end z-30 overflow-hidden lg:overflow-visible"
        style={{ containerType: 'size' }}
      >
        <div
          className="relative overflow-visible"
          style={{
            width: 'min(100cqw, 98cqh)',
            height: 'min(100cqw, 98cqh)',
          }}
        >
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
              overflow="visible"
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label="Octagonal sunglasses reflecting Mummy, Dracula, and Frankenstein"
            >
              <defs>
                {/* Exact inner lens clip paths */}
                <clipPath id="hybrid-left-lens-clip">
                  <polygon points="-20,450 78,322 304,332 422,458 338,602 146,634 2,542" />
                </clipPath>
                <clipPath id="hybrid-right-lens-clip">
                  <polygon points="484,418 618,268 846,224 1052,322 1000,502 774,574 550,568" />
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

                {/* Mummy bandage eyelid gradients matching left_lens_monsters_1797569042459.jpg */}
                <linearGradient id="mummy-lid-left" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9AC2D5" />
                  <stop offset="100%" stopColor="#83ACC0" />
                </linearGradient>
                <linearGradient id="mummy-lid-right" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8DB6C9" />
                  <stop offset="100%" stopColor="#77A1B5" />
                </linearGradient>

                {/* Eye clip paths calibrated to left_lens_monsters_1797569042459.jpg at x=-68 y=294 w=530 h=398 */}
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

              {/* Teal nose bridge */}
              <polygon
                points="420,446 462,410 492,426 446,472"
                fill="#447988"
              />

              {/* ================= LEFT LENS (Extends past left edge of hair) ================= */}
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

                {/* Reflected Mummy & Dracula image with counter-parallax */}
                <motion.g
                  style={{
                    x: reducedMotion ? staticZero : reflectionX,
                    y: reducedMotion ? staticZero : reflectionY,
                  }}
                >
                  <image
                    href="/src/assets/images/left_lens_monsters_1797569042459.jpg"
                    x="-68"
                    y="294"
                    width="530"
                    height="398"
                    preserveAspectRatio="xMidYMid slice"
                  />

                  {/* Animated Mummy Eye Blinks & Brows */}
                  {!reducedMotion && (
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

                      {/* Left Eye Blink Shutter */}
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

                      {/* Right Eye Blink Shutter */}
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

              {/* ================= RIGHT LENS (Extends past purple/white divider onto login card) ================= */}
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

                {/* Reflected Frankenstein's Monster image with counter-parallax */}
                <motion.g
                  style={{
                    x: reducedMotion ? staticZero : reflectionX,
                    y: reducedMotion ? staticZero : reflectionY,
                  }}
                >
                  <image
                    href="/src/assets/images/right_lens_frankenstein_1797569041106.jpg"
                    x="456"
                    y="206"
                    width="616"
                    height="462"
                    preserveAspectRatio="xMidYMid slice"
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
            </svg>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
