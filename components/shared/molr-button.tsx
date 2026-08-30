
import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: ReactNode;
  className?: string;
};

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

type MolrButtonProps = ButtonProps | LinkProps;

const baseClasses = cn(
  "molr-interactive",
  "inline-flex min-h-12 items-center justify-center",
  "gap-2 rounded-full px-6",
  "text-sm font-semibold",
  "select-none cursor-pointer",
  "transition-all duration-300",
  "disabled:pointer-events-none disabled:opacity-50",
  "bg-primary text-primary-foreground",
  "shadow-[0_12px_32px_rgba(0,0,0,0.12)]",
  "hover:-translate-y-0.5",
  "hover:shadow-[0_16px_36px_rgba(0,0,0,0.16)]",
);

export function MolrButton(props: MolrButtonProps) {
  if ("href" in props && props.href) {
    const {
      children,
      className,
      href,
      target,
      rel,
      ...linkProps
    } = props;

    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        className={cn(baseClasses, className)}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonProps;

  const {
    children,
    className,
    ...rest
  } = buttonProps;

  return (
    <button
      type="button"
      className={cn(baseClasses, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
