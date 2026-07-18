import { ArrowRight, PlayCircle } from 'lucide-react';
import Button from './Button.jsx';

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      {/* decorative background shapes */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-accent/60 blur-3xl" />
        <div className="absolute top-40 -right-20 w-96 h-96 rounded-full bg-secondary/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-primary-dark mb-6">
            Small-batch Roastery
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-primary-dark leading-[1.08]">
            Roasted Slow.
            <br />
            <span className="text-secondary">Poured Right.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-ink/70 max-w-md leading-relaxed">
            Brewhaus is a neighborhood coffee house serving single-origin beans, handcrafted
            espresso, and pastries baked fresh every morning.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button as="a" href="#menu" variant="primary">
              Explore Menu <ArrowRight size={16} />
            </Button>
            <Button as="a" href="#about" variant="secondary">
              <PlayCircle size={18} /> Our Story
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="text-2xl font-display font-semibold text-primary-dark">12+</p>
              <p className="text-xs text-ink/60 uppercase tracking-wide">Years Roasting</p>
            </div>
            <div className="w-px h-10 bg-primary/15" />
            <div>
              <p className="text-2xl font-display font-semibold text-primary-dark">40k+</p>
              <p className="text-xs text-ink/60 uppercase tracking-wide">Cups Served / Year</p>
            </div>
          </div>
        </div>

        <div className="relative animate-fadeUp [animation-delay:150ms] opacity-0">
          <div className="relative mx-auto max-w-md">
            <div className="absolute inset-6 rounded-full bg-secondary/40 blur-2xl animate-floatSlow" />
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=900&auto=format&fit=crop"
              alt="Barista pouring a cup of specialty coffee"
              className="relative w-full rounded-xl2 shadow-soft object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card px-5 py-4 flex items-center gap-3 animate-floatSlow">
              <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-lg">☕</span>
              <div>
                <p className="text-sm font-semibold text-primary-dark">Fresh Daily</p>
                <p className="text-xs text-ink/60">Roasted this morning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
