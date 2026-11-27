#!/usr/bin/env python3
"""Տեղային սերվեր: python3 serve.py  ->  բացել http://localhost:8000"""
import http.server, socketserver
PORT = 8000
with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as s:
    print(f"http://localhost:{PORT}"); s.serve_forever()
