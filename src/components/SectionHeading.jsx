const SectionHeading = ({ eyebrow, title, description, align = 'center' }) => {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignment} max-w-2xl mb-12 md:mb-16 animate-fadeUp`}>
      {eyebrow && (
        <span className="text-secondary font-body font-semibold tracking-[0.2em] uppercase text-xs mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-primary-dark leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-ink/70 leading-relaxed">{description}</p>
      )}
    </div>
  );
};

export default SectionHeading;
