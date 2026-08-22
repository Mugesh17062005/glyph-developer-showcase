# Interactive 3D Portfolio

# Create a Premium Animated 3D Developer Portfolio

Build a **modern, premium, highly animated personal developer portfolio website** using strictly:

* **React.js**
* **Framer Motion** — all UI/page/scroll animations
* **Three.js / React Three Fiber** — 3D scenes, objects and interactions
* **Particle.js / React Particles** — interactive particle background
* HTML5
* CSS3
* JavaScript

Do **not** replace the requested technologies with other animation libraries.

The website should feel like a **high-end creative developer portfolio**, with a dark futuristic visual style, smooth transitions, interactive 3D elements, glowing gradients, glassmorphism, and excellent mobile responsiveness.

---

# 1. Overall Design Direction

Create a portfolio that looks:

* Premium
* Futuristic
* Dark
* Minimal but visually rich
* Developer/technology focused
* Highly interactive
* Smooth and cinematic
* Professional enough for recruiters
* Attractive enough to showcase on GitHub and LinkedIn

Use a primarily dark background with:

* Black / near-black base
* Dark navy / charcoal surfaces
* Blue, purple, cyan and violet gradient accents
* Soft gradient blurs
* Glowing borders
* Glassmorphism cards
* Subtle shadows
* Neon-style highlights

Avoid making the website look like a generic template.

The design should have a strong visual identity.

---

# 2. Required Pages / Sections

Create the following major sections:

1. Home / Hero
2. About Me
3. Skills
4. Projects
5. Experience / Education
6. Articles / Featured Articles
7. Contact
8. Footer

Navigation should allow users to smoothly move between sections.

If implementing separate routes/pages, use seamless page transitions.

---

# 3. Navigation Bar

Create a fixed/sticky navigation bar.

Navigation items:

* Home
* About
* Skills
* Projects
* Articles
* Contact

Include:

* Logo / personal name
* Navigation links
* Resume button
* Mobile hamburger menu

The navbar should:

* Become slightly blurred when scrolling
* Have a glassmorphism effect
* Animate when appearing
* Highlight the currently active section
* Smoothly scroll to sections
* Work perfectly on mobile

Add subtle Framer Motion hover animations to navigation links.

Example interaction:

Normal:

`Projects`

Hover:

`Projects →`

with a small animated arrow and gradient highlight.

---

# 4. HERO SECTION

The hero section must be the most visually impressive part of the website.

Layout:

Left side:

* Small introduction label
* Large name
* Professional title
* Short description
* CTA buttons
* Social media links

Right side:

* Interactive 3D object
* Developer/technology themed 3D elements
* Particles
* Floating animated icons

Example structure:

"HELLO, I'M"

# Your Name

## Full Stack Developer / Software Engineer

"Building modern, scalable and interactive digital experiences using modern web technologies."

CTA buttons:

* View My Projects
* Download Resume
* Contact Me

---

# 5. Hero 3D Experience

Use **Three.js / React Three Fiber**.

Create a sophisticated interactive 3D scene.

Possible concept:

A floating futuristic developer workspace / abstract geometric sphere / holographic technology object.

The 3D object should:

* Slowly rotate
* React to mouse movement
* Have subtle floating animation
* Respond to cursor position
* Have glowing materials
* Have particles around it
* Scale appropriately on mobile

Add floating 3D technology icons around the main object.

Possible technologies:

* Java
* JavaScript
* React
* Python
* Spring Boot
* MySQL
* Git
* GitHub

Do not overload the scene.

Keep it visually clean.

---

# 6. Interactive Particle Background

Use **Particle.js / React Particles**.

Particles should appear primarily in the background.

Features:

* Slowly moving particles
* Connection lines between nearby particles
* Mouse interaction
* Hover interaction
* Click interaction
* Subtle glowing effect

The particle system must not interfere with readability.

Reduce particle density automatically on mobile devices for performance.

---

# 7. Hero Background

Create several animated gradient blur elements.

Use large blurred radial gradients such as:

* Purple
* Blue
* Cyan
* Violet

The gradient blobs should slowly move using Framer Motion.

Example:

* Blob 1 moves from top-left → center
* Blob 2 moves from right → bottom
* Blob 3 slowly scales in/out

Use very low opacity.

The background should feel alive without being distracting.

---

# 8. Hero CTA

Primary CTA:

**View My Work**

Secondary CTA:

**Download Resume**

Add hover animations.

Example:

View My Work →

On hover:

* Button slightly moves upward
* Gradient becomes brighter
* Arrow moves right
* Glow increases

Download Resume should download the actual resume PDF from:

`/public/resume.pdf`

Do not create a fake download.

---

# 9. Social Links

Add social media icons in the hero and footer.

Include:

* GitHub
* LinkedIn
* Instagram
* Twitter/X
* Email

Use actual configurable URLs.

Create a centralized configuration file so I can easily replace:

```javascript
const socialLinks = {
  github: "...",
  linkedin: "...",
  instagram: "...",
  twitter: "...",
  email: "..."
};
```

Each social icon should have:

* Hover animation
* Glow effect
* Slight scale animation
* Tooltip
* External link behavior

---

# 10. ABOUT SECTION

Create a visually interesting About section.

Heading:

# About Me

Include:

* Professional introduction
* Current role/status
* Education
* Career interests
* Development philosophy
* Short personal introduction

Use a two-column layout.

Left:

Professional profile / abstract visual / animated card.

Right:

About text.

Add animated statistics/cards such as:

* Projects Completed
* Technologies
* Coding Experience
* Certifications

Use animated counters with Framer Motion.

Do not use fake statistics.

Make these values configurable.

---

# 11. ABOUT TIMELINE

Create an animated timeline for:

* Education
* Learning
* Projects
* Certifications
* Career milestones

Timeline should animate as the user scrolls.

Use:

* Framer Motion
* Scroll-based reveal
* Connecting line animation
* Staggered cards

Each timeline card should slightly move into view.

---

# 12. SKILLS SECTION

Create a visually impressive skills section.

Title:

# Skills & Technologies

Divide skills into categories.

### Frontend

* HTML
* CSS
* JavaScript
* React.js

### Backend

* Java
* Spring Boot
* Python
* Flask

### Database

* MySQL
* MongoDB

### Tools

* Git
* GitHub
* VS Code
* Postman

### Concepts

* Data Structures & Algorithms
* OOP
* REST APIs
* Database Management
* Problem Solving

Make the skills configurable.

---

# 13. SKILLS VISUALIZATION

Do NOT simply display boring progress bars.

Use:

* Animated skill cards
* Floating technology icons
* 3D hover effects
* Glow effects
* Magnetic hover interaction
* Staggered entrance animations

Each skill card can contain:

Icon

Technology name

Short description

Experience/level if desired.

On hover:

* Card lifts
* Border glows
* Icon rotates/scales
* Background gradient appears

---

# 14. PROJECTS SECTION

This is one of the most important sections.

Title:

# Featured Projects

Display projects as premium interactive cards.

Each project should contain:

* Project image
* Project name
* Description
* Technologies
* GitHub link
* Live Demo link
* Category
* Year

Example:

## CrowdGuard

Real-time crowd density and safety monitoring platform.

Technologies:

React.js
Python
YOLO
Spring Boot
MySQL

Buttons:

* Live Demo
* GitHub
* Case Study

---

# 15. 3D PROJECT CARDS

Projects must have impressive hover interactions.

Use CSS 3D transforms + Framer Motion.

On mouse movement:

* Card tilts according to cursor position
* Image moves slightly
* Technology badges shift
* Glow follows cursor
* Card rises from the page

Example:

Cursor moves left:

Card tilts slightly left.

Cursor moves right:

Card tilts slightly right.

Keep the effect subtle and professional.

---

# 16. PROJECT FILTER

Add project categories:

* All
* Full Stack
* AI/ML
* Web Development
* Java
* Python

Clicking a category should animate the project grid.

Use Framer Motion layout animations.

No abrupt changes.

---

# 17. PROJECT DETAILS

Clicking a project should open either:

* Animated modal
  OR
* Dedicated project page

Show:

* Project overview
* Problem
* Solution
* Features
* Technology stack
* Architecture
* Challenges
* Results
* GitHub
* Live demo

Use a smooth page/modal transition.

---

# 18. FEATURED ARTICLES SECTION

Create:

# Featured Articles

Display articles/blog posts in attractive cards.

Each card:

* Article image
* Category
* Title
* Short description
* Publication date
* Reading time
* Read Article button

Example categories:

* React
* Java
* DSA
* AI
* Web Development
* Career

Cards should have hover animations.

Add a "View All Articles" CTA.

---

# 19. ARTICLE ANIMATIONS

When articles enter the viewport:

* Fade in
* Slide upward
* Slight scale

On hover:

* Image zooms slightly
* Arrow moves
* Card lifts
* Gradient border appears

Use Framer Motion.

---

# 20. EXPERIENCE / EDUCATION

Create a clean animated section.

Possible layout:

Timeline:

2024
Started learning programming

2025
Built full-stack projects

2026
Advanced development / AI / placement preparation

Make all information configurable.

Do not invent personal achievements.

Use placeholders where information is unknown.

---

# 21. CALL TO ACTION SECTION

Create a powerful final CTA before the footer.

Heading:

# Let's Build Something Amazing

Text:

"I'm always interested in building meaningful products, solving challenging problems and collaborating on exciting ideas."

Buttons:

**Start a Conversation**

**Download Resume**

Add an animated background.

Use:

* Gradient blur
* Particles
* Floating geometric objects
* Glow
* Framer Motion

The CTA should visually feel like the conclusion of the website.

---

# 22. CONTACT SECTION

Create:

# Let's Connect

Include a contact form.

Fields:

* Name
* Email
* Subject
* Message

Button:

**Send Message**

The email address should be configurable.

Example:

`your.email@example.com`

Do NOT hardcode a fake personal email as the final value.

Use:

```javascript
const contactEmail = "YOUR_EMAIL@example.com";
```

The form should provide clear success/error feedback.

If there is no backend/email service, create the frontend in a way that can later connect to an email service.

Do not pretend that an email was actually sent if no email service is configured.

---

# 23. DIRECT EMAIL BUTTON

Add:

**Email Me**

Clicking it should open:

`mailto:YOUR_EMAIL@example.com`

Also show the email address in the contact section.

Add copy-to-clipboard functionality.

When clicked:

"Email copied!"

Animate the confirmation.

---

# 24. FOOTER

Create a premium minimalist footer.

Include:

Your name

Short tagline

Navigation links

Social links:

* GitHub
* LinkedIn
* Instagram
* Twitter/X
* Email

Resume download

Copyright

Example:

"Designed & Built with React"

Add a subtle animated gradient line above the footer.

---

# 25. PAGE TRANSITIONS

If using multiple pages/routes, every route transition must be animated.

Use Framer Motion.

Different pages can have different transition styles.

Examples:

Home:

Fade + scale

About:

Slide from right

Projects:

Blur + fade

Articles:

Vertical reveal

Contact:

Clip/scale transition

Transitions must remain smooth and not feel excessive.

---

# 26. SCROLL ANIMATIONS

The entire portfolio should use scroll-based animation.

Elements can:

* Fade in
* Slide in
* Scale
* Rotate slightly
* Blur → sharp
* Move vertically
* Stagger

Use Framer Motion's viewport/scroll capabilities.

Do not animate everything aggressively.

Create visual hierarchy.

---

# 27. CUSTOM CURSOR

On desktop, create a custom cursor.

Features:

* Small inner dot
* Larger outer circle
* Smooth following
* Expands when hovering links/buttons
* Changes appearance over project cards
* Changes appearance over 3D objects

Disable or simplify the custom cursor on touch devices.

---

# 28. MAGNETIC BUTTONS

Buttons should have subtle magnetic movement.

When the cursor approaches:

* Button moves slightly toward cursor
* Glow increases
* Arrow moves

Do not make movement excessive.

---

# 29. LOADING SCREEN

Create an initial animated loading screen.

Example:

Your initials/logo

↓

Loading animation

↓

Portfolio appears

Use Framer Motion.

Keep loading short.

Do not make users wait unnecessarily.

---

# 30. DARK MODE

The default theme should be dark.

Use:

* Dark background
* Bright text
* Muted secondary text
* Gradient accents
* Glass surfaces

Optionally include a light/dark toggle.

If implemented, the transition should be animated.

---

# 31. RESPONSIVE DESIGN

The portfolio MUST work on:

* Desktop
* Laptop
* Tablet
* Mobile
* Small mobile screens

Breakpoints should be handled carefully.

On mobile:

* Convert multi-column layouts to one column
* Reduce 3D complexity
* Reduce particle count
* Disable custom cursor
* Reduce animation intensity
* Keep buttons easy to tap
* Keep text readable
* Prevent horizontal scrolling
* Optimize images

The website must feel intentionally designed for mobile, not simply compressed from desktop.

---

# 32. PERFORMANCE

Because the website contains:

* Three.js
* Particles
* Framer Motion
* 3D animations

Performance is extremely important.

Implement:

* Lazy loading
* Code splitting
* Lazy loading of heavy 3D components
* Reduced particle count on mobile
* Reduced 3D complexity on low-power devices
* Optimized images
* Avoid unnecessary React re-renders
* Cleanup animation/event listeners
* Avoid excessive DOM animations

Use GPU-friendly transforms wherever possible.

---

# 33. ACCESSIBILITY

The website must include:

* Semantic HTML
* Proper heading hierarchy
* Accessible buttons
* Keyboard navigation
* Visible focus states
* Alt text for images
* Good color contrast
* Form labels
* Reduced-motion support

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

When reduced motion is enabled:

* Disable intense animations
* Disable unnecessary 3D movement
* Reduce particle movement
* Keep navigation functional

---

# 34. SEO

Add:

* Page title
* Meta description
* Open Graph metadata
* Twitter/X metadata
* Favicon
* Semantic HTML

Example title:

"Your Name | Full Stack Developer"

Example description:

"Portfolio of Your Name — Full Stack Developer building modern web applications and interactive digital experiences."

Make all metadata configurable.

---

# 35. PROJECT DATA ARCHITECTURE

Do not hardcode project cards directly into components.

Create a data file.

Example:

```javascript
const projects = [
  {
    title: "Project Name",
    description: "Project description",
    image: "/projects/project1.webp",
    technologies: ["React", "Java", "Spring Boot", "MySQL"],
    github: "https://github.com/...",
    demo: "https://...",
    category: "Full Stack"
  }
];
```

The same approach should be used for:

* Skills
* Articles
* Social links
* Experience
* Education

This makes the portfolio easy to update.

---

# 36. COMPONENT ARCHITECTURE

Use reusable React components.

Suggested structure:

```text
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Hero3D.jsx
│   ├── ParticleBackground.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── SkillCard.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectModal.jsx
│   ├── Articles.jsx
│   ├── ArticleCard.jsx
│   ├── Experience.jsx
│   ├── Contact.jsx
│   ├── CTA.jsx
│   ├── Footer.jsx
│   ├── CustomCursor.jsx
│   └── PageTransition.jsx
│
├── data/
│   ├── projects.js
│   ├── skills.js
│   ├── articles.js
│   ├── experience.js
│   └── socialLinks.js
│
├── pages/
│   ├── Home.jsx
│   ├── AboutPage.jsx
│   ├── ProjectsPage.jsx
│   ├── ArticlesPage.jsx
│   └── ContactPage.jsx
│
├── assets/
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# 37. CODE QUALITY

Follow professional React development practices.

Requirements:

* Functional components
* Reusable components
* Clean folder structure
* Meaningful variable names
* No unnecessary duplication
* No giant components
* Proper state management
* Proper event cleanup
* Responsive CSS
* Comments only where useful

Do not put the entire website inside one component.

---

# 38. ANIMATION PRINCIPLES

The website should be **heavily animated but still professional**.

Animation hierarchy:

### Level 1 — Background

* Particles
* Gradient blobs
* Ambient movement

### Level 2 — Navigation

* Hover
* Active state
* Page transitions

### Level 3 — Content

* Scroll reveal
* Stagger
* Fade
* Slide

### Level 4 — Interaction

* Hover
* Magnetic buttons
* 3D tilt
* Cursor interaction

### Level 5 — Hero

* Three.js
* Floating objects
* 3D icons
* Particle interaction

The animations should support the content rather than hide it.

---

# 39. VISUAL EFFECTS

Use:

* Gradient blur
* Glassmorphism
* Glow
* Soft shadows
* 3D perspective
* Noise/grain texture if appropriate
* Animated borders
* Gradient text
* Blur transitions
* Floating objects
* Subtle parallax

Avoid:

* Excessive rainbow colors
* Excessive flashing
* Huge text everywhere
* Unreadable typography
* Too many simultaneous animations
* Slow transitions

---

# 40. TYPOGRAPHY

Use a modern developer-style font.

Recommended:

* Inter
* Geist
* Space Grotesk
* Sora

Use a strong typographic hierarchy.

Example:

Hero heading:

Large / bold

Section headings:

Large / medium-bold

Body:

Readable / comfortable line height

Code/technical labels:

Monospace font where appropriate.

---

# 41. COLOR SYSTEM

Create CSS variables.

Example:

```css
:root {
  --bg-primary: #050505;
  --bg-secondary: #0d0d12;
  --text-primary: #ffffff;
  --text-secondary: #a1a1aa;
  --accent-primary: #7c3aed;
  --accent-secondary: #06b6d4;
  --border: rgba(255,255,255,0.1);
}
```

Make the entire theme configurable from one location.

---

# 42. IMPORTANT — REAL CONTENT ONLY

Do not invent:

* Jobs
* Companies
* Certifications
* Awards
* GitHub repositories
* Project statistics
* Client names
* Experience
* Email addresses
* Social URLs

Use placeholders such as:

`YOUR_NAME`

`YOUR_EMAIL`

`YOUR_GITHUB_URL`

`YOUR_LINKEDIN_URL`

until I provide the real information.

The portfolio must never present fake achievements as real.

---

# 43. Configuration

Create a central configuration file:

```javascript
const portfolioConfig = {
  name: "YOUR NAME",
  role: "YOUR ROLE",
  email: "YOUR EMAIL",
  location: "YOUR LOCATION",
  resume: "/resume.pdf",

  social: {
    github: "YOUR_GITHUB_URL",
    linkedin: "YOUR_LINKEDIN_URL",
    instagram: "YOUR_INSTAGRAM_URL",
    twitter: "YOUR_TWITTER_URL"
  }
};
```

I should be able to update my personal information without modifying components.

---

# 44. Final User Experience

When someone opens the website:

1. Animated loading screen appears.
2. Hero smoothly enters.
3. Interactive particles begin moving.
4. 3D hero object slowly rotates.
5. Gradient background moves subtly.
6. User can interact with the 3D scene.
7. Navigation remains accessible.
8. Scrolling reveals animated sections.
9. Projects react to cursor movement.
10. Articles animate into view.
11. CTA creates a strong final impression.
12. Contact section makes emailing easy.
13. Footer contains all social links.

The overall experience should feel like a **premium interactive developer portfolio**, not a normal static resume website.

---

# 45. REQUIRED DELIVERABLE

Generate the complete working React project.

Provide:

1. Complete folder structure
2. package.json
3. React components
4. Three.js / React Three Fiber implementation
5. Particle.js implementation
6. Framer Motion animations
7. Responsive CSS
8. Data/config files
9. Routing if multiple pages are used
10. Resume download functionality
11. Social links
12. Contact/email functionality
13. Project filtering
14. Project detail modal/page
15. Article section
16. SEO metadata
17. Accessibility support
18. Mobile optimization
19. Performance optimization
20. Instructions for running locally

The application must run without errors after installing dependencies.

Use placeholder personal information where necessary.

Do not fabricate personal information.

Before finishing, check:

* Desktop responsiveness
* Mobile responsiveness
* Navigation
* Animations
* 3D rendering
* Particle rendering
* Project cards
* Resume download
* Email link
* Social links
* Contact form
* Page transitions
* Accessibility
* Performance
* Console errors

The final result should look like a **high-end 2026 creative developer portfolio with a strong 3D/interactive identity**.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://glyph-developer-showcase.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/390b3389-d00f-463b-954c-cbf32d83da14).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
