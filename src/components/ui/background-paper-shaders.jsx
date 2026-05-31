import { Component, Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { useReducedMotionSafe } from "../../hooks/useReducedMotionSafe";

const BackgroundPaperScene = lazy(() => import("./background-paper-scene"));

class ShaderBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return null;
    }

    return this.props.children;
  }
}

function ShaderFallbackBase({ className = "", animated = true }) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <div className={className}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.12),transparent_22%),linear-gradient(180deg,#050506_0%,#09090b_55%,#050506_100%)]" />

      <motion.div
        animate={
          !animated || prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.04, 1.02, 1],
                x: ["0%", "1.5%", "-1%", "0%"],
                y: ["0%", "-1.2%", "0.8%", "0%"],
              }
        }
        className="absolute inset-[-8%] opacity-65"
        transition={
          !animated || prefersReducedMotion
            ? undefined
            : {
                duration: 20,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }
        }
        style={{
          background:
            "radial-gradient(circle at 35% 34%, rgba(255,255,255,0.14), transparent 0 16%), radial-gradient(circle at 66% 56%, rgba(255,255,255,0.08), transparent 0 18%)",
        }}
      />

      <motion.div
        animate={
          !animated || prefersReducedMotion
            ? undefined
            : {
                rotate: [0, 1.2, -0.8, 0],
                scale: [1, 1.02, 1],
              }
        }
        className="absolute inset-[-12%] opacity-18"
        transition={
          !animated || prefersReducedMotion
            ? undefined
            : {
                duration: 26,
                ease: "easeInOut",
                repeat: Number.POSITIVE_INFINITY,
              }
        }
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 14px), repeating-linear-gradient(12deg, rgba(255,255,255,0.014) 0 1px, transparent 1px 20px)",
        }}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.08)_48%,rgba(0,0,0,0.36)_100%)]" />
    </div>
  );
}

export default function BackgroundPaperShaders({ className = "" }) {
  const prefersReducedMotion = useReducedMotionSafe();

  return (
    <div className={`${className} overflow-hidden bg-[#040405]`} aria-hidden="true">
      <ShaderFallbackBase animated={!prefersReducedMotion} className="absolute inset-0" />

      {!prefersReducedMotion ? (
        <ShaderBoundary>
          <Suspense fallback={null}>
            <div className="absolute inset-0">
              <BackgroundPaperScene />
            </div>
          </Suspense>
        </ShaderBoundary>
      ) : null}

      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ opacity: [0.03, 0.08, 0.05, 0.03] }}
          className="absolute left-1/3 top-1/4 h-32 w-32 rounded-full bg-gray-400/8 blur-3xl"
          transition={{ duration: 3.5, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          animate={{ opacity: [0.02, 0.06, 0.04, 0.02] }}
          className="absolute bottom-1/3 right-1/4 h-24 w-24 rounded-full bg-white/8 blur-2xl"
          transition={{ duration: 2.4, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, delay: 1 }}
        />
        <motion.div
          animate={{ opacity: [0.02, 0.05, 0.03, 0.02] }}
          className="absolute right-1/3 top-1/2 h-20 w-20 rounded-full bg-gray-500/8 blur-xl"
          transition={{ duration: 4.2, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
        />
      </div>
    </div>
  );
}
