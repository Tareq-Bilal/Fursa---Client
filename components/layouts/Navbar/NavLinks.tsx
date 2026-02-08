import Link from "next/link";

interface NavLink {
  href: string;
  label: string;
}

interface NavLinksProps {
  items: NavLink[];
  className?: string;
}

export default function NavLinks({ items, className = "" }: NavLinksProps) {
  return (
    <>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`inline-flex h-10 items-center justify-center rounded-md px-5 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}
