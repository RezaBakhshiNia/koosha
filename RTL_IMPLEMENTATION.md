# Koosha EdTech Platform - RTL Persian Implementation Guide

## Overview

This is a fully Persian (Farsi) RTL (Right-to-Left) educational platform built with Next.js 16 and React. All UI elements are designed specifically for Persian language and RTL layout requirements.

## RTL & Persian Configuration

### Global RTL Settings

The application is configured as RTL at the root level:

**File: `/app/layout.tsx`**
```tsx
<html lang="fa" dir="rtl" className="bg-background">
```

- `lang="fa"` - Sets HTML language to Persian
- `dir="rtl"` - Enables right-to-left text direction
- CSS `direction: rtl` applied globally in `/app/globals.css`

### Typography

**Primary Font: IranYekan**

The IranYekan font is loaded via CDN (jsdelivr) in `/app/globals.css` and set as the primary typeface for all text elements. This ensures proper Persian character rendering and spacing.

```css
@font-face {
  font-family: 'IranYekan';
  src: url('https://cdn.jsdelivr.net/npm/iransans/dist/IranSans.woff2') format('woff2');
}

body {
  font-family: 'IranYekan', system-ui, -apple-system, sans-serif;
}
```

## File Structure

### RTL & Content Management

- **`/lib/constants/farsi-content.ts`** - Centralized Farsi UI strings
- **`/lib/utils/rtl-helpers.ts`** - RTL utility functions (number conversion, currency formatting, text alignment, etc.)
- **`/styles/rtl.css`** - Global RTL CSS overrides (included in globals.css)

### Layout Components

- **`/components/layout/header.tsx`** - RTL-aware navigation header with mobile menu
- **`/components/layout/footer.tsx`** - RTL footer with links
- **`/components/layout/page-layout.tsx`** - Page wrapper with header and footer

### Form Components

- **`/components/forms/form-field.tsx`** - RTL form field wrapper with label and error support
- **`/components/forms/form-container.tsx`** - Form container with proper spacing

### Authentication

- **`/context/auth-context.tsx`** - Auth provider with mock authentication (localStorage-based)
- **`/app/auth/login/page.tsx`** - Login page
- **`/app/auth/signup/page.tsx`** - Signup page with role selection
- **`/app/auth/forgot-password/page.tsx`** - Password recovery page

### Public Pages

- **`/app/page.tsx`** - Landing page with hero, features, stats, and CTA sections
- **`/app/about/page.tsx`** - About page with mission, vision, and values
- **`/app/features/page.tsx`** - Features showcase page
- **`/app/pricing/page.tsx`** - Pricing page with plans
- **`/app/contact/page.tsx`** - Contact form page

## RTL-Specific Implementation Details

### Navigation Direction

The header navigation flows naturally from **right to left**:
- Logo on the right
- Nav items in right-to-left order
- Buttons on the right

### Form Elements

All form elements are RTL-optimized:
- Labels appear on the right of inputs
- Text in inputs aligns right
- Checkboxes position on the right
- Error messages appear naturally in RTL context

### Color Scheme

The application uses an educational color palette:
- **Primary (Blue)**: Education-focused, professional
- **Secondary (Warm Gold)**: Approachable accent
- **Neutrals**: Clean, readable backgrounds

Colors are defined as CSS custom properties for consistency.

### Number Formatting

The `/lib/utils/rtl-helpers.ts` provides utilities for:
- Persian numerals conversion (۰-۹ ↔ 0-9)
- Currency formatting (RTL-aware)
- Phone number formatting

## Key Features

### Mock Authentication

Authentication is implemented with:
- React Context for state management
- LocalStorage for session persistence
- Form validation with Farsi error messages
- Role-based user types (learner, teacher, school-admin)

**Demo Credentials** (visible on login page):
- Email: demo@example.com
- Password: password123

### Responsive Design

All pages are mobile-first responsive with:
- Tailwind CSS grid system
- RTL-aware responsive utilities
- Mobile navigation menu
- Touch-friendly buttons and forms

### Accessibility

- Semantic HTML (header, main, footer, nav)
- Proper label associations with form inputs
- ARIA attributes for interactive elements
- Keyboard navigation support

## Development

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run start
```

### Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS + shadcn/ui components
- **Language**: TypeScript
- **Forms**: React native forms with custom components
- **Icons**: Lucide React
- **Font**: IranYekan (Persian font)

## RTL Testing Checklist

Before deployment, verify:

- [ ] All text flows right-to-left naturally
- [ ] Sidebar/nav positioned on RIGHT side
- [ ] Form labels on RIGHT, inputs aligned right
- [ ] Icons mirrored appropriately (arrows, chevrons)
- [ ] Dropdown menus open in correct direction
- [ ] Modals/drawers slide from correct side
- [ ] Tables column order logical in RTL
- [ ] Pagination/breadcrumbs follow RTL order
- [ ] Mobile menu slides from correct direction
- [ ] Persian numerals display correctly
- [ ] IranYekan font loads and renders properly
- [ ] No layout shifts with Farsi text
- [ ] All Farsi content displays correctly
- [ ] No English placeholder text remaining

## Farsi Content Management

All UI strings are centralized in `/lib/constants/farsi-content.ts`. Structure:

```typescript
export const FARSI_CONTENT = {
  nav: { ... },
  common: { ... },
  hero: { ... },
  features: { ... },
  auth: { ... },
  // ... etc
}
```

To add new content, update the corresponding section in this file.

## Future Phases

### Phase 2: Learner Dashboard
- Course browsing and enrollment
- Progress tracking
- Video player integration
- Quizzes and assignments

### Phase 3: Teacher Dashboard
- Course creation and management
- Student progress tracking
- Grade management
- Material uploads

### Phase 4: School Admin Dashboard
- School management
- Teacher/student management
- Analytics and reporting

## Notes for Next Implementation

1. **Backend Integration**: Replace mock auth with real authentication (JWT, sessions)
2. **Database**: Set up PostgreSQL/Supabase with schema for users, courses, progress
3. **Real Content**: Replace mock data with database queries
4. **Notifications**: Add real-time notifications with WebSocket
5. **Analytics**: Track user engagement and course completion
6. **Payment**: Integrate payment processing for premium plans
7. **i18n**: Consider i18n library if supporting additional languages in future

## Support & Resources

- **Next.js Docs**: https://nextjs.org
- **Tailwind CSS**: https://tailwindcss.com
- **React Docs**: https://react.dev
- **shadcn/ui**: https://ui.shadcn.com

---

**Platform**: Koosha - آموزش بدون مرز  
**Language**: Persian (Farsi)  
**Direction**: RTL (Right-to-Left)  
**Built with**: Next.js 16, React 19, Tailwind CSS
