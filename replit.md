# England Football Team Website

## Overview
This is a static website for the England football team showcasing team information, player rosters, and match details. The site features a modern, responsive design built with HTML, CSS, and JavaScript.

## Project Structure
- **Frontend**: Pure HTML/CSS/JavaScript using Tailwind CSS framework
- **Server**: Python HTTP server for serving static files
- **Deployment**: Configured for static deployment on Replit

## Key Files
- `index.html` - Main landing page with team overview and latest match
- `england-principal.html` - England Principal team roster page
- `script.js` - JavaScript for interactive features (mobile menu, drawers, video player)
- `style.css` - Custom CSS styles and animations
- `server.py` - Python HTTP server configured for Replit environment
- Assets: `logo-england.svg`, `s4codeworks.svg`, `back.jpg`

## Features
- **Ultra-Modern 2025 Design**: Glassmorphism effects, gradient meshes, and micro-interactions
- **Mobile-First Responsive**: Perfect responsiveness across all devices (mobile, tablet, desktop)
- **Modern "Última Partida" Section**: Redesigned with video player, glassmorphism cards, and gradient backgrounds
- **Revamped Player Roster Page**: Modern hero section, responsive grid layout, and interactive player cards
- Interactive squad drawer with team categories
- Video integration for match highlights
- Scroll-snap features for horizontal stat cards on mobile
- Animated transitions and hover effects

## Technical Setup
- **Language**: Python 3.11 (for server)
- **Framework**: Static HTML with Tailwind CSS (CDN)
- **Server**: Custom Python HTTP server
- **Port**: 5000 (configured for Replit environment)
- **Deployment**: Autoscale deployment target

## Running the Project
The project runs automatically via the configured workflow:
- Server: `python server.py`
- URL: Available at port 5000
- All static assets are served correctly with cache control headers

## Recent Changes (2025-11-25)

### Initial Setup
- Imported from GitHub and configured for Replit environment
- Installed Python 3.11 module
- Set up Python HTTP server with proper cache control headers
- Configured workflow to serve on port 5000 with webview output
- Set up static deployment configuration (deployment target: static, public_dir: .)
- Created .gitignore file with Python-specific patterns

### Modernization (Ultra-Modern 2025 Design)
- **CSS Overhaul**: Added 200+ lines of modern CSS with glassmorphism, gradients, and micro-interactions
- **index.html Redesign**: Completely redesigned "Última Partida" section with modern cards, responsive video player, and gradient backgrounds
- **england-principal.html Remake**: Fully rewrote with mobile-first approach, modern hero section, and responsive player cards
- **Feather Icons Fix**: Pinned to v4 UMD bundle (v4.29.0) with guarded replace() calls for reliability
- **Responsive Breakpoints**: Implemented mobile, tablet, and desktop breakpoints with scroll-snap features
- **Modern UI Techniques**: Backdrop-blur effects, gradient mesh backgrounds, animated transitions, and hover states
- Verified all functionality works correctly across all devices

## Architecture Notes
- Static website with no backend dependencies
- Uses CDN resources (Tailwind CSS v3.4+, Feather Icons v4.29.0)
- Simple Python server provides cache control headers for Replit
- All assets load correctly and interactive features work properly
- **Design System**: Mobile-first approach with modern CSS techniques (glassmorphism, gradients)
- **Icon System**: Feather Icons v4 UMD bundle with runtime checks for reliability
- **Future Production Note**: Replace Tailwind CDN with PostCSS/CLI build pipeline for production deployment