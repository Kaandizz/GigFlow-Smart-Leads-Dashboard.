# GigFlow UI Design Reference

HashiCorp marketing-inspired dark system for the Smart Leads Dashboard.

## Principles

- Black canvas (`#000000`), charcoal cards (`#15181e`, `#1c2128`)
- Elevation via surface lift, not drop shadows
- Product accent colors on status/source badges only
- Inter 500/600/700 as hashicorpSans substitute
- 8px CTA corners (`rounded-md`)
- Eyebrow labels above major sections

## Status → Accent

| Status | Color |
|--------|-------|
| new | Waypoint cyan |
| contacted | Vagrant blue |
| qualified | Nomad green |
| lost | Consul red |

## Source → Accent

| Source | Color |
|--------|-------|
| website | Terraform purple |
| instagram | Boundary coral |
| referral | Vault yellow |

## Components

- `button-primary` — white CTA
- `button-secondary` — surface-2 CTA
- `feature-card` — surface-1 container
- `product-pill` — colored badge
- `text-input` — form fields with blue focus ring

See `src/styles/tokens.css` for CSS variables.
