import { motion } from "framer-motion";
import FadeUp from "../components/motion/FadeUp";

export default function ProjectsTriggerPosterSection() {
  return (
    <section className="flex min-h-[70vh] items-center border-b border-white/[0.04] py-20" aria-label="Projects transition poster">
      <motion.div
        className="w-full"
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.05 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <FadeUp delay={0.02}>
          <div className="max-w-[1040px]">
            <h2 className="text-[56px] font-medium leading-[0.96] tracking-[-0.06em] text-ink sm:text-[74px] md:text-[110px]">
              MOST IDEAS
              <br />
              DIE HERE.
            </h2>
            <p className="mt-8 max-w-[420px] text-[18px] leading-[1.6] tracking-[-0.02em] text-ink-muted md:text-[22px]">
              The ones below didn&apos;t.
            </p>
          </div>
        </FadeUp>
      </motion.div>
    </section>
  );
}
