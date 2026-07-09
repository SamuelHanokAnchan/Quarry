<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Responsive design convention

Every UI component must be mobile-optimized from the start, not patched in afterward.

**Mobile means compact, not "desktop but stacked and huge."** Don't just let desktop sizes flow full-width on small screens — that produces bloated, long-scrolling pages that read as generic/unfinished. Instead, scale down deliberately:

- Base (mobile) styles use the smaller size; add `sm:`/`md:` variants to size *up* for larger screens — e.g. `text-xs sm:text-sm`, `px-3 py-1.5 sm:px-4 sm:py-2`, `gap-2 sm:gap-3`.
- Tighten container padding, heading sizes, gaps, and icon sizes together on mobile — not just font size in isolation.
- For icons from `lucide-react`, prefer `className="h-4 w-4 sm:h-5 sm:w-5"` over the fixed `size` prop when the icon needs to shrink on mobile (the `size` prop can't take responsive Tailwind classes).
- Test the actual mobile viewport (not just resize-the-desktop-layout) before calling a component done.

This applies to every new component going forward, by default — don't wait to be asked per-component.

