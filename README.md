



## Main Keyword

- lacak nomor
- lacak wa nomor
- melacak nomor
- pelacak nomor
- cek posisi nomor
- lacak hp hilang lewat nomor
- lacak lokasi nomor hlr
- lokasi lokasi nomor penipu
- cek rekening penipu
- cek lokasi nomor tidak dikenal
- lacak hp hilang lewat nomor atau imei

## Hasil audit

### File tidak digunakan

**File benar-benar mati:**
- `src/lib/i18n.ts` — tidak ada satupun import (locale handling ternyata tidak dipakai).
- `src/components/navbar/index.ts` — barrel file, tidak ada yang import (Navbar selalu di-import langsung via `@/components/navbar/navbar`).
- `src/hooks/use-mobile.tsx` — hanya dipakai `ui/sidebar.tsx` yang sendiri tidak terpakai.

`src/components/ui/*` — shadcn boilerplate yang tidak pernah di-import (yang benar-benar dipakai hanya: `avatar`, `badge`, `button`, `input`, `marquee`, `navigation-menu`, `sheet`, `animated-grid-pattern`):

accordion, alert, alert-dialog, aspect-ratio, calendar, card, carousel,
chart, checkbox, collapsible, command, context-menu, dialog, drawer,
dropdown-menu, form, hover-card, input-otp, label, menubar, pagination,
popover, progress, radio-group, resizable, scroll-area, select, separator,
sidebar, skeleton, slider, sonner, switch, table, tabs, textarea,
toggle, toggle-group, tooltip