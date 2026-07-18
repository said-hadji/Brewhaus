const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const variants = {
  primary:
    'bg-primary text-white shadow-soft hover:bg-primary-dark hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-transparent text-primary border border-primary/40 hover:bg-primary hover:text-white hover:-translate-y-0.5 active:translate-y-0',
  light:
    'bg-white text-primary shadow-soft hover:bg-accent hover:-translate-y-0.5 active:translate-y-0',
};

const Button = ({ children, variant = 'primary', as = 'button', href, className = '', ...props }) => {
  const styles = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (as === 'a') {
    return (
      <a href={href} className={styles} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
};

export default Button;
