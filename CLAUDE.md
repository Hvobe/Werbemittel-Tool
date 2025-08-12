# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single-page web application called "Werbemittel Tool" (Advertising Tool) for managing news and advertising materials in the financial sector. The application runs entirely in the browser without any build process or backend dependencies.

## Development Commands

- **Run application**: Open `index.html` directly in a modern web browser
- **No build process**: The application uses native ES6 modules and runs without compilation
- **Bundle creation**: If needed, combine modules into `app-bundle.js` and `config-bundle.js`

## High-Level Architecture

The application follows a modular JavaScript architecture with separation of concerns:

1. **Page Controller Pattern**: `app.js` acts as the main controller, managing page transitions between News-Liste and Werbemittel-Reporting views. It delegates specific functionality to specialized modules.

2. **Configuration-Driven Forms**: The modal system dynamically generates forms based on the `werbemittelConfig` object, which defines 50+ advertising types with their specific fields, validation rules, and default values.

3. **Event-Driven Updates**: Components communicate through DOM events and direct function calls. The modal system triggers updates to the reporting calendar, which maintains its own state for each day's configurations.

4. **Client-Side Data Management**: All data is managed in-memory with no persistence layer. The reporting module generates CSV exports on-demand by traversing the DOM structure.

5. **Template System**: Pre-defined advertising packages (Basis, Standard, Premium, Kampagne) are applied through a mapping system that auto-configures multiple advertising types simultaneously. Weekly templates can be automatically applied to calendar weeks.

## Critical Implementation Details

- **ISIN Validation**: Implements full ISO 6166 checksum validation algorithm with visual feedback (green/red borders). Supports multi-ISIN selection when news articles contain multiple securities.

- **Modal Multi-Selection**: The modal supports configuring multiple advertising types simultaneously, with shared field values automatically propagating across selected types.

- **Dynamic Calendar Loading**: The reporting calendar initially loads 7 days, then dynamically loads additional days on scroll. Weekly templates are automatically applied silently on page load.

- **Export System**: CSV generation traverses the DOM to collect all configured advertising materials, formatting them with proper escaping and UTF-8 BOM for Excel compatibility.

- **App-Push Configuration**: Special handling for app-push types with time-shifted retargeting fields, dropdown selections for predefined values, and datetime pickers for scheduling.