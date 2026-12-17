import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { useRouter, withBasePath } from '../lib/router';

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  onNavigate?: () => void;
}

export function AppLink({
  href,
  onClick,
  onNavigate,
  children,
  ...rest
}: AppLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      return;
    }

    event.preventDefault();
    onNavigate?.();
    navigate(href);
  };

  const resolvedHref =
    href.startsWith('/') && !href.startsWith('//') ? withBasePath(href) : href;

  return (
    <a href={resolvedHref} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
