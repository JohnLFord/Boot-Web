import urllib.request

for method in ['GET', 'POST']:
    req = urllib.request.Request('http://127.0.0.1:8011/linkedin/callback', method=method)
    try:
        with urllib.request.urlopen(req, timeout=5) as r:
            print(method, r.status, r.read().decode())
    except Exception as e:
        print(method, type(e).__name__, e)
