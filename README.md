# TriBudget™ — Product Website

A responsive product website for TriBudget, a personal financial
management mobile application developed by Seleno Development.

This project demonstrates the complete process of designing and
developing a website, from wireframes and high-fidelity prototypes
in Figma to a functional React application.

## Project Overview

The purpose of this website is to introduce TriBudget, showcase
its budgeting features, and provide users with access to product
information, legal documentation and customer support.

## UI/UX Design Process

- Project requirements and content organization
- Mobile-first design approach
- Low-fidelity wireframes
- High-fidelity mobile and desktop designs
- Design system and color variables
- Reusable UI components
- Typography and visual hierarchy
- Responsive layouts
- Accessibility and usability considerations

Design tool: Figma

## Design Previews

### Low-Fidelity Wireframe

The initial wireframe focused on content organization,
information hierarchy and mobile-first layout.

<img src="docs/wireframes.png" alt="Mobile wireframe" width="260">

### High-Fidelity Mobile Design

The mobile design incorporates the TriBudget brand identity,
design system, typography and reusable UI elements.

<img src="docs/figma-mobile.png" alt="Mobile UI design" width="260">

### High-Fidelity Desktop Design

The desktop design adapts the mobile-first layout
to larger screens while maintaining visual consistency.

<img src="docs/figma-desktop.png" alt="Desktop UI design" width="800">

## Technologies Used

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap
- Bootstrap Icons
- React Router
- Vite
- Git and GitHub

## Website Features

- Responsive navigation
- Product introduction and hero section
- Reusable feature cards
- Responsive application screenshot gallery
- Floating Back to Top button
- Automatic scroll management
- Client-side routing
- Interactive FAQ section
- Privacy Policy and Terms of Use
- Customer support page
- Custom 404 error page
- SEO and Open Graph metadata

## Design System

| Color          | HEX       |
| -------------- | --------- |
| Primary        | `#295E67` |
| Accent         | `#69C4B0` |
| Navy           | `#171234` |
| Light Surface  | `#E2F2F6` |
| White Surface  | `#FFFFFF` |
| Primary Text   | `#212529` |
| Secondary Text | `#6C757D` |

Typography: Poppins

Layout: Bootstrap Grid, CSS Flexbox and CSS Grid.

## Project Structure

```text
tribudget-site/
├── public/
│   ├── .htaccess
│   └── social-preview.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── Features.jsx
│   │   ├── Gallery.jsx
│   │   ├── Footer.jsx
│   │   ├── BackToTop.jsx
│   │   └── ScrollToTop.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Privacy.jsx
│   │   ├── Terms.jsx
│   │   ├── Support.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── SECURITY.md
└── README.md
```

## Website Routes

| Route      | Page              |
| ---------- | ----------------- |
| `/`        | Home              |
| `/privacy` | Privacy Policy    |
| `/terms`   | Terms of Use      |
| `/support` | Contact & Support |
| `*`        | Page Not Found    |

## Installation and Local Development

Clone the repository:

```bash
git clone https://github.com/SelenoDev/tribudget-site.git
```

Navigate to the project directory:

```bash
cd tribudget-site
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

## Production Build

Generate optimized production files:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Quality Assurance

Tools used for testing and code quality:

- Chrome Developer Tools
- Google Lighthouse
- ESLint
- SonarQube
- npm Audit
- Responsive browser and mobile testing

### Initial Lighthouse Results

Mobile audit performed in the local development environment.

| Category       |   Score |
| -------------- | ------: |
| Performance    |  98/100 |
| Accessibility  | 100/100 |
| Best Practices | 100/100 |
| SEO            | 100/100 |

Additional performance optimization and production testing are planned.

### Static Code Analysis

- ESLint: 0 reported errors or warnings
- npm Audit: 0 known vulnerabilities at the time of testing

## Security

Security measures include:

- Dependency vulnerability auditing
- GitHub Dependabot
- GitHub CodeQL configuration
- Secret scanning
- Push protection
- Content Security Policy (CSP)
- HTTP security headers
- Directory listing protection
- Responsible vulnerability reporting

Server-level protections are pending production verification.

For vulnerability reporting, see the SECURITY.md file.

## Deployment

Target hosting provider: IONOS

Production domain: https://tribudget.com

Status: Preparing for production deployment.

## Developer

Designed and developed by Seleno Development.

This project demonstrates skills in:

- UI/UX Design
- Front-End Development
- Responsive Web Design
- Component-Based Architecture
- Client-Side Routing
- Design Systems
- Web Accessibility
- Technical SEO
- Software Quality Assurance
- Web Security
- Version Control

Website: https://selenodev.com

Contact: selenodevelopment@gmail.com

## Copyright

Copyright © 2026 Seleno Development.
All rights reserved.

Third-party libraries remain subject to their respective licenses.
