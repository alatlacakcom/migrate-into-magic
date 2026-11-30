import { Link as RouterLink } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children?: ReactNode;
  prefetch?: boolean;
  scroll?: boolean;
  replace?: boolean;
};

// Compatibility Link: keeps next/link's `href` API on top of TanStack Router.
const Link = forwardRef<HTMLAnchorElement, Props>(function Link(
  { href, prefetch: _p, scroll: _s, replace, ...rest },
  ref,
) {
  const external = /^(https?:|mailto:|tel:|#)/.test(href) || rest.target === "_blank";
  if (external) return <a ref={ref} href={href} {...rest} />;
  const [path = "/", hash] = href.split("#");
  return (
    <RouterLink
      ref={ref}
      to={path as string}
      {...(hash ? { hash } : {})}
      {...(replace ? { replace } : {})}
      {...(rest as Record<string, unknown>)}
    />
  );
});

export default Link;
