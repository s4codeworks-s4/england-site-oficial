#!/usr/bin/env python3
"""
Simple HTTP server for serving static files.
Configured specifically for Replit environment.
"""

import http.server
import socketserver
import os
from pathlib import Path

# Configuration
PORT = 5000
HOST = "0.0.0.0"  # Bind to all interfaces for Replit
DIRECTORY = "."  # Serve files from current directory

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    
    def end_headers(self):
        # Add cache control headers to prevent caching issues in Replit
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def run_server():
    # Change to the script's directory
    os.chdir(Path(__file__).parent)
    
    with socketserver.TCPServer((HOST, PORT), CustomHTTPRequestHandler) as httpd:
        print(f"Server running at http://{HOST}:{PORT}/")
        print(f"Serving files from: {os.getcwd()}")
        print("Press Ctrl+C to stop the server")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")

if __name__ == "__main__":
    run_server()