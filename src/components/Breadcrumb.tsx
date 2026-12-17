import type { BreadcrumbItem } from '../lib/seo';
import { AppLink } from './AppLink';

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  if (items.length <= 1) return null;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="breadcrumb-item">
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <AppLink href={item.path} className="breadcrumb-link">
                  {item.name}
                </AppLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
