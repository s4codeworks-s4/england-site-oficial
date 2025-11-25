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
- Responsive design that works on desktop and mobile
- Interactive squad drawer with team categories
- Player roster with individual player details
- Video integration for match highlights
- Mobile-optimized navigation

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
- Imported from GitHub and configured for Replit environment
- Installed Python 3.11 module
- Set up Python HTTP server with proper cache control headers
- Configured workflow to serve on port 5000 with webview output
- Set up static deployment configuration (deployment target: static, public_dir: .)
- Created .gitignore file with Python-specific patterns
- Verified all functionality works correctly (navigation, drawers, video player, asset loading)

## Architecture Notes
- Static website with no backend dependencies
- Uses CDN resources (Tailwind CSS, Feather icons)
- Simple Python server provides cache control headers for Replit
- All assets load correctly and interactive features work properly