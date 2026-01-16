import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  href?: string;
}

const Button = React.forwardRef<HTMLButtonElement & HTMLAnchorElement, ButtonProps>(
  ({ className = "", variant = "default", size = "default", href, ...props }, ref) => {
    let variantClasses = "";
    let sizeClasses = "";

    // Variant styles
    switch (variant) {
      case "outline":
        variantClasses = "border border-slate-200 bg-white hover:bg-primaryred";
        break;
      case "ghost":
        variantClasses = "hover:bg-slate-100 hover:text-slate-900";
        break;
      case "link":
        variantClasses = "text-slate-900 underline-offset-4 hover:underline";
        break;
      case "default":
      default:
        variantClasses = "bg-slate-900 text-slate-50 hover:bg-primaryred";
        break;
    }

    // Size styles
    switch (size) {
      case "sm":
        sizeClasses = "h-9 rounded-md px-3";
        break;
      case "lg":
        sizeClasses = "h-11 rounded-md px-8";
        break;
      case "icon":
        sizeClasses = "h-10 w-10";
        break;
      case "default":
      default:
        sizeClasses = "px-5 py-2.5";
        break;
    }

    const baseClasses = `
      inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium font-inter
      ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 
      focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
    `;

    const finalClassName = `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`.trim();

    if (href) {
      return (
        <a href={href} className={finalClassName} ref={ref as any} {...(props as any)} />
      );
    }

    return (
      <button ref={ref} className={finalClassName} {...props} />
    );
  }
);

Button.displayName = "Button";

export { Button };