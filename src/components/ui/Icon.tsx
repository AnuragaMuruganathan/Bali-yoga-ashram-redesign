import { icons, type LucideProps } from "lucide-react";

// Server-only: resolves a lucide icon by its PascalCase name from data files.
export function Icon({ name, ...props }: { name?: string } & LucideProps) {
  const Cmp = (name && icons[name as keyof typeof icons]) || icons.Sparkles;
  return <Cmp aria-hidden strokeWidth={1.5} {...props} />;
}
