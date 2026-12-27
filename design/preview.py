#!/usr/bin/env python3
"""Shows the finished site from pretty-awesome-games/out (npm run build) at http://localhost:4611"""
import functools, http.server, os
class Server(http.server.ThreadingHTTPServer): request_queue_size = 128
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../pretty-awesome-games/out")
Server(("127.0.0.1", 4611), functools.partial(http.server.SimpleHTTPRequestHandler, directory=out)).serve_forever()
