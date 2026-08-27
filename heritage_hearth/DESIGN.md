---
name: Heritage Hearth
colors:
  surface: '#fdf9f3'
  surface-dim: '#dddad4'
  surface-bright: '#fdf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3ed'
  surface-container: '#f1ede7'
  surface-container-high: '#ebe8e2'
  surface-container-highest: '#e6e2dc'
  on-surface: '#1c1c18'
  on-surface-variant: '#42493f'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f4f0ea'
  outline: '#72796e'
  outline-variant: '#c2c9bb'
  surface-tint: '#3b6935'
  primary: '#34622f'
  on-primary: '#ffffff'
  primary-container: '#4c7b45'
  on-primary-container: '#dbffcf'
  inverse-primary: '#a0d495'
  secondary: '#3a6935'
  on-secondary: '#ffffff'
  secondary-container: '#baf1af'
  on-secondary-container: '#406f3a'
  tertiary: '#6f5047'
  on-tertiary: '#ffffff'
  tertiary-container: '#8a685e'
  on-tertiary-container: '#fff2ef'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bbf0af'
  primary-fixed-dim: '#a0d495'
  on-primary-fixed: '#002202'
  on-primary-fixed-variant: '#235020'
  secondary-fixed: '#baf1af'
  secondary-fixed-dim: '#9fd494'
  on-secondary-fixed: '#002202'
  on-secondary-fixed-variant: '#22501f'
  tertiary-fixed: '#ffdbd0'
  tertiary-fixed-dim: '#e7bdb1'
  on-tertiary-fixed: '#2c160e'
  on-tertiary-fixed-variant: '#5d4037'
  background: '#fdf9f3'
  on-background: '#1c1c18'
  surface-variant: '#e6e2dc'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 80px
---

## Brand & Style
The design system is rooted in the "Modern Indonesian" aesthetic, bridging traditional Javanese hospitality with contemporary premium dining. It targets an audience that values authenticity, culinary heritage, and a refined atmosphere. The emotional response should be one of organic warmth, freshness (evoking the *Lombok Idjo* or green chili), and established trust.

The visual style is **Natural & Minimalist**, leaning on tactile metaphors rather than digital artifice. It avoids the coldness of SaaS platforms in favor of a "physical restaurant" feel, utilizing generous whitespace that mimics a high-end menu layout. The aesthetic is defined by high-quality typography, organic textures, and a grounded color palette that reflects the lush greenery and earth of Java.

## Colors
The color palette is derived from the natural ingredients and environments of the Nusantara archipelago.

- **Primary (Chili Green):** Used for key actions, brand identifiers, and active states. It represents freshness.
- **Secondary (Leaf Green):** Used for decorative elements, success states, and softer accents.
- **Tertiary (Earthy Brown):** Used for heritage elements, specialized labels, and secondary buttons.
- **Surface (Cream/Off-white):** The primary background color. Avoid pure white (#FFFFFF) to maintain a warm, paper-like feel that is easier on the eyes.
- **Forest Green & Charcoal:** Reserved for deep contrast, primary text, and formal borders to ensure high legibility and an air of authority.

## Typography
Typography creates a dialogue between heritage (Serif) and clarity (Sans). 

**Playfair Display** is the voice of the brand, used for headlines and titles to evoke a premium, editorial feel. Use "Display" sizes with tighter letter-spacing for a sophisticated look.

**Inter** provides a clean, functional counterpoint for body copy, menus, and descriptions. Its high x-height ensures readability even at smaller sizes on mobile devices. 

Apply `label-lg` with uppercase styling for category headers and small metadata to create a rhythmic, structured information hierarchy.

## Layout & Spacing
The layout follows a **Fluid Grid** model with generous margins to simulate the feeling of a premium physical space.

- **Desktop:** 12-column grid with 80px side margins. Content should feel centered and breathable.
- **Tablet:** 8-column grid with 40px side margins.
- **Mobile:** 4-column grid with 16px side margins.

Use the `xxl` (64px) spacing for section vertical padding to reinforce the minimalist, high-end aesthetic. Consistent use of the 4px base unit ensures a rhythmic harmony between related elements.

## Elevation & Depth
Elevation in this design system is achieved through **Tonal Layering** and **Soft Ambient Shadows**. 

Avoid heavy, dark shadows. Instead, use thin, multi-layered shadows with a hint of the Earthy Brown tint (#5D4037) at very low opacity (e.g., 5-8%). This makes elements like cards or menu selections feel like they are resting lightly on a tablecloth.

Surfaces should primarily be distinguished by color shifts between `Cream` and `Off-white` or `Beige`. High-priority floating elements (like a "Book a Table" FAB or a cart summary) may use a subtle 1px border in `Beige` to define edges without adding digital "weight."

## Shapes
The shape language is **Soft and Organic**. A base roundedness of 8px (`rounded-md`) is applied to standard components like input fields and buttons. 

Larger containers, such as feature cards or food category carousels, use 16px (`rounded-lg`) to 24px (`rounded-xl`) to feel more welcoming. 

Avoid perfectly sharp corners, as they feel too corporate/industrial. Occasionally, use asymmetrical "leaf" shapes or subtle organic blobs as background decorative elements to reinforce the "Lombok" (chili/plant) theme.

## Components
- **Buttons:** 
  - *Primary:* Forest Green background with Cream text. Bold, slightly rounded (8px). 
  - *Secondary:* Transparent with Earthy Brown 1.5px border and Earthy Brown text.
- **Cards:** Use Off-white backgrounds with a 1px Beige border. Images should have 12px rounded corners. Headlines inside cards use `headline-md`.
- **Chips/Tags:** Used for food categories (e.g., "Pedas," "Vegetarian"). Use a light Leaf Green background with Forest Green text.
- **Input Fields:** Off-white background, 1px Beige border, 8px radius. Active state uses a 1.5px Chili Green border.
- **Lists:** Clean, with generous vertical padding (16px) and thin Beige separators.
- **Specialty Components:** 
  - *Menu Item:* A horizontal layout with a small thumbnail (1:1 ratio), title in `headline-md`, and price in `body-md` (Primary color).
  - *Reservation Modal:* A centered, large-radius card utilizing Tonal Layering to focus the user's attention.