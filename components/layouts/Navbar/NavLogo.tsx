import Link from "next/link";

export default function NavLogo() {
  return (
    <Link
      href="/"
      className="flex items-center space-x-2 hover:opacity-90 transition-opacity"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-background">
        <span className="text-lg font-bold">F</span>
      </div>
      <span className="font-bold text-xl">Fursa</span>
    </Link>
  );
}
