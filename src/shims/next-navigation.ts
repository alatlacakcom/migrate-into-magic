import { useRouter as useTsRouter, useRouterState } from "@tanstack/react-router";

export function usePathname(): string {
  return useRouterState({ select: (s) => s.location.pathname });
}

export function useRouter() {
  const router = useTsRouter();
  return {
    push: (href: string) => router.navigate({ to: href }),
    replace: (href: string) => router.navigate({ to: href, replace: true }),
    back: () => router.history.back(),
    refresh: () => router.invalidate(),
  };
}
