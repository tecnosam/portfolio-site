"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LineReveal, easeOutExpo } from "@/components/motion/Reveal";
import Magnetic from "@/components/motion/Magnetic";
import LocalTime from "@/components/ui/LocalTime";
import useMediaQuery from "@/components/motion/useMediaQuery";
import DownloadResumeLink from "@/components/ui/DownloadResumeLink";
import { profile, yearsClaims } from "@/lib/data";

const SignalField = dynamic(() => import("@/components/three/SignalField"), { ssr: false });

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: easeOutExpo, delay },
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const filter = useTransform(scrollYProgress, [0, 0.75], ["blur(0px)", "blur(10px)"]);
  // Re-blurring the headline on every scroll frame is too heavy for phones; they get the fade only.
  const finePointer = useMediaQuery("(pointer: fine)");

  return (
    <section ref={ref} className="relative -mt-16 h-svh min-h-[680px] overflow-hidden">
      <SignalField className="absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-base-100 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-base-100 via-base-100/70 to-transparent" />

      <motion.div
        style={finePointer ? { y, opacity, filter } : { y, opacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-5 pb-8 pt-28 md:px-8"
      >
        <motion.div {...fadeIn(0.9)} className="flex items-start justify-between gap-6 eyebrow">
          <span className="leading-relaxed">
            Samuel Abolo<br />AI Platform Engineer
          </span>
          <span className="text-right leading-relaxed">
            <span className="inline-flex items-center gap-2 normal-case tracking-normal text-base-content/70">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative size-1.5 rounded-full bg-primary" />
              </span>
              {profile.availability}
            </span>
            <br />
            <LocalTime />
          </span>
        </motion.div>

        <div className="mt-auto">
          <h1
            className="font-display font-medium leading-[0.9] tracking-[-0.055em] text-[clamp(2.9rem,8.2vw,8.5rem)]"
          >
            <LineReveal
              delay={0.15}
              stagger={0.12}
              lines={[
                "I turn AI strategy",
                <span key="into" className="block pl-[0.9em] text-base-content/35">into production</span>,
                <span key="platforms" className="block">
                  AI platforms<span className="text-primary">.</span>
                </span>,
              ]}
            />
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
            <motion.p {...fadeIn(0.7)} className="md:col-span-5 text-lg leading-relaxed text-base-content/65">
              {profile.subline}
              <span className="mt-3 block text-sm text-base-content/45">{profile.locationLine}</span>
            </motion.p>

            <motion.div {...fadeIn(0.85)} className="md:col-span-6 md:col-start-7 flex flex-wrap items-center gap-3 md:justify-end">
              <Magnetic>
                <a href={profile.bookingHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg gap-2 px-7 font-medium">
                  Book a 30 min call <ArrowRight size={17} />
                </a>
              </Magnetic>
              <Magnetic>
                <DownloadResumeLink source="hero" />
              </Magnetic>
              <Link
                href="/ask-sam"
                className="ml-1 text-sm text-base-content/50 underline decoration-base-content/20 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
              >
                Ask my AI about me
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div {...fadeIn(1.2)} className="mt-12 flex items-center justify-between eyebrow">
          <span className="flex items-center gap-3">
            <span className="relative block h-8 w-px overflow-hidden bg-base-content/10">
              <span className="animate-scroll-cue absolute inset-0 bg-base-content/70" />
            </span>
            Scroll
          </span>
          <span>{yearsClaims.software}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
