import Button from "./Button";

const ProductCard = ({ product }) => {
  const { name, description, price, image } = product;

  return (
    <article className="group bg-white rounded-xl2 shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft flex flex-col">
      <div className="overflow-hidden aspect-4/3">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="flex-1 flex flex-col justify-between gap-3 p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-primary-dark">
              {name}
            </h3>
            <span className="font-body font-semibold text-secondary whitespace-nowrap">
              ${price}
            </span>
          </div>
          <p className="mt-2 text-sm text-ink/65 leading-relaxed">
            {description}
          </p>
        </div>
        <Button
          as="a"
          href="#contact"
          variant="primary"
          className="mt-4 w-full rounded-full border border-primary/30 py-2.5 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-white cursor-pointer"
        >
          Order Now
        </Button>
      </div>
    </article>
  );
};

export default ProductCard;
