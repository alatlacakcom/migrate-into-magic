import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
  prefetch?: boolean;
  scroll?: boolean;
  replace?: boolean;
};

// Compatibility Link kept from the previous Next.js/TanStack code base. In the
// static Astro build every navigation is a plain document request, so this is a
// thin wrapper around an anchor element.
const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { href, prefetch: _p, scroll: _s, replace: _r, ...rest },
  ref,
) {
  return <a ref={ref} href={href} {...rest} />;
});

export default Link;
