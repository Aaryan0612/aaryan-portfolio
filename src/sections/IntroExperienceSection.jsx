import { useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import BackgroundPaperShaders from "../components/ui/background-paper-shaders";

function StoryLine({ children, className = "", opacity, y, blur }) {
  const zeroBlur = useMotionValue(0);
  const blurFilter = useMotionTemplate`blur(${blur ?? zeroBlur}px)`;

  return (
    <motion.p
      className={className}
      style={{
        opacity,
        y,
        filter: blur ? blurFilter : undefined,
      }}
    >
      {children}
    </motion.p>
  );
}

export default function IntroExperienceSection({ onRevealChange }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const line1Opacity = useTransform(scrollYProgress, [0.14, 0.22, 0.3], [0, 1, 1]);
  const line1Y = useTransform(scrollYProgress, [0.14, 0.22], [36, 0]);

  const line2Opacity = useTransform(scrollYProgress, [0.26, 0.34, 0.42], [0, 1, 1]);
  const line2Y = useTransform(scrollYProgress, [0.26, 0.34], [36, 0]);

  const anotherOpacity = useTransform(scrollYProgress, [0.38, 0.46, 0.56], [0, 1, 1]);
  const anotherY = useTransform(scrollYProgress, [0.38, 0.46], [30, 0]);
  const anotherBlur = useTransform(scrollYProgress, [0.38, 0.46], [10, 0]);

  const portfolioOpacity = useTransform(scrollYProgress, [0.46, 0.54, 0.64], [0, 1, 1]);
  const portfolioY = useTransform(scrollYProgress, [0.46, 0.54], [30, 0]);

  const responseOpacity = useTransform(scrollYProgress, [0.72, 0.82, 0.92], [0, 1, 1]);
  const responseY = useTransform(scrollYProgress, [0.72, 0.82], [28, 0]);

  const storyOpacity = useTransform(scrollYProgress, [0.9, 1], [1, 0]);
  const shaderOpacity = useTransform(scrollYProgress, [0, 0.84, 1], [1, 1, 0.14]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      onRevealChange?.(value >= 0.93);
    });

    return () => unsubscribe();
  }, [onRevealChange, scrollYProgress]);

  return (
    <section ref={sectionRef} className="relative h-[420vh] bg-black" aria-label="Portfolio introduction">
      <div className="sticky top-0 h-screen overflow-hidden bg-black">
        <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: shaderOpacity }}>
          <BackgroundPaperShaders className="absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.055),transparent_42%),linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.34))]" />
        </motion.div>

        <motion.div className="relative z-10 flex h-full items-center justify-center px-6 text-center" style={{ opacity: storyOpacity }}>
          <div className="w-full max-w-[1400px]">
            <div className="space-y-2 md:space-y-4">
              <StoryLine
                className="text-[48px] font-medium uppercase leading-[0.94] tracking-[0.08em] text-white sm:text-[72px] md:text-[104px] lg:text-[128px] xl:text-[136px]"
                opacity={line1Opacity}
                y={line1Y}
              >
                THE INTERNET
              </StoryLine>

              <StoryLine
                className="text-[48px] font-medium uppercase leading-[0.94] tracking-[0.08em] text-white sm:text-[72px] md:text-[104px] lg:text-[128px] xl:text-[136px]"
                opacity={line2Opacity}
                y={line2Y}
              >
                DOESN&apos;T NEED
              </StoryLine>

              <div className="flex flex-col items-center justify-center gap-1 px-4 md:flex-row md:gap-4 md:px-0">
                <StoryLine
                  className="text-[46px] font-semibold uppercase leading-[0.94] tracking-[0.085em] text-[#f5f5f6] sm:text-[68px] md:text-[94px] lg:text-[108px] xl:text-[116px]"
                  opacity={anotherOpacity}
                  y={anotherY}
                  blur={anotherBlur}
                >
                  ANOTHER
                </StoryLine>

                <StoryLine
                  className="text-[46px] font-medium uppercase leading-[0.94] tracking-[0.07em] text-white sm:text-[68px] md:text-[94px] lg:text-[108px] xl:text-[116px]"
                  opacity={portfolioOpacity}
                  y={portfolioY}
                >
                  PORTFOLIO.
                </StoryLine>
              </div>
            </div>

            <StoryLine
              className="mx-auto mt-16 max-w-[760px] text-[22px] font-medium leading-[1.45] tracking-[-0.03em] text-white/72 md:mt-20 md:text-[34px]"
              opacity={responseOpacity}
              y={responseY}
            >
              So I built a record of experiments.
            </StoryLine>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
