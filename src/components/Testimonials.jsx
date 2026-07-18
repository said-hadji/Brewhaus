import { useRef, useState } from 'react';
import testimonials from '../data/testimonials.js';
import SectionHeading from './SectionHeading.jsx';
import TestimonialCard from './TestimonialCard.jsx';

const Testimonials = () => {
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const [isPointerDown, setIsPointerDown] = useState(false);

  const handlePointerDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    isDragging.current = true;
    setIsPointerDown(true);
    startX.current = e.pageX;
    scrollStart.current = track.scrollLeft;
    track.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current || !trackRef.current) return;
    const delta = e.pageX - startX.current;
    trackRef.current.scrollLeft = scrollStart.current - delta;
  };

  const endDrag = () => {
    isDragging.current = false;
    setIsPointerDown(false);
  };

  return (
    <section id="testimonials" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kind Words"
          title="What Our Customers Say"
          description="Real reviews from the people who keep coming back for another cup."
        />
      </div>

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className={`flex gap-6 overflow-x-auto px-5 sm:px-8 pb-4 max-w-7xl mx-auto select-none scrollBar ${
          isPointerDown ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
        style={{ scrollBehavior: isPointerDown ? 'auto' : 'smooth' }}
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;