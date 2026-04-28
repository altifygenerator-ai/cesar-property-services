"use client";

import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Tree Removal",
      text: "Safe removal of fallen, damaged, or problem trees around your home or property.",
    },
    {
      title: "Storm Cleanup",
      text: "Cleanup for downed limbs, debris, and storm-damaged areas that need handled quickly.",
    },
    {
      title: "Firewood Delivery",
      text: "Firewood delivered locally for homes, cabins, and outdoor use.",
    },
    {
      title: "Chimney Sweep",
      text: "Seasonal chimney cleaning to keep things safe and ready for colder weather.",
    },
    {
      title: "De-Icing Services",
      text: "Help with ice and winter conditions when weather hits hard.",
    },
    {
      title: "Property Services",
      text: "General property cleanup, maintenance, and small improvement work.",
    },
  ];

  return (
    <section id="services" className="section bg-[var(--background)]">
      <div className="container grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        
        {/* LEFT COLUMN */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Services</p>
          <h2 className="text-4xl font-bold leading-tight text-[var(--forest)] md:text-6xl">
            The kind of work people usually need handled now.
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-700">
            Tree issues, storm cleanup, firewood, chimney sweeps, and property help
            from one local number.
          </p>
        </div>

        {/* RIGHT COLUMN */}
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
           className={`rounded-[2rem] border border-[var(--border)] bg-[var(--cream)] p-7 shadow-lg transition hover:-translate-y-1 
shadow-[0_10px_30px_rgba(20,32,23,0.08),0_0_0_1px_rgba(111,143,69,0.15)]
hover:shadow-[0_20px_50px_rgba(20,32,23,0.12),0_0_20px_rgba(111,143,69,0.25)]
${index % 2 === 1 ? "md:translate-y-8" : ""}`}
            >
              <p className="mb-6 text-sm font-black text-[var(--gold)]">
                0{index + 1}
              </p>

              <h3 className="text-2xl font-bold text-[var(--forest)]">
                {service.title}
              </h3>

              <p className="mt-4 leading-7 text-neutral-700">
                {service.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}