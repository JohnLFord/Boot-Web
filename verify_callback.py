import json
import urllib.request

payload = json.dumps({'code': 'demo-code'}).encode()
req = urllib.request.Request(
    'http://127.0.0.1:8011/linkedin/callback',
    data=payload,
    headers={'Content-Type': 'application/json'},
    method='POST',
)
with urllib.request.urlopen(req, timeout=5) as response:
    print(response.status)
    print(response.read().decode())
