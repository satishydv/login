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

                {/* Mummy bandage eyelid gradients matching left_lens_monsters_1797569042459.jpg */}
                <linearGradient id="mummy-lid-left" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9AC2D5" />
                  <stop offset="100%" stopColor="#83ACC0" />
                </linearGradient>
                <linearGradient id="mummy-lid-right" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8DB6C9" />
                  <stop offset="100%" stopColor="#77A1B5" />
                </linearGradient>

                {/* Exact eye clip paths for seamless eyelid shutter */}
                <clipPath id="mummy-left-eye-clip">
                  <ellipse
                    cx="111"
                    cy="392"
                    rx="23"
                    ry="40"
                    transform="rotate(8 111 392)"
                  />
                </clipPath>
                <clipPath id="mummy-right-eye-clip">
                  <ellipse
                    cx="169"
                    cy="404"
                    rx="24"
                    ry="39"
                    transform="rotate(12 169 404)"
                  />
                </clipPath>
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

                {/* Reflected Mummy & Dracula image with counter-parallax */}
                <motion.g
                  style={{
                    x: reducedMotion ? staticZero : reflectionX,
                    y: reducedMotion ? staticZero : reflectionY,
                  }}
                >
                  <image
                    href="/src/assets/images/left_lens_monsters_1797569042459.jpg"
                    x="-18"
                    y="314"
                    width="478"
                    height="358"
                    preserveAspectRatio="xMidYMid slice"
                  />

                  {/* Animated Mummy Eye Blinks & Brows */}
                  {!reducedMotion && (
                    <g>
                      {/* Expressive Mummy eyebrows dipping slightly on blink */}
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
                          d="M92,350 Q114,342 135,347"
                          fill="none"
                          stroke="#111922"
                          strokeWidth="7.5"
                          strokeLinecap="round"
                          opacity="0.88"
                        />
                        <path
                          d="M156,352 Q178,354 198,366"
                          fill="none"
                          stroke="#111922"
                          strokeWidth="8"
                          strokeLinecap="round"
                          opacity="0.9"
                        />
                      </motion.g>

                      {/* Left Eye Blink Shutter */}
                      <g clipPath="url(#mummy-left-eye-clip)">
                        <motion.g
                          initial={{ y: -96 }}
                          animate={{
                            y: [-96, -96, 0, -96, -96, 0, -96, 0, -96, -96],
                          }}
                          transition={{
                            duration: 6.2,
                            repeat: Infinity,
                            times: [0, 0.36, 0.385, 0.41, 0.74, 0.76, 0.78, 0.8, 0.825, 1],
                            ease: 'easeInOut',
                          }}
                        >
                          <rect
                            x="78"
                            y="340"
                            width="68"
                            height="98"
                            fill="url(#mummy-lid-left)"
                          />
                          <path
                            d="M84,405 Q111,416 136,404"
                            fill="none"
                            stroke="#0D1217"
                            strokeWidth="4.2"
                            strokeLinecap="round"
                          />
                        </motion.g>
                      </g>

                      {/* Right Eye Blink Shutter */}
                      <g clipPath="url(#mummy-right-eye-clip)">
                        <motion.g
                          initial={{ y: -96 }}
                          animate={{
                            y: [-96, -96, 0, -96, -96, 0, -96, 0, -96, -96],
                          }}
                          transition={{
                            duration: 6.2,
                            repeat: Infinity,
                            times: [0, 0.36, 0.385, 0.41, 0.74, 0.76, 0.78, 0.8, 0.825, 1],
                            ease: 'easeInOut',
                          }}
                        >
                          <rect
                            x="136"
                            y="352"
                            width="68"
                            height="98"
                            fill="url(#mummy-lid-right)"
                          />
                          <path
                            d="M142,415 Q169,426 194,416"
                            fill="none"
                            stroke="#0D1217"
                            strokeWidth="4.2"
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
                  <polygon points="44,340 118,340 -12,680 -86,680" fill="#D5F1F8" />
                  <polygon points="146,340 174,340 44,680 16,680" fill="#D5F1F8" />
                  <polygon points="274,340 348,340 218,680 144,680" fill="#BEE7F2" opacity="0.55" />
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

                {/* Reflected Frankenstein's Monster image with counter-parallax */}
                <motion.g
                  style={{
                    x: reducedMotion ? staticZero : reflectionX,
                    y: reducedMotion ? staticZero : reflectionY,
                  }}
                >
                  <image
                    href="/src/assets/images/right_lens_frankenstein_1797569041106.jpg"
                    x="448"
                    y="232"
                    width="524"
                    height="393"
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
