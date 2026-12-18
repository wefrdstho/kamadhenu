import type { ReactNode } from "react";

interface PageIntroProps {
  title: ReactNode;
  description: string;
}

export function PageIntro({ title, description }: PageIntroProps) {
  return (
    <header className="page-intro">
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
    </header>
  );
}
