# Lobby — Brand audit & asset inventory (2026-12-16)

Source folder audited: `LOBBY/Branding` (13 files) + `Lobby - Brand Manual.pdf` / `.pptx` (v1, Sep 2026) + product code (`repo/app/globals.css`).

## Inventory
| Original file | Library file | Spec | Status | Notes |
|---|---|---|---|---|
| Logo.png | 01_LOGOS/Primary/lobby_logo_primary_ink_ORIGINAL.png | 2172×724 PNG, transparent | Official | Raster only. Fill #2A1236 (manual says #1A1023). |
| Minimalist Logo.png | 01_LOGOS/Symbol/lobby_symbol_minimalist_plum_ORIGINAL.png | 1536×1024, white bg | Official | Fill #500F59 — in no palette. No transparent version. |
| App Logo 3D.png | 01_LOGOS/Favicon_App_Icons/lobby_app-icon_3d_ORIGINAL.png | 1254², black bg | Official | No transparency. |
| Character.png | 02_CHARACTER_LOBBY/Official/lobby_character_hero-pose_ORIGINAL.png | 1254², sky bg | Official | No transparent version. |
| Costume Model.png | 02_CHARACTER_LOBBY/Official/lobby_character_costume-physical_ORIGINAL.png | 1254² | Official | Physical costume, events. |
| Branding general.png | 02_CHARACTER_LOBBY/3D_Renders/lobby_character_exploration-sheet_ORIGINAL.png | 1536×1024 | Official reference | Expressions & color variants at thumbnail size only. |
| Banner 1 / Banner 1 sin logo | 08_MARKETING/Campaigns/lobby_banner-01_jump_* | 2056×765 | Official | |
| Banner 2 / Banner 2 sin logo | 08_MARKETING/Campaigns/lobby_banner-02_peek_* | 2056×765 | Official | |
| Background.png | 06_BACKGROUNDS/Light/lobby_bg_sky-pieces_ORIGINAL.png | 1254² | Official | |
| Perfil Modelo 1 / 2 | 09_DIGITAL/UI_Assets/*_REFERENCE | 1024×1536 | Reference | Product UI mockups. |
| Lobby - Brand Manual.pdf | 11_BRAND_GUIDELINES/Previous_Versions/*_SUPERSEDED.pdf | 9 pages | Superseded | Old spark logo + D-pad emblem. |

## Derived in this project (all pending approval)
- Logo in white, cream, black, ink (alpha recolor, identical shapes) — 01_LOGOS/Color_Variations, Monochrome
- Wordmark without tagline (crop of Logo.png) — 01_LOGOS/Wordmark
- Four-button cluster alone (crop of Logo.png) — 01_LOGOS/Symbol
- App icon 1024/512/192/180/32 with rounded transparent mask — 01_LOGOS/Favicon_App_Icons
- Character cutout, transparent (automated background removal of Character.png; right-hand edge imperfect) — 02_CHARACTER_LOBBY/Transparent_PNG
- Traced SVGs of wordmark and favicon (potrace, used in the website) — marked TRACED-PENDING, **not original vectors**

## Inconsistencies
1. Logo mark: manual v1 spark → current four-button cluster.
2. Shell emblem: manual v1 D-pad with △○✕□ → current four neon hex buttons.
3. Lockup tagline: "The home for gaming industry." (v1) vs "The global home for gaming industry" (current) — both missing "the".
4. Ink: #1A1023 (manual) vs #2A1236 (logo file).
5. Lavender: #B9AEDD (manual) vs #B9ADED (product code).
6. Overalls star patch: "fixed brand mark" in v1, absent in current Character.png.
7. Secondary tagline: "…Together." (v1) vs "…Work." (website).
8. CTA Yellow #FFD45A used in product, absent from the manual.

## Missing
Vector masters · transparent official renders · hi-res expressions (5) and color variants (6) with current emblem · Pantone references · print-ready files · animated logo / Lottie · confirmed official typefaces.
