# Professional Portfolio Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Brittany Chiang's developer portfolio and modern Awwwards-featured portfolio sites, emphasizing clean professionalism with subtle creative flair. This combines the polished presentation of LinkedIn's interface with the engaging storytelling of top developer portfolios.

## Typography System
**Font Families**:
- Primary: Inter (body text, UI elements, descriptions)
- Accent: Poppins (headings, section titles, emphasis)

**Type Scale**:
- Hero Name: Poppins 3.5rem/4rem (mobile: 2.5rem), font-weight 700
- Section Headings: Poppins 2.5rem (mobile: 2rem), font-weight 600
- Subsection Titles: Poppins 1.5rem, font-weight 600
- Body Text: Inter 1rem/1.125rem, font-weight 400
- Captions/Meta: Inter 0.875rem, font-weight 500
- Navigation: Inter 0.9375rem, font-weight 500

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm.
- Section Padding: py-20 (desktop), py-12 (mobile)
- Card Spacing: p-6 to p-8
- Element Gaps: gap-4, gap-6, gap-8
- Container Max-Width: max-w-6xl for content sections

## Component Library

### Hero Section
Full-viewport impact section (min-h-screen) with professional headshot prominently featured:
- Left-aligned content on desktop (60% width), centered on mobile
- Professional circular headshot (250px diameter on desktop, 180px mobile) with subtle shadow
- Name, current title "Apprentice at Fidelity Investments", and apprenticeship dates
- Brief professional tagline (2-3 lines)
- Primary CTA: "View My Work" scroll button
- Secondary CTA: "Download Resume" with download icon
- Social links row (LinkedIn, GitHub, Email) with icon buttons
- Subtle scroll indicator at bottom

### Navigation Bar
Fixed header with blur backdrop:
- Logo/Name on left
- Navigation links: About, Experience, Skills, Projects, Contact
- Resume download button on right
- Smooth scroll behavior to sections
- Mobile: Hamburger menu with slide-in overlay

### Experience Timeline
Card-based timeline with vertical line connector:
- Each position card includes: company logo placeholder, role title, company name, dates, bullet-point achievements
- Fidelity apprenticeship featured as primary/highlighted card
- 2-3 previous positions below
- Alternating left-right layout on desktop, stacked on mobile
- Subtle hover elevation effect

### Skills Showcase
Grid layout showcasing expertise:
- Categorized skill groups (Technical Skills, Tools & Frameworks, Professional Skills)
- 3-column grid on desktop, single column on mobile
- Each skill badge with icon and label
- Grouped by proficiency or category with subtle visual separation

### Projects Portfolio
Masonry/card grid layout:
- 2-column grid on desktop, single column on mobile/tablet
- Each project card includes: project thumbnail/mockup image, title, 2-3 line description, tech stack badges, links (Live Demo, GitHub) with icons
- 4-6 featured projects
- Hover effect: subtle lift and shadow enhancement

### Education Section
Clean card layout:
- University/institution name, degree, graduation date
- Relevant coursework or achievements
- Certifications displayed with badge-style design

### Contact & Interests
Two-column layout (desktop), stacked (mobile):
- Left: Contact information (email, phone, location, social links)
- Right: Personal interests/hobbies with icons (shows personality to recruiters)
- Centered email CTA button

### Footer
Professional footer with:
- Quick navigation links
- Social media icons
- Copyright notice
- "Built with [tech stack]" subtle mention

## Images

### Hero Section Image
**Professional Headshot**: High-quality, professional photograph with clean background
- Position: Right side of hero on desktop (40% width), centered above content on mobile
- Style: Circular crop with subtle gradient border
- Dimensions: 250px × 250px (desktop), 180px × 180px (mobile)
- Treatment: Subtle box shadow for depth

### Project Thumbnails
**Project Mockups/Screenshots**: 4-6 images showcasing portfolio projects
- Position: Top of each project card
- Aspect Ratio: 16:9 landscape
- Style: Modern browser mockup or clean screenshot with rounded corners
- Hover: Subtle zoom effect (scale 1.05)

## Animations & Interactions
**Minimal, Professional Motion**:
- Fade-in on scroll for section reveals (0.6s ease-out)
- Smooth scroll navigation between sections
- Card hover: translate-y (-4px) with shadow enhancement
- Button hover: subtle background opacity change
- Link hover: underline animation from center
- No distracting parallax or excessive motion

## Responsive Behavior
- Desktop (1024px+): Full multi-column layouts, side-by-side hero
- Tablet (768-1023px): 2-column grids, reduced spacing
- Mobile (<768px): Single column, stacked navigation, increased touch targets (min 44px)

## Accessibility
- WCAG AA contrast compliance throughout
- Focus indicators on all interactive elements
- Semantic HTML structure with proper heading hierarchy
- Alt text for all images
- Keyboard navigation support
- Skip-to-content link