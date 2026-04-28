"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--background)] pt-32 pb-20">
      <div className="absolute left-0 top-0 h-full w-[38%] bg-[var(--forest)]" />

      <div className="container relative z-10 grid min-h-[650px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65 }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--cream)] p-3 shadow-[0_25px_70px_rgba(20,32,23,0.18)] md:h-[560px]">
            <img
              src="/images/hero.jpg"
              alt="Tree removal and storm cleanup in Central Arkansas"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>

         <div className="absolute -right-4 -bottom-6 max-w-xs rounded-[2rem] bg-[var(--cream)] p-6 shadow-xl">
  <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--gold)]">
    Local Service
  </p>
  <p className="mt-2 text-2xl font-bold leading-tight text-[var(--forest)]">
    Tree work, firewood, chimney sweeps, and property help from one local number.
  </p>
</div>
        </motion.div>

        {/* TEXT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="order-1 max-w-2xl text-left lg:order-2"
        >
          <p className="eyebrow mb-5">
  Tree Removal • Firewood • Property Services
</p>

          <h1 className="text-5xl font-bold leading-[0.95] text-[var(--forest)] md:text-7xl">
  Cesar Aguirre
</h1>

<p className="mt-3 text-lg font-semibold tracking-[0.2em] uppercase text-[var(--brown)]">
  Evergreen Solutions
</p>

<p className="mt-7 max-w-xl text-lg leading-8 text-neutral-700 md:text-xl">
  Tree removal, firewood delivery, chimney sweeps, and general property services 
  across Central Arkansas. One call gets it handled.
</p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="tel:15017621842" className="btn-primary">
              Call 501-762-1842
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-[var(--forest)]/20 px-6 py-4 font-bold text-[var(--forest)] transition hover:bg-[var(--forest)] hover:text-[var(--cream)]"
            >
              View Services
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4">
            {["Fast Response", "Free Quotes", "Local Service", "No Shortcuts"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--cream)] p-4 shadow-sm"
                >
                  <p className="text-sm font-extrabold text-[var(--forest)]">
                    {item}
                  </p>
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}