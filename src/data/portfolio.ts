export interface SuppliedProject {
  id: string;
  displayUrl: string;
  href: string;
}

export const PORTFOLIO_DATA = {
  completedCount: 52,
  projects: [
    {
      id: 'webnovastudio',
      displayUrl: 'webnovastudio.unaux.com',
      href: 'https://webnovastudio.unaux.com',
    },
    {
      id: 'krushnakrushiseva',
      displayUrl: 'krushnakrushiseva.liveblog365.com',
      href: 'https://krushnakrushiseva.liveblog365.com',
    },
    {
      id: 'krushnaclinic1',
      displayUrl: 'krushnaclinic1.liveblog365.com',
      href: 'https://krushnaclinic1.liveblog365.com',
    },
  ] satisfies readonly SuppliedProject[],
} as const;
