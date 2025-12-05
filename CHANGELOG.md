# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Real-time stock market data integration
- Live IPO tracking with notifications
- Mutual fund comparison tool
- AI-powered RAG analysis for holdings
- Market news integration
- Backend API integration
- User authentication backend
- Data persistence and database

## [0.2.0] - 2025-12-05

### Added
- Console application with collapsible sidebar
- Dashboard page with portfolio overview and statistics
- Portfolio management:
  - Portfolio page with holdings list
  - Individual holding detail page with RAG summary placeholder
  - Add Holding dialog with form validation
- Watchlist functionality:
  - Watchlist page for tracking stocks and funds
  - Add to Watchlist dialog
  - Market movers section
- Alert system:
  - Alerts page for managing price and IPO alerts
  - Create Alert dialog with multiple alert types
  - Alert history tracking
- Settings page with multiple sections:
  - Profile settings
  - Security settings
  - Notification preferences
  - Appearance settings
  - Danger zone
- Console Header:
  - Collapsible sidebar toggle
  - Universal search bar
  - Logout button
- Console Sidebar:
  - Navigation menu with icons
  - Active route highlighting
  - Smooth collapse/expand animations
  - Tooltip support when collapsed
- Dialog components:
  - Add Holding dialog
  - Add to Watchlist dialog
  - Create Alert dialog
- Sidebar context for state management
- Cookie consent banner

### Changed
- Updated branding to "MiloFin" (capital F)
- Changed primary color to #ff914d (orange)
- Updated font to Manrope
- Improved header with vertical divider
- Enhanced footer layout

## [0.1.0] - 2025-12-05

### Added
- Initial project setup with Next.js 14
- TypeScript configuration
- Tailwind CSS integration
- shadcn/ui component library setup
- Authentication system:
  - Login page with email/password authentication
  - Signup page with form validation
  - Forgot password functionality
  - Reset password page
- Legal pages:
  - Privacy Policy
  - Terms of Service
  - Cookie Policy
- UI Components:
  - Button component with multiple variants
  - Card components for content containers
  - Input component with icon support
  - Label component for form fields
  - Dialog component for modals
- Shared components:
  - AppHeader for auth and legal pages
  - AppFooter with two-column layout
- Responsive authentication layout with gradient backgrounds
- Password visibility toggle feature
- Form validation and loading states
- Navigation between auth pages
- Project documentation:
  - README with setup instructions
  - MIT License
  - Security policy
  - Code of Conduct
  - Contributing guidelines
  - This changelog

### Security
- Client-side form validation
- Password confirmation on signup
- Secure password input fields

## [0.0.1] - 2025-12-05

### Added
- Project initialization
- Basic project structure

---

## Legend

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security improvements

[Unreleased]: https://github.com/yourusername/milofin/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/yourusername/milofin/releases/tag/v0.2.0
[0.1.0]: https://github.com/yourusername/milofin/releases/tag/v0.1.0
[0.0.1]: https://github.com/yourusername/milofin/releases/tag/v0.0.1
