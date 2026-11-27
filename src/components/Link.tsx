"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";

// Drop-in replacement for next/link that only prefetches on intent
// (hover / touch), never on viewport entry.
//
// Why: next/link prefetches every link the moment it scrolls into view. A city
// page renders ~40 links (header, footer, 15 place cards, related cities), so a
// single page view fired 30–45 extra edge requests — the main reason the Vercel
// Hobby plan hit its 1M edge-request cap (Nov 2026) and every deployment was
// disabled. Prefetching on hover keeps navigation snappy for links people
// actually aim at, at a fraction of the requests.
//
// Note: prefetch={false} on next/link also disables its built-in hover
// prefetch, so we trigger router.prefetch() ourselves, once per link.
type Props = ComponentProps<typeof NextLink>;

export default function Link({ prefetch, onMouseEnter, onTouchStart, href, ...rest }: Props) {
  const router = useRouter();
  const done = useRef(false);

  // An explicit prefetch prop wins (e.g. prefetch={true} for a critical CTA).
  if (prefetch !== undefined && prefetch !== null) {
    return <NextLink href={href} prefetch={prefetch} onMouseEnter={onMouseEnter} onTouchStart={onTouchStart} {...rest} />;
  }

  const intent = () => {
    if (done.current) return;
    done.current = true;
    const url = typeof href === "string" ? href : href.pathname ?? "";
    // Only internal routes can be prefetched.
    if (url.startsWith("/")) router.prefetch(url);
  };

  return (
    <NextLink
      href={href}
      prefetch={false}
      onMouseEnter={(e) => {
        intent();
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        intent();
        onTouchStart?.(e);
      }}
      {...rest}
    />
  );
}
