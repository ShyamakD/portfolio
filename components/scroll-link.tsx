"use client";

import type { MouseEvent, ReactNode } from "react";

type ScrollLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onclick?: () => void;
};

export function ScrollLink({
  href,
  className,
  children,
  onclick,
}: ScrollLinkProps) {
  const isHashLink = href.startsWith("#");
  const isExternalLink =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:");

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onclick?.();

    if (!isHashLink) {
      return;
    }

    event.preventDefault();

    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
      return;
    }

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", href);
  };

  return (
    <a
      href={href}
      className={className}
      onClick={handleClick}
      target={isExternalLink ? "_blank" : undefined}
      rel={isExternalLink ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
