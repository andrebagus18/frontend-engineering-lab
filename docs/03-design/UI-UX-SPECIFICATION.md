UI/UX SPECIFICATION

Frontend Engineering Lab

---

1. Design Overview

Frontend Engineering Lab will use a developer documentation interface combined with an interactive feature playground.

The primary design reference defines the application's visual identity and layout structure.

The implementation must preserve the reference's overall composition, navigation hierarchy, and content placement.

Design modifications are allowed for colors, typography, spacing, component dimensions, and responsive behavior.

Major structural changes require approval.

2. Global Layout

The desktop application consists of four primary regions:

1. Header.
2. Left Sidebar.
3. Main Content Area.
4. Right Sidebar.

2.1 Header

Position: Fixed at the top.

Reference height: Approximately 56px.

Contents:

- Application logo.
- Application name.
- Version badge.
- Docs navigation.
- Features navigation.
- Playground navigation.
- Feature search.
- Theme toggle.
- GitHub link.

Behavior:

- Remains visible during page scrolling.
- Active navigation item has a visual indicator.
- Search opens a feature search interface.
- Theme toggle switches between light and dark modes.

  2.2 Left Sidebar

Reference width: Approximately 272px.

Sections:

Getting Started

- Introduction
- Project Overview
- Tech Stack

Features (Interactive Lab)

- Shopping Cart
- Checkout Flow
- API Integration
- Form Handling
- Data Table
- Authentication
- File Upload
- Dashboard

Resources

- Source Code
- Deployment (Live)

Behavior:

- Remains visible on desktop.
- Active page receives a highlighted background.
- Navigation items include relevant icons.
- Sidebar becomes a drawer on mobile.

  2.3 Main Content Area

The main content occupies the space between the left and right sidebars.

Its structure consists of:

1. Breadcrumb navigation.
2. Feature badge.
3. Feature title.
4. Feature description.
5. Technology badges.
6. Live Demo and Documentation tabs.
7. Interactive demonstration.
8. Technical documentation.

2.4 Right Sidebar

Reference width: Approximately 262px.

Contains:

On This Page

- Overview
- Interactive Demo
- How It Works
- Code Example
- Data Flow
- Edge Cases

Key Concepts

- State management.
- Quantity and stock validation.
- Price calculation.
- Component composition.
- TypeScript types.

Behavior:

- Visible on desktop.
- Indicates the currently active documentation section.
- Provides anchor navigation.
- Hidden or adapted on smaller screens.

3. Shopping Cart Page Layout

The Shopping Cart page is the initial feature implementation.

3.1 Feature Header

Contains:

- Breadcrumb.
- Interactive Lab badge.
- Shopping Cart title.
- Feature description.
- React badge.
- TypeScript badge.
- Tailwind CSS badge.

  3.2 Feature Tabs

Two primary tabs:

Live Demo
Displays the interactive Shopping Cart demonstration.

Documentation
Displays the technical documentation for the feature.

3.3 Interactive Demo

The desktop layout uses two side-by-side panels.

Left Panel: Product Catalog

Contains product cards with:

- Product image.
- Product name.
- Product category.
- Product price.
- Available stock.
- Add to Cart button.

Desktop grid: Three columns.

Right Panel: Your Cart

Contains:

- Cart item count.
- Product thumbnail.
- Product name.
- Unit price.
- Quantity controls.
- Remove item action.
- Subtotal.
- Shipping information.
- Total price.
- Continue to Checkout button.
- Clear Cart button.

The cart panel must remain visually distinct from the product catalog.

3.4 Documentation Area

Displayed beneath the interactive demo.

Documentation sections:

- Overview.
- How It Works.
- Code Example.
- Data Flow.
- Edge Cases.

Each section must have a consistent visual structure.

3.5 Right Sidebar Content

The On This Page navigation and Key Concepts must reflect the currently selected feature.

For Shopping Cart, concepts include React state management, quantity validation, price calculations, component composition, and TypeScript types.

4. Visual Design System

The initial design follows the reference image's clean documentation aesthetic.

4.1 Color Palette

Proposed initial color tokens:

Token| Value| Usage
Primary| #5B2BEA| Primary buttons and active states
Primary Hover| #4820C8| Hover states
Primary Soft| #F0EAFF| Active backgrounds
Background| #FFFFFF| Main background
Surface| #FFFFFF| Cards and panels
Surface Secondary| #F8F9FC| Subtle backgrounds
Text Primary| #171923| Main text
Text Secondary| #667085| Supporting text
Border| #E4E7EC| Borders and dividers
Success| #16A34A| Success indicators
Danger| #DC2626| Destructive actions

These are initial design tokens and may be adjusted during implementation.

4.2 Typography

Recommended font: Inter.

Hierarchy:

- Application name: Semibold.
- Page title: Bold.
- Section title: Semibold.
- Body text: Regular.
- Supporting text: Regular.
- Code: Monospace.

  4.3 Spacing

Use a consistent spacing scale based on 4px increments.

Examples:

- 4px: Small icon spacing.
- 8px: Compact component spacing.
- 12px: Internal card spacing.
- 16px: Standard content spacing.
- 24px: Section spacing.
- 32px: Major layout spacing.

  4.4 Borders and Radius

- Small controls: 6–8px radius.
- Cards and panels: 10–12px radius.
- Larger containers: 12–16px radius.
- Borders: Subtle neutral color.
- Shadows: Soft and restrained.

5. Responsive Behavior

5.1 Desktop

Primary reference viewport: 1536 × 1024.

- Full header.
- Left sidebar visible.
- Main content centered in available space.
- Right sidebar visible.
- Product catalog and cart displayed side by side.
- Three-column product grid.

  5.2 Tablet

- Header remains visible.
- Left navigation becomes collapsible.
- Right sidebar may be hidden or converted into in-page navigation.
- Main content uses available width.
- Product catalog adjusts to fewer columns.
- Cart panel adapts to available width.

  5.3 Mobile

- Compact header.
- Navigation drawer.
- Main content occupies full available width.
- Right sidebar navigation moves into a suitable mobile navigation pattern.
- Product catalog uses a single-column layout.
- Cart appears below the product catalog.
- Documentation sections stack vertically.
- Interactive controls remain touch-friendly.

Responsive breakpoints will follow Tailwind CSS conventions and may be adjusted based on actual content requirements.

6. Interaction Requirements

Header

- Navigation links change routes.
- Search opens a searchable interface.
- Theme toggle changes application appearance.

Left Sidebar

- Clicking a feature opens its corresponding page.
- Active feature receives a highlighted state.

Feature Tabs

- Switching tabs changes the displayed content.

Documentation Navigation

- Clicking a section scrolls to the relevant content.
- Active section indicator updates during navigation.

Shopping Cart

- Add to Cart updates the cart.
- Quantity controls update product quantities.
- Remove deletes a cart item.
- Clear Cart empties the cart.
- Price calculations update automatically.
- Checkout navigation opens the Checkout Flow.

7. Accessibility Requirements

- Semantic HTML elements.
- Keyboard-accessible navigation.
- Visible focus states.
- Appropriate button labels.
- Sufficient color contrast.
- Alternative text for meaningful images.
- Accessible form controls.

8. Design Consistency

All feature pages must follow the same global design language.

Feature-specific content may differ, but the following elements remain consistent:

- Header.
- Left sidebar.
- Main content structure.
- Right sidebar.
- Feature header.
- Documentation navigation.
- Component styling.

---

End of UI/UX Specification
