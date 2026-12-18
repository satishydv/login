import { useEffect, useRef } from 'react';
import { useMotionValue, useReducedMotion } from 'framer-motion';
import { MonsterGlassesIllustration } from './components/MonsterGlassesIllustration';
import { LoginForm } from './components/LoginForm';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export default function App() {
  const illustrationRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    if (shouldReduceMotion) {
      cursorX.set(0);
      cursorY.set(0);
      return;
    }

    const updateFromCoordinates = (clientX: number, clientY: number) => {
      const container = illustrationRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      // Anchor head tracking origin to the lady's face/glasses center
      const headCenterX = rect.left + rect.width * 0.46;
      const headCenterY = rect.top + rect.height * 0.48;

      const rangeX = Math.max(window.innerWidth * 0.42, 260);
      const rangeY = Math.max(window.innerHeight * 0.45, 240);

      const nx = clamp((clientX - headCenterX) / rangeX, -1, 1);
      const ny = clamp((clientY - headCenterY) / rangeY, -1, 1);

      cursorX.set(nx);
      cursorY.set(ny);
    };

    const handlePointerMove = (e: PointerEvent) => {
      updateFromCoordinates(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      cursorX.set(0);
      cursorY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [cursorX, cursorY, shouldReduceMotion]);

  return (
    <main className="min-h-screen w-full flex flex-col lg:flex-row bg-white overflow-x-hidden">
      {/* Left 60% Interactive Character Illustration Panel */}
      <section
        ref={illustrationRef}
        aria-label="Interactive illustration"
        className="w-full h-[380px] sm:h-[460px] lg:h-screen lg:w-[60.5%] shrink-0 overflow-hidden"
      >
        <MonsterGlassesIllustration
          cursorX={cursorX}
          cursorY={cursorY}
          reducedMotion={shouldReduceMotion}
        />
      </section>

      {/* Right ~40% Login Form Panel */}
      <section
        aria-label="Account login"
        className="w-full flex-1 lg:h-screen lg:w-[39.5%] flex items-center justify-center bg-white"
      >
        <LoginForm />
      </section>
    </main>
  );
}
