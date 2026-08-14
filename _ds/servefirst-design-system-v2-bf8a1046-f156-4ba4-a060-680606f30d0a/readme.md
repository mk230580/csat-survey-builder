# ServeFirst Design System

> AI Customer Experience Software Platform — Design system for Web App, Tablet, Kiosk, Mobile, and Survey Form surfaces.

---

## Sources

| Resource | Location | Notes |
|---|---|---|
| **Figma Design System** | `.fig` file mounted as VFS | Full component library, tokens, icons — see `/README.md` in VFS |
| **shadcn/ui** | https://github.com/shadcn-ui/ui | Component patterns, CSS variable structure, button/badge/input source from `apps/v4/styles/base-luma/ui/` |
| **ServeFirst Website** | https://servefirst.co.uk | Product copy, brand descriptions |

Both the Figma file and shadcn/ui repo are recommended references for building on top of this design system. The Figma file (`New SF Design System for Claude Design.fig`) contains the full token variable set, all component variants, and icon definitions.

---

## Company Overview

**ServeFirst** is an AI-driven Customer Experience (CX) platform that unifies reviews, surveys, receipts and operational feedback into a single intelligence layer. It turns real-time customer data into smarter decisions across every channel.

**Products:**
- **Web App** — SaaS dashboard (1280px+) for analytics, reporting, and team management
- **Tablet App** — In-store operations screen (768–1024px), touch-optimised
- **Kiosk** — Feedback terminals (fixed screen), large touch targets
- **Mobile App** — iOS & Android companion app (375–428px)
- **Survey Form** — Single-page responsive feedback form
- **Mystery Shopping** — AI-powered audit insights
- **Asset Management** — Real-time tracking via mobile

**Industries:** Facilities Management · Retail · Hospitality · Health & Wellness · Franchise Businesses

**Services:** Audits · Feedback Terminals · Client Connect · Mystery Shopping · Martyn's Law · Asset Management

---

## CONTENT FUNDAMENTALS

### Voice & Tone
ServeFirst communication is **professional but warm** — it speaks like an expert colleague, not a corporate manual. The tone shifts slightly by surface:

- **Dashboard/Reports**: Factual, data-forward. Numbers and trends lead. "94% response rate — up 12% this month."
- **Survey/Kiosk**: Friendly, encouraging, brief. Short questions, zero jargon. "How was your visit today?"
- **Onboarding/Marketing**: Confident and forward-looking. "Turn every interaction into an insight."
- **Alerts/Errors**: Clear and actionable. Never blame the user. "Unable to sync — check your connection and try again."

### Casing
- **Headings**: Sentence case (not Title Case). "Feedback dashboard", not "Feedback Dashboard"
- **UI labels** (buttons, nav items, badges): Sentence case. "View all", "New survey", "Mark reviewed"
- **Metadata / status labels**: lowercase. "pending", "reviewed", "escalated"
- **Acronyms**: Always uppercase. NPS, CX, SaaS, AI
- **ALL CAPS**: Avoided in body copy. Acceptable for small section labels with wide tracking (e.g. table column headers)

### Pronoun & Perspective
- Speak to the operator **directly** in second person: "Your response rate", "Your locations"
- Survey and kiosk copy addresses the **customer**: "How was your visit?", "Thank you!"
- Never use "I" for the product. The product speaks impersonally or uses "we" for the company only.

### Emoji
- **Not used** in the web/tablet/kiosk UI or in data displays
- Acceptable in kiosk smiley-face rating UI (😞 😕 😐 🙂 😄) as established by the existing design
- Never used decoratively in headings or marketing copy within the product

### Numbers & Data
- Ratings formatted as "4.6 / 5" (space around slash)
- Percentages: no space — "94%"
- Large numbers: comma-separated — "4,821"
- NPS as a whole integer: "72", not "72.0"
- Dates: "Today, 14:32" / "Yesterday" / "12 Jun 2026"

---

## VISUAL FOUNDATIONS

### Brand Color
The single source of truth is **#4a2257** (`--sf-brand-500`, `--sf-primary`). All interactive elements — buttons, links, focus rings, active states, progress indicators — use this colour or a tonal step from it.

- **Primary action**: `--sf-brand-500` (#4a2257)
- **Hover state**: `--sf-brand-600` (#3d1c49) — always slightly darker
- **Pressed state**: `--sf-brand-700` (#31163b) — darker still
- **Subtle fill**: `--sf-brand-50` (#f5f0f7) — near-white tint for active nav items, hover backgrounds
- **Muted fill**: `--sf-brand-100` (#e8dbed) — badge backgrounds, selected states
- **Deep backgrounds** (dark theme, brand blocks): `--sf-brand-900` / `--sf-brand-950`
- **Multi-brand**: Aramark overrides `--sf-primary` → `#ef4444`. Switch via `data-sf-tenant="aramark"` on the root element. No component changes needed.

### Neutrals
Zinc-based grey scale. Surface backgrounds layer from `--sf-neutral-50` (lightest page) through `--sf-neutral-100` (secondary surface) to `--sf-neutral-200` (dividers, borders). Dark theme inverts this using `--sf-neutral-900` → `--sf-neutral-800` → `--sf-neutral-700`.

### Typography
- **Primary font**: **Poppins** (Regular 400, Medium 500, SemiBold 600, Bold 700)
  - Used for all headings, body copy, UI labels, and navigation
  - Currently loaded via Google Fonts — **upload TTF files to `assets/fonts/`** for production use (see CAVEATS)
- **Data / table font**: **Inter** — used where dense tabular data and numerical readability is important (Figma file shows Inter in tables and data grids at 12–16px)
- **Mono**: **Fira Code** — for code snippets and token display only

Display type sets the emotional tone: large, bold Poppins headings at -0.02 to -0.03em tracking feel modern and confident. Body copy at 0 tracking, comfortable 1.5–1.6 line-height.

### Backgrounds & Surfaces
- **Light theme**: White page (`#ffffff`) with secondary (`#fafafa`) and tertiary (`#f5f5f5`) step-ups for cards, sidebars, and table rows
- **Dark theme**: `#0a0a0a` → `#171717` → `#262626` layering
- **No full-bleed imagery** in product UI — imagery used in marketing/kiosk backgrounds only
- **No textures or patterns** — clean flat surfaces with shadow depth
- **Brand gradient** used sparingly in marketing/kiosk contexts: `--sf-gradient-1` (brand-900) → `--sf-gradient-3` (brand-700), top-left to bottom-right diagonal, ~160° angle

### Cards
Cards sit on `--sf-card-bg` (white / #171717 dark), with:
- Border: `1px solid var(--sf-card-border)` — subtle, `#e5e5e5` light / `rgba(255,255,255,0.08)` dark
- Shadow: `var(--sf-shadow-xs)` by default — very light lift
- Radius: `--sf-radius-lg` (12px) — slightly generous for friendliness
- Hover: shadow lifts to `var(--sf-shadow-md)` on interactive cards
- Selected: border switches to `1px solid var(--sf-primary)`

### Shadows
Base shadow uses `rgba(16,24,40,0.05)` — a warm near-black, not pure black. Shadow system has 5 levels (xs → 2xl) with a subtle ring component at `rgba(0,0,0,0.06)`.

### Borders & Radius
- Default component radius: `--sf-radius` = 8px
- Cards: `--sf-radius-lg` = 12px
- Pills: `--sf-radius-full` = 9999px
- Inputs/selects: `--sf-radius` = 8px
- Avatars: 50% (circle) or `--sf-radius` (square variant)
- No hairline (0.5px) borders — always 1px

### Interactive States
- **Hover**: Background 1 step darker (primary → primary-hover), or subtle fill appears on ghost/link variants. Transition: 130ms `ease`.
- **Active/Pressed**: 1 further step darker. Slight `translateY(1px)` not used — colour only.
- **Focus visible**: `box-shadow: 0 0 0 3px rgba(74,34,87,0.25)` brand ring (never browser default)
- **Disabled**: `opacity: 0.5`, `cursor: not-allowed` — never hidden, always present at 50%

### Animation
- **Minimal**: functional transitions only. No decorative loops, no bouncing.
- Page transitions: fade (opacity, 200ms). Modal: fade + scale from 0.96.
- Button hover: 130ms. Switch toggle: 150ms slide.
- Kiosk smiley hover: scale(1.1) + translateY(-3px), 150ms.
- Preference: `prefers-reduced-motion` respected — all transitions cut to `0ms` or `opacity` only.

### Imagery
- Not extensively present in product screenshots — data-first UI
- Kiosk: dark brand gradient background
- Avatars: auto-generated coloured initials (hash from name)
- No AI-generated illustrations or stock photos observed in Figma design system

### Iconography
See ICONOGRAPHY section below.

---

## ICONOGRAPHY

The Figma file uses **stroke-weight icons** (`FormatStrokeWeightRegular*`) consistent with the **Lucide Icons** library — 1.5–1.75px stroke, 24×24 viewBox, rounded line caps and joins.

Icons are delivered through the **`Icon` component** (`components/icons/Icon.jsx`) — a token-driven wrapper over the `iconify-icon` runtime serving three libraries: **Lucide** (outline, default), **Phosphor** (`filled`/`duotone` variants), and the **Iconify registry** (brand/social marks via simple-icons). Full usage guide: `guidelines/iconography.md`.

```html
<!-- Runtime (once per page — already in all cards and UI kits) -->
<script src="https://code.iconify.design/iconify-icon/2.1.0/iconify-icon.min.js"></script>
```

```jsx
const { Icon } = window.ServeFirstDesignSystem_bf8a10;
<Icon name="search" size="sm" />                       // Lucide outline, inherits color
<Icon name="bell" variant="filled" color="brand" />    // Phosphor fill, token color
<Icon name="google" variant="brand" />                 // simple-icons brand mark
```

**Sizes** (tokens in `tokens/icons.css`): xs 12 / sm 16 / md 20 / lg 24 / xl 32 / 2xl 40.
**Colors**: semantic only — `default` `muted` `brand` `success` `warning` `danger` `info` `inverse` `disabled` → `--sf-icon-color-*` vars, auto-switching with theme and brand. Never hardcode icon hex.

**Key icons used across products:**
| Context | Icon name |
|---|---|
| Dashboard/Home | `layout-dashboard`, `home` |
| Feedback | `message-square`, `message-circle` |
| Surveys | `clipboard-list` |
| Locations | `map-pin` |
| Reports/Benchmarks | `chart-bar`, `trending-up` |
| Settings | `settings` |
| Search / Notifications | `search`, `bell` |
| Status | `check-circle`, `alert-triangle`, `x-circle`, `info` |

⚠️ **Substitution note**: Lucide via Iconify CDN ships 2px strokes; Figma draws 1.75px — sub-pixel difference at UI sizes. If ServeFirst has a proprietary icon set, replace the CDN runtime.

---

## TOKEN REFERENCE

All tokens live in `tokens/` and are imported via `styles.css`.

```css
/* All tokens available via @import url('./styles.css') */
--sf-primary         /* #4a2257 — brand purple */
--sf-primary-hover   /* #3d1c49 */
--sf-primary-pressed /* #31163b */
--sf-primary-muted   /* #e8dbed — badge fills, selected highlights */
--sf-primary-subtle  /* #f5f0f7 — hover fills for ghost buttons */

--sf-background            /* page bg */
--sf-background-secondary  /* sidebar, row hover */
--sf-background-tertiary   /* input disabled, tag bg */
--sf-foreground            /* body text */
--sf-foreground-secondary  /* secondary text */
--sf-foreground-muted      /* hints, placeholders, timestamps */

--sf-border        /* 1px dividers */
--sf-border-strong /* input borders, focused-nearby */

--sf-card-bg / --sf-card-border / --sf-card-foreground

--sf-shadow-xs .. --sf-shadow-2xl   /* elevation */
--sf-shadow-brand                /* focus ring glow */

--sf-radius / --sf-radius-lg / --sf-radius-full  /* rounding */

--sf-font-sans  /* 'Poppins', ... */
--sf-font-ui    /* 'Inter', ... */
--sf-font-mono  /* 'Fira Code', ... */
```

Theme switching: `data-sf-theme="dark"` on `<html>` or any ancestor.
Brand switching: `data-sf-tenant="aramark"` on `<html>` or any ancestor.

---

## COMPONENTS

All components are in `components/` and bundled automatically into `_ds_bundle.js`.

```js
const {
  // Core
  Button, Badge, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
  Avatar, AvatarGroup,
  Input, Textarea,
  // Icons
  Icon,
  // Navigation
  Sidebar, SidebarSection, SidebarItem, SidebarSubMenu, SidebarSubGroup, SidebarSubItem,
  Header, NotificationsPanel, ProfileMenu, Breadcrumb, Pagination,
  // Display
  Table, Tabs, Tooltip, Progress, Skeleton, EmptyState,
  // Overlay
  Dialog, AlertDialog, DropdownMenu,
  // Forms
  Checkbox, Radio, Switch, Select, Calendar, DatePicker, SearchInput, FileUpload,
  // Controls
  Slider, Toggle, ToggleGroup, Combobox,
  // Disclosure
  Accordion, Collapsible,
  // Panels
  Sheet, Popover, Command,
  // AI (Eva)
  AIPromptInput, AIResponse, AIThinking, AISuggestions, AIAvatar,
  // Social
  SocialButton, AppStoreBadge,
  // Feedback
  Alert, Toast,
} = window.ServeFirstDesignSystem_bf8a10;
```

| Component | Location | Key variants |
|---|---|---|
| `Button` | `components/core/button/` | primary, secondary, ghost, outline, destructive, link + sizes xs→2xl + pill |
| `Badge` | `components/core/badge/` | brand, gray, success, warning, danger, info + dot + dismiss |
| `Tag` | `components/display/tag/` | soft/solid/outline · 6 tones · dot, icon, removable, selectable |
| `Card` | `components/core/card/` | padding, shadow, hover, selected |
| `Avatar` | `components/core/avatar/` | sizes 2xs→3xl, online, ring, square, AvatarGroup |
| `Input` | `components/core/input/` | sizes, icons, addons, error, hint |
| `Textarea` | `components/core/input/` | resize, error |
| `Checkbox` | `components/forms/checkbox/` | indeterminate, hint, sizes |
| `Radio` | `components/forms/checkbox/` | hint, sizes |
| `Switch` | `components/forms/switch/` | sizes sm/md/lg, hint |
| `Select` | `components/forms/select/` | error, placeholder, disabled |
| `Icon` | `components/icons/` | Lucide outline (default), Phosphor filled/duotone, brand marks; token sizes xs→2xl + 9 semantic colors |
| `Sidebar` | `components/navigation/sidebar/` | Dark ink Web App sidebar — workspace header, ⌘K search, sections, badges, user card |
| `SidebarSection` / `SidebarItem` | `components/navigation/sidebar/` | Labelled groups; items with icon, count badge, active accent bar, expand chevron |
| `SidebarSubMenu` / `SidebarSubGroup` / `SidebarSubItem` | `components/navigation/sidebar/` | Expanded-item flyout — dashed guide, mini-labelled groups, bullet rows |
| `Header` / `NotificationsPanel` | `components/navigation/header/` | Light top bar — ⌘K search, language, bell + notifications dropdown, Ask Eva, avatar |
| `ProfileMenu` | `components/navigation/profile_menu/` | Sidebar user card dropdown — Edit Profile / Change Password / Log Out |
| `Breadcrumb` / `Pagination` | `components/navigation/breadcrumb/` | Wayfinding pair for list pages |
| `Table` | `components/display/table/` | Production data table — striped/bordered/compact, sortable headers, checkbox selection + toolbar, loading skeleton, empty state, pagination footer, sticky header |
| `FilterBar` / `FilterChip` | `components/display/filter/` | List/table toolbar — search, filter triggers with count badges, active chips, clear all |
| `StatCard` | `components/display/stat/` | KPI tile — value, unit, delta pill + trend arrow, icon tile, sparkline slot, invertTrendColor |
| `Stepper` | `components/navigation/stepper/` | Multi-step progress — horizontal/vertical, numbered or icon nodes, complete/current/upcoming |
| `AIPromptInput` / `AIResponse` / `AIThinking` / `AISuggestions` / `AIAvatar` | `components/ai/` | Eva AI blocks — prompt input, response card (confidence + sources + actions), thinking dots, suggestion chips, gradient avatar |
| `AISummaryCard` / `AIRiskCard` / `AIActionPlanCard` | `components/ai/` | EVA structured outputs — TL;DR summary, risk (level/score/factors), action-plan checklist |
| `AICitation` / `AICitationList` | `components/ai/` | Inline source citation chip (hover preview) + references list — grounds AI output |
| `AIModelSwitcher` / `AIToolExecution` | `components/ai/` | Multi-model picker (Anthropic/OpenAI/Google/OpenRouter/Replicate/fal.ai) + live tool-call states |
| `AIWorkflowBuilder` / `AIReportBuilder` | `components/ai/` | Automation node chain (trigger→steps→output) + toggleable AI report composer |
| `AIMemoryViewer` / `AIAuditHelper` | `components/ai/` | Editable view of what EVA remembers + inline audit-assistant suggestions |
| `EVAChat` / `ChatBubble` / `EVATyping` / `VoiceInput` | `components/ai/` | EVA conversational thread — bubbles, typing/thinking/streaming/error/retry states, voice input (uses `--sf-eva` #B37ED4) |
| `Tabs` | `components/display/` | underline / pills, icons + count badges |
| `Tooltip` / `Progress` / `Skeleton` | `components/display/` | Dark hover bubble · brand bar · shimmer placeholders |
| `Spinner` / `RatingStars` | `components/display/rating/` | Token-colored loader · read-only or interactive star rating |
| `BarChart` / `LineChart` / `DonutChart` | `components/display/charts/` | Dependency-free SVG charts on `--sf-chart-*` tokens — bars, line/area (multi-series), donut with legend |
| `Timeline` | `components/display/timeline/` | Vertical activity feed — ticket history, audit trail; tone dots/icon tiles + connector |
| `ActivityLog` | `components/display/activity/` | Date-grouped audit / change feed — actor-led entries, type icons, boxed diffs |
| `Countdown` / `TriggerTimer` | `components/display/countdown/` | Countdown to a target · elapsed stopwatch with controls (mono tabular) |
| `BulkActionsToolbar` | `components/display/bulk/` | Selection toolbar — count, select-all, actions, clear (inline or floating) |
| `PDFViewer` | `components/display/pdf/` | Document chrome — page nav, zoom, download around a page surface |
| `TimePicker` / `DateTimePicker` | `components/forms/timepicker/` | Time-slot dropdown · date+time (composes DatePicker) |
| `SlotPicker` / `AvailabilityPicker` | `components/forms/scheduler/` | Pick an available slot · toggle a weekly availability grid |
| `ImageUploader` | `components/forms/imageupload/` | Drag-drop image upload — thumbnail grid, progress, set-primary |
| `QRCodeModal` / `SurveyLinkModal` | `components/overlay/share/` | Scannable QR for a URL · copy-link + share channels (build on Dialog) |
| `Heatmap` / `FunnelChart` | `components/display/charts/` | Intensity matrix · stage-conversion funnel (chart-token driven) |
| `AnalyticsWidget` | `components/display/analytics/` | Chart-in-card frame — title, delta, controls slot, body, footer |
| `DataGrid` | `components/display/datagrid/` | Advanced server-side table — pinned cols, density, controlled sort/pagination, selection, toolbar |
| `FilterDrawer` / `FilterGroup` | `components/display/filter/` | Right-side advanced multi-group filter panel |
| `ExportFlow` | `components/overlay/export/` | Export modal — format + scope + progress → done/error (builds on Dialog) |
| `DateRangePicker` | `components/forms/daterange/` | Two-month range calendar with quick presets (7d, 30d, MTD, QTD, YTD) |
| `Banner` | `components/feedback/banner/` | Full-width page notice — tones, subtle/solid, action, dismiss |
| `ToastProvider` / `useToast` | `components/feedback/toaster/` | Stacking toast system — wrap app, fire from anywhere; auto-dismiss, 6 positions |
| `SearchInput` | `components/forms/search/` | Standalone search field — icon, clear, loading, shortcut, results slot |
| `FileUpload` | `components/forms/upload/` | Drag-and-drop dropzone + file list with progress/remove |
| `EmptyState` | `components/display/` | Icon tile + title + copy + actions |
| `Dialog` / `AlertDialog` | `components/overlay/` | Modal panel · destructive confirmation |
| `DropdownMenu` | `components/overlay/` | Light popover action menu (… menus) |
| `Calendar` / `DatePicker` | `components/forms/calendar/` | Month grid · input popover |
| `Slider` | `components/controls/` | Brand-filled range track with ringed thumb |
| `Toggle` / `ToggleGroup` | `components/controls/` | Pressable toggle · segmented tray with raised chip |
| `Combobox` | `components/controls/` | Searchable select — type-to-filter listbox |
| `Accordion` / `Collapsible` | `components/disclosure/` | Bordered disclosure stack · inline reveal |
| `Sheet` / `Popover` | `components/panels/` | Side drawer over scrim · anchored free-form panel |
| `Command` | `components/panels/` | ⌘K palette — grouped results, keyboard nav; pairs with Header search |
| `SocialButton` / `AppStoreBadge` | `components/social/` | Social sign-in · black store badges |
| `Alert` | `components/feedback/` | info, success, warning, danger, brand + custom `icon` |
| `Toast` | `components/feedback/` | default, success, warning, danger + custom `icon` |

---

## TEMPLATES

Full-screen starting points consuming projects can copy. The 7 product screens (former UI kits) are now templates, alongside 3 page scaffolds — all under `templates/<slug>/`.

### Product screens (full recreations)

| Template | Folder | Viewport | Notes |
|---|---|---|---|
| Web App — SaaS Dashboard | `templates/web_app/` | 1280×720 | Dark sidebar + Header + KPI cards + feedback table |
| Tablet — Operations View | `templates/tablet/` | 1024×768 | Touch-optimised operations queue |
| Kiosk — Feedback Terminal | `templates/kiosk/` | 768×1024 | Smiley feedback terminal — brand gradient bg |
| Mobile App | `templates/mobile/` | 390×760 | Dashboard + bottom nav |
| Survey Form (full screen) | `templates/survey_screen/` | 640×760 | Star + NPS + comment form |
| Mystery Shopping — Audit Report | `templates/mystery_shopping/` | 1280×720 | Scores, Eva insight, visits table |
| Asset Management | `templates/asset_management/` | 390×760 | Mobile asset tracker — list, QR scan FAB, bottom nav |

### Page scaffolds (blank starting points)

| Template | Use for |
|---|---|
| `templates/dashboard/` | Web App page scaffold — sidebar, header, KPI row, table |
| `templates/survey/` | Single-page responsive feedback form — stars, NPS, comment |
| `templates/report/` | Print-ready branded report — gradient cover band, KPIs, sections |

## SLIDES

Branded 1280×720 slide layouts in `slides/`: `TitleSlide.html` (gradient cover), `StatsSlide.html` (light KPI grid), `QuoteSlide.html` (dark plum customer voice).

## DATA-VIZ

Chart tokens in `tokens/charts.css`: categorical `--sf-chart-1…6` (brand purple leads), brand monochrome ramp `--sf-chart-ramp-1…5`, `--sf-chart-positive/negative/neutral`, plus `--sf-chart-grid/axis`. All theme- and brand-aware.

Rating scale tokens in `tokens/colors.css`: `--sf-rating-1…5` (+ `-bg` tints) for the kiosk smiley / CSAT scale — red through green. Star ratings use `var(--sf-color-warning)` fill.

---

## ASSETS

```
assets/
  logos/
    sf-logo-fullcolor.png   # Full colour — use on white / light backgrounds
    sf-logo-white.png       # White — use on brand / dark backgrounds
    sf-logo-orchid.png      # Orchid variant
    sf-logo-mulberry.png    # Mulberry variant
    sf-logo-lavender.png    # Lavender variant
    sf-logo-plum.png        # Plum variant — use on darkest backgrounds
    sf-logo-mark.png        # Square logo mark — sidebar tile, favicons
    alphega-logo.png        # Client brand (Alphega) — from Figma Navigation page
  icons/
    icon.svg                # Base icon from Figma VFS
```

---

## GUIDELINES (Design System Tab)

Foundation cards registered in the Design System tab:

**Colors:** Brand Primary · Brand Scale · Neutral Scale · Semantic Colors · Dark Theme & Aramark · Chart Colors

**Type:** Display & Headings · Body & Label

**Spacing:** Spacing Scale · Shadows & Radius

**Brand:** Logo Variants

**Icons:** Icon Library (core UI · ServeFirst product · industry sets) — usage guide in `guidelines/iconography.md`

**Guidelines:** Motion · Accessibility · Accessibility Checklist · QA Checklist · Sustainable UX

**Process docs** (markdown, in `guidelines/`): `governance.md` · `contributing.md` · `CHANGELOG.md` · `figma-workflow.md` · `dev-handoff.md` · `platform-standards.md`

**Components:** Button · Badge · Tag · Avatar · Card · Input · Checkbox & Radio · Switch · Select · Calendar & DatePicker · Date Range Picker · Search · File Upload · Feedback · Banner · Toast (stacking) · Icon · Sidebar · Header · ProfileMenu · Breadcrumb & Pagination · Stepper · Table · Filter & Search Bar · Stat/KPI Card · Spinner & Rating · Charts · Timeline · Display · Overlays · Controls · Disclosure · Panels & Palette · AI Blocks (Eva) · Social & Store

**Slides:** Title · Stats · Quote

---

## CAVEATS

1. **Poppins font**: Currently loaded from Google Fonts CDN. For production, obtain the Poppins TTF/WOFF2 files from the brand team and place in `assets/fonts/`. Then update `tokens/typography.css` to use local `@font-face` declarations.

2. **Fira Code**: Loaded from Google Fonts CDN (same import as Poppins/Inter) per user direction. Used by `--sf-font-mono` — badge counts, code, token display.

3. **Icon set**: Lucide Icons (CDN) is used as the substitute for the stroke-weight icons from Figma. If ServeFirst uses a custom icon set, replace CDN references.

4. **Figma tokens**: Not all Figma Variable aliases (especially gradient variables and per-breakpoint component spacing) are fully resolved in the CSS — some are approximated from Figma JSX pseudocode.

5. **Inter font**: Used in Figma for data tables. The UI kit files use Poppins throughout. In production, consider using Inter for dense tabular data (via `--sf-font-ui`).

6. **UI kit interactivity**: UI kits are design recreations, not production code. They have simplified state management and fake data.
