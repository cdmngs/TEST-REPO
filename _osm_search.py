import urllib.request
query = '[out:json][timeout:25];(node["name"~"7[- ]?11",i](11.204,124.843,11.209,124.852);way["name"~"7[- ]?11",i](11.204,124.843,11.209,124.852);relation["name"~"7[- ]?11",i](11.204,124.843,11.209,124.852););out center;'
req = urllib.request.Request('https://overpass-api.de/api/interpreter', data=query.encode('utf-8'), headers={
    'User-Agent': 'Mozilla/5.0 (compatible; GitHub Copilot/1.0; +https://github.com)',
    'Content-Type': 'application/x-www-form-urlencoded'
})
with urllib.request.urlopen(req, timeout=30) as resp:
    print(resp.read().decode('utf-8'))
