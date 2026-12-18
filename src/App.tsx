import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue, useReducedMotion } from 'framer-motion';
import {
  CharacterState,
  MonsterGlassesIllustration,
} from './components/MonsterGlassesIllustration';
import { LoginForm } from './components/LoginForm';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export default function App() {
  const illustrationRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [characterState, setCharacterState] = useState<CharacterState>('idle');
  const [errorPulse, setErrorPulse] = useState(0);

  const handleStateChange = useCallback((nextState: CharacterState, triggerShake = false) => {
    setCharacterState(nextState);
    if (triggerShake) {
      setErrorPulse((n) => n + 1);
    }
  }, []);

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
    <main className="min-h-screen lg:h-screen lg:max-h-screen w-full flex flex-col lg:flex-row bg-white overflow-x-hidden lg:overflow-hidden">
      {/* Left Interactive Character Illustration Panel (allows glasses to overlap white panel on desktop) */}
      <section
        ref={illustrationRef}
        aria-label="Interactive illustration"
        className="relative z-20 w-full h-[380px] sm:h-[460px] lg:h-full lg:w-[58%] shrink-0 overflow-hidden lg:overflow-visible"
      >
        <MonsterGlassesIllustration
          cursorX={cursorX}
          cursorY={cursorY}
          reducedMotion={shouldReduceMotion}
          characterState={characterState}
          errorPulse={errorPulse}
        />
      </section>

      {/* Right Login Form Panel */}
      <section
        aria-label="Account login"
        className="relative z-10 w-full flex-1 lg:h-full lg:w-[42%] flex items-center justify-center bg-white"
      >
        <LoginForm onCharacterStateChange={handleStateChange} />
      </section>
    </main>
  );
}
