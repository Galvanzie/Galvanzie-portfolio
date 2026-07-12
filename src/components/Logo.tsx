type LogoProps = {
  size?: number;
  className?: string;
  variant?: 'default' | 'mono' | 'outline';
};

const Logo = ({ size = 40, className = '' }: LogoProps) => {
  return (
    <img
      src="/galvanzie-portfolio/logo.jpg"
      alt="Galvanzie"
      width={size}
      height={size}
      className={`w-full h-full object-cover rounded-full ${className}`}
    />
  );
};

export default Logo;
