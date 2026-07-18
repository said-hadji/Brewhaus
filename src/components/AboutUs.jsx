import Button from './Button.jsx';

const stats = [
  { id: 1, value: '12+', label: 'Years in Business' },
  { id: 2, value: '25', label: 'Origin Partners' },
  { id: 3, value: '40k+', label: 'Cups a Year' },
];

const AboutUs = () => {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-14 items-center">
        <div className="relative order-2 md:order-1">
          <img
            src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=900&auto=format&fit=crop"
            alt="Interior of Brewhaus coffee shop with wooden tables"
            className="w-full rounded-xl2 shadow-soft object-cover aspect-[4/5]"
          />
          <div className="absolute -bottom-6 -right-6 hidden sm:flex bg-primary text-white rounded-2xl shadow-card px-6 py-5 flex-col items-center">
            <span className="text-2xl font-display font-semibold">1998</span>
            <span className="text-xs uppercase tracking-wide text-accent">Est.</span>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <span className="text-secondary font-semibold tracking-[0.2em] uppercase text-xs mb-3 block">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-primary-dark leading-tight">
            Brewed with patience, served with care
          </h2>
          <p className="mt-5 text-base text-ink/70 leading-relaxed">
            What began as a single roasting drum in a garage has grown into a neighborhood
            fixture. We still hand-select every lot, cup each batch before it goes on the menu,
            and train our baristas to treat every pour like it's the first one of the day.
          </p>
          <p className="mt-4 text-base text-ink/70 leading-relaxed">
            Today, Brewhaus works directly with 25 farming partners across three continents,
            paying above fair-trade rates and roasting in small batches to keep every cup
            consistent.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center sm:text-left">
                <p className="text-2xl sm:text-3xl font-display font-semibold text-primary-dark">
                  {stat.value}
                </p>
                <p className="text-xs text-ink/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-9">
            <Button variant="primary">Read More</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
