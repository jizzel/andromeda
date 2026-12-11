"use client";

import { motion } from "framer-motion";
import { ChevronDown, CalendarDays } from "lucide-react";
import { formatDate } from "@/lib/dates";
import Image from "next/image";

interface ProposalHeroProps {
  title: string;
  subtitle: string;
  clientName: string;
  backgroundImage: string;
  issuedAt?: string;
}

export function ProposalHero({ title, subtitle, clientName, backgroundImage, issuedAt }: ProposalHeroProps) {
  const formattedIssuedAt = issuedAt ? formatDate(issuedAt) : null;
  const scrollToContent = () => {
    const overviewSection = document.getElementById("overview");
    if (overviewSection) {
      overviewSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="print-cover relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt="Hotel exterior"
          fill
          sizes="100vw"
          className="object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[var(--andromeda-primary)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium tracking-wider uppercase bg-[var(--andromeda-on-photo)]/15 text-[var(--andromeda-on-photo)] rounded-full border border-[var(--andromeda-on-photo)]/30">
            Proposal
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-white/80 mb-2"
        >
          {subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xl md:text-2xl font-semibold text-[var(--andromeda-on-photo)]"
        >
          {clientName}
        </motion.p>

        {formattedIssuedAt && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center justify-center gap-2 mt-6 text-sm text-white/50"
          >
            <CalendarDays size={14} />
            <span>Prepared on {formattedIssuedAt}</span>
          </motion.div>
        )}
      </div>

      {/* Scroll Indicator: sits where the overlay fades into the page
          background, so it takes the page's text colour in light mode. */}
      <motion.button
        onClick={scrollToContent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="print:hidden absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white light:text-ink/70 light:hover:text-ink transition-colors cursor-pointer"
        aria-label="Scroll to content"
      >
        <span className="text-sm tracking-wider uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.button>
    </section>
  );
}
