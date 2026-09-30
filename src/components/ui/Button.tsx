import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-terracotta text-ivory hover:bg-terracotta-deep",
  ghost:
    "border border-azur text-azur hover:bg-azur hover:text-ivory",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors";

export function Button({
  href,
  variant = "primary",
  children,
  ...rest
}: {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const className = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]}`;

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...rest}>
      {children}
    </button>
  );
}

export default Button;
