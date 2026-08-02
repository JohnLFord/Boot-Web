import json
import urllib.request

req = urllib.request.Request(
    'http://127.0.0.1:8011/linkedin/callback',
    data=json.dumps({'code': 'demo-code'}).encode(),
    headers={'Content-Type': 'application/json'},
    method='POST',
)
try:
    with urllib.request.urlopen(req, timeout=5) as r:
        print(r.status)
        print(r.read().decode())
except Exception as e:
    print(type(e).__name__, e)
