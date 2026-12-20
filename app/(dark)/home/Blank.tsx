"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Logo, { E_PATH } from "./Logo";

type Phase = "swing" | "write" | "hold" | "done";

const IntroContext = createContext({ done: false });
export const useIntro = () => useContext(IntroContext);

/** 1. A circle swings in like a pendulum from wild angles until it settles. */
function Pendulum({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      className="absolute left-1/2 top-0 h-1/2 w-px"
      style={{ transformOrigin: "top center" }}
      initial={{ rotate: 78 }}
      animate={{ rotate: [78, -64, 46, -30, 17, -7, 0] }}
      transition={{ duration: 3, ease: "easeInOut", times: [0, 0.22, 0.42, 0.6, 0.76, 0.9, 1] }}
      onAnimationComplete={onDone}>
      <motion.div className="h-full w-px bg-white/25" animate={{ opacity: [1, 1, 0] }} transition={{ duration: 3, times: [0, 0.85, 1] }} />
      <div className="absolute bottom-0 left-1/2 h-[22px] w-[22px] -translate-x-1/2 translate-y-1/2 rounded-full bg-white" />
    </motion.div>
  );
}

/** 2. The circle slides to the start of the "e" and writes it, riding the stroke tip. */
function Follower() {
  return (
    <motion.div
      className="absolute left-0 top-0 h-[22px] w-[22px] rounded-full bg-white"
      style={{ offsetPath: `path("${E_PATH}")`, offsetRotate: "0deg" }}
      // (96, -16) = distance from the path start to the screen centre, where the pendulum ended
      initial={{ x: 96, y: -16, offsetDistance: "0%" }}
      animate={{ x: 0, y: 0, offsetDistance: "100%" }}
      transition={{ x: { duration: 0.4, ease: "easeOut" }, y: { duration: 0.4, ease: "easeOut" }, offsetDistance: { delay: 0.4, duration: 1.8, ease: "easeInOut" } }}
    />
  );
}

function Intro({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  // Only start the intro on the home route, other routes go straight to "done"
  const [phase, setPhase] = useState<Phase>(enabled ? "swing" : "done");
  const reduce = useReducedMotion();

  // Skip the intro for people who prefer reduced motion
  useEffect(() => {
    if (reduce) setPhase("done");
  }, [reduce]);

  // 3. Hold the big logo for a beat, then hand over to the page
  useEffect(() => {
    if (phase !== "hold") return;
    const t = setTimeout(() => setPhase("done"), 800);
    return () => clearTimeout(t);
  }, [phase]);

  const done = phase === "done";

  return (
    <IntroContext.Provider value={{ done }}>
      {children}

      {/* black veil that fades out while the page zooms in */}
      <AnimatePresence>{!done && <motion.div key="veil" className="fixed inset-0 z-40 bg-black" exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} />}</AnimatePresence>

      {!done && (
        <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center ">
          {phase === "swing" ? (
            <Pendulum onDone={() => setPhase("write")} />
          ) : (
            <Logo draw onDrawn={() => setPhase("hold")} className="relative h-[320px] w-[320px]">
              {phase === "write" && <Follower />}
            </Logo>
          )}
        </div>
      )}
    </IntroContext.Provider>
  );
}

export default function Blank({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // A new key on every route change gives fresh state, so the intro replays each time you land on "/"
  return (
    <Intro key={pathname} enabled={pathname === "/"}>
      {children}
    </Intro>
  );
}
