# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single-page web application called "Werbemittel Tool" (Advertising Tool) for managing news and advertising materials. The application was originally contained in a single HTML file (`werbemittel-tool-final.html`) but has been refactored into a modular structure with separate CSS and JavaScript files.

## Architecture

The application consists of two main sections:
1. **News-Liste** - A news management interface displaying financial news items with ISIN/WKN codes
2. **Werbemittel-Reporting** - Advertising material reporting and planning interface

### Key Features
- Modal-based advertising material configuration for 50+ different ad types
- ISIN validation with proper checksum calculation
- Template system for different advertising packages (Basis, Standard, Premium, Kampagne)
- Export functionality for reporting data (CSV format)
- Weekly template application for advertising campaigns
- Calendar-based reporting view with dynamic loading

## Development Commands

No build process is required for this application:
- **Run**: Simply open `index.html` in a modern web browser
- **Bundle JavaScript** (if needed): The app uses bundled JS files (`app-bundle.js`, `config-bundle.js`) that combine module functionality

## Code Structure

```
/
├── index.html              # Main HTML file
├── css/
│   ├── main.css           # Global styles and common components
│   ├── news-list.css      # News list page specific styles
│   ├── modal.css          # Modal and form styles
│   └── reporting.css      # Reporting page specific styles
├── js/
│   ├── app.js             # Main application controller
│   ├── config.js          # Configuration and constants
│   ├── validation.js      # Input validation functions
│   ├── modal.js           # Modal management and form handling
│   ├── reporting.js       # Reporting page functionality
│   ├── app-bundle.js      # Bundled version of app modules
│   └── config-bundle.js   # Bundled version of config
└── werbemittel-tool-final.html  # Original single-file version
```

## Key JavaScript Modules

- **app.js**: Handles page navigation, application initialization, and global event listeners
- **config.js**: Contains `werbemittelConfig` object defining all advertising types and their fields, plus template definitions
- **validation.js**: ISIN validation with checksum calculation following ISO 6166 standard
- **modal.js**: Modal operations, dynamic form generation, template loading, and preview updates
- **reporting.js**: Calendar view generation, CSV export, weekly template application, and dynamic day loading

## Advertising Material Types (Werbemittel)

The system supports over 50 different advertising formats organized in categories:
- **Premium Platzierungen**: topnews1-3, bubble, floating
- **Standard Werbemittel**: Various app positions, push notifications, newsletters
- **Artikel & Content**: artikel1-3, premiumbox variants
- **App-Bereiche**: community, watchlist, portfolio, etc.
- **Timeline**: timeline1-5 positions
- **Push-Benachrichtigungen**: app-push variants, web-push
- **Web-Werbemittel**: topnews-web, content-news, banner-ad
- **Spezial Werbemittel**: socialshares, wallpaper, halfpagead

Each type has specific configuration fields defined in `werbemittelConfig`.

## Important Implementation Details

1. **ISIN Validation**: The validation function in `validation.js` implements the full ISO 6166 checksum algorithm
2. **Modal System**: Supports multi-selection mode for configuring multiple ad types simultaneously
3. **Reporting Page**: Uses a calendar-based view with lazy loading (initially loads 7 days, then more on demand)
4. **Data Persistence**: All data is managed client-side with no backend integration
5. **Export Functionality**: CSV export includes all configured advertising material data
6. **Template System**: Pre-defined templates (Basis, Standard, Premium, Kampagne) auto-configure multiple ad types