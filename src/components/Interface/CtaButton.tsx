import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface CtaButtonProps {
  text: string;
  href: string;
  className?: string;
  icon?: LucideIcon;
}

const CtaButton: React.FC<CtaButtonProps> = ({
  text,
  href,
  className = "",
  icon: Icon = ArrowRight,
}) => {
  return (
    <a
      href={href}
      className={`relative group inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-4 rounded-lg font-poppins tracking-wide text-white bg-[#111] transition-all duration-200 ease-in-out font-medium shadow-sm cursor-pointer overflow-hidden ${className}`}
    >
      {/* Glowing border animation */}
      <span className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-yellow-400 z-10"></span>
      <span className="absolute inset-0 z-0 rounded-lg before:absolute before:inset-0 before:rounded-lg before:bg-linear-to-r before:from-yellow-400 before:to-yellow-600 before:animate-glow-border" />
      
      {/* Content */}
      <span className="relative z-20 flex items-center">
        {text}
        <Icon className="ml-2 transition-transform duration-300 group-hover:translate-x-1" size={22} />
      </span>
    </a>
  );
};

export default CtaButton;
