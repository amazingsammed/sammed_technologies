import {
  Boxes,
  Code2,
  Database,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  code: Code2,
  smartphone: Smartphone,
  database: Database,
  cube: Boxes,
  wrench: Wrench,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
