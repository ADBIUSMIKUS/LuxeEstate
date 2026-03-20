# Specification: Implement Property Details Screen

## Track Overview
- **Track ID**: `property_details_20260320`
- **Objective**: Create a high-fidelity property detail page using Next.js App Router, React 19, and Tailwind CSS 4.0, based on the `property_details_screen` design resources.
- **Design Reference**: `prd/resources/property_details_screen/`

## User Journey
The user arrives at this page from the "Home/Discover Screen" after clicking on a specific property listing to view more details.

## Functional Requirements
1.  **Navigation**: Consistent sticky navigation bar with LuxeEstate branding.
2.  **Image Gallery**:
    - Large featured image with "Premium" and "New" tags.
    - "View All Photos" button for expanded viewing.
    - Responsive thumbnail carousel for navigating additional property images.
3.  **Property Info (Sticky Sidebar)**:
    - Clear display of property price and location.
    - Agent information with contact/chat options.
    - "Schedule Visit" and "Contact Agent" CTA buttons.
    - Mini map location preview.
4.  **Property Details**:
    - Key features grid (Square Meters, Bedrooms, Bathrooms, Garage).
    - "About this home" section with descriptive text and "Read more" toggle.
    - Comprehensive amenities list with icon-supported checkboxes.
5.  **Interactive Elements**:
    - Mortgage calculator / Estimated payment section.

## Technical Requirements
- **Framework**: Next.js 16.2.0 (App Router).
- **UI Framework**: [shadcn/ui](https://ui.shadcn.com/) (initialized with `nova` style).
- **Required Components**:
    - `button`, `input`, `badge`, `card`, `avatar`, `separator`, `carousel`, `toggle-group`, `accordion`, `skeleton`.
- **Styling**: Tailwind CSS 4.0 (using modern features and @theme blocks).
- **Icons**: Lucide React (standard for the project).
- **Responsiveness**: Fully responsive from mobile to desktop.
- **Components**: Break down the page into clean, reusable React components using shadcn primitives.
