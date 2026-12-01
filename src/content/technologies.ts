export type TechnologyIcon =
  | "flutter"
  | "laravel"
  | "nextjs"
  | "mysql"
  | "database"
  | "dotnet";

export type Technology = {
  name: string;
  category: string;
  description: string;
  color: string;
  icon: TechnologyIcon;
};

export const technologies: Technology[] = [
  {
    name: "Flutter",
    category: "Mobile apps",
    description:
      "Cross-platform Android and iOS apps built from one shared codebase.",
    color: "#02569B",
    icon: "flutter",
  },
  {
    name: "Laravel",
    category: "Web apps & APIs",
    description:
      "Secure PHP applications, admin dashboards and REST APIs for growing teams.",
    color: "#FF2D20",
    icon: "laravel",
  },
  {
    name: "Next.js",
    category: "Web platforms",
    description:
      "Fast, SEO-friendly React sites and full-stack web applications.",
    color: "#000000",
    icon: "nextjs",
  },
  {
    name: "SQL Server",
    category: "Databases",
    description:
      "Reliable relational data for business-critical systems and reporting.",
    color: "#CC2927",
    icon: "database",
  },
  {
    name: "MySQL",
    category: "Databases",
    description:
      "Open-source databases for web apps, portals and internal tools.",
    color: "#4479A1",
    icon: "mysql",
  },
  {
    name: "C# & WinForms",
    category: "Desktop · Visual Studio",
    description:
      "Windows line-of-business applications built with C# and WinForms in Visual Studio.",
    color: "#512BD4",
    icon: "dotnet",
  },
];
