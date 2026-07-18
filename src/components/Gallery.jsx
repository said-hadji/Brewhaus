import galleryImages from '../data/galleryImages.js';
import SectionHeading from './SectionHeading.jsx';

const Gallery = () => {
  return (
    <section className="py-20 md:py-28 bg-accent/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Inside Brewhaus"
          title="Gallery"
          description="A few moments from behind the counter and around the room."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] sm:auto-rows-[180px] gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className={`group overflow-hidden rounded-xl2 ${image.span || ''}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
