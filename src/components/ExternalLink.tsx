import type { ReactNode } from 'react';

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** Opens http(s) links in a new tab. Mailto and same-site paths stay in this tab. */
export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  const external = href.startsWith('http://') || href.startsWith('https://');

  return (
    <a
      className={className}
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
