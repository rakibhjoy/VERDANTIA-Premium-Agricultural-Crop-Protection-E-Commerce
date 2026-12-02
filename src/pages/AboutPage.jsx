import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Microscope, Leaf, ArrowRight } from 'lucide-react';
import { RevealText, ParallaxImage, FadeUp } from '../components/MotionPrimitives';

export default function AboutPage() {
  return (
    <div className="pt-20 bg-ivory min-h-screen">
      <section className="bg-forest text-ivory py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-eyebrow text-gold mb-4">
              Our Charter
            </p>
            <RevealText as="h1" className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03]">
              Building Trust Into Every Acre of Bangladesh.
            </RevealText>
            <p className="text-base text-ivory/80 mt-6 max-w-xl leading-relaxed">
              Verdantia Agro Sciences bridges world-class crop protection chemistry, regenerative
              soil nutrition, and practical field agronomy—delivered directly to growers across all
              64 districts.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] border border-ivory/20 overflow-hidden">
              <ParallaxImage
                src="./images/story-farmer.jpg"
                alt="Bangladeshi grower in sunlit rice field"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-20 lg:py-28">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              title: '100% Authentic Supply Chain',
              desc: 'Every SKU is procured directly from authorized manufacturer depots with intact hologram seals and traceable DAE registration numbers.',
            },
            {
              icon: Microscope,
              title: 'Agronomy-First Retail',
              desc: 'We never push unnecessary sprays. Our B.Sc. Agriculture advisors recommend precise dosages, rotation schedules, and strict pre-harvest intervals.',
            },
            {
              icon: Leaf,
              title: 'Responsible Stewardship',
              desc: 'We actively promote IPM pheromone traps, organic humates, and pollinator-safe application timing to preserve Bengal’s delta ecology.',
            },
          ].map(({ icon: Icon, title, desc }, idx) => (
            <FadeUp
              key={title}
              delay={idx * 0.08}
              className="bg-cream/65 border border-forest/10 p-8 space-y-4"
            >
              <Icon className="w-8 h-8 text-emerald-brand" strokeWidth={1.5} />
              <h2 className="font-serif text-3xl text-forest">{title}</h2>
              <p className="text-sm text-charcoal/75 leading-relaxed">{desc}</p>
            </FadeUp>
          ))}
        </div>

        <div className="mt-16 bg-forest text-ivory p-10 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h3 className="font-serif text-3xl sm:text-4xl">Ready to elevate your next season?</h3>
            <p className="text-sm text-ivory/75 mt-2">
              Browse verified crop protection or speak directly with our Dhaka agronomy desk.
            </p>
          </div>
          <Link
            to="/shop"
            className="bg-gold text-forest hover:bg-ivory transition-colors px-8 py-4 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shrink-0"
          >
            Explore Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

