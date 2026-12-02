import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  download?: boolean | string;
  external?: boolean;
  type?: "button" | "submit";
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  download,
  external,
  type = "button",
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
    variant === "primary" &&
      "bg-accent text-background hover:bg-accent/90 hover:shadow-glow-sm",
    variant === "secondary" &&
      "border border-border-strong bg-transparent text-white hover:border-accent hover:text-accent hover:shadow-glow-sm",
    variant === "ghost" && "text-foreground-muted hover:text-accent",
    className,
  );

  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={styles}
          target={external || href.startsWith("http") ? "_blank" : undefined}
          rel={external || href.startsWith("http") ? "noopener noreferrer" : undefined}
          download={download || undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={styles} download={download || undefined}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
