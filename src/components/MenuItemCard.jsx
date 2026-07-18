const MenuItemCard = ({ item }) => {
  const { title, description, price, image, category } = item;

  return (
    <article className="group flex gap-4 bg-white rounded-xl2 shadow-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-col justify-center min-w-0">
        <span className="text-[10px] uppercase tracking-wide text-secondary font-semibold">
          {category}
        </span>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-primary-dark truncate">{title}</h3>
        </div>
        <p className="text-sm text-ink/60 leading-snug line-clamp-2">{description}</p>
        <span className="mt-1 font-semibold text-primary">${price}</span>
      </div>
    </article>
  );
};

export default MenuItemCard;
