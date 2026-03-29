"""
Deploys the portfolio to Netlify Drop (no login required).
Creates a publicly shareable link for the site.
"""
import os, json, urllib.request, urllib.error, zipfile, io

SITE_DIR = os.path.dirname(os.path.abspath(__file__))

# Files to deploy (exclude server-side Python files and data)
DEPLOY_FILES = [
    'index.html',
    'inbox.html',
    'style.css',
    'main.js',
    'vercel.json',
    'js/animations.js',
    'js/heroObject.js',
    'js/particles.js',
    'js/scene.js',
]

def create_zip():
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w', zipfile.ZIP_DEFLATED) as zf:
        for rel_path in DEPLOY_FILES:
            abs_path = os.path.join(SITE_DIR, rel_path)
            if os.path.exists(abs_path):
                zf.write(abs_path, rel_path)
                print(f"  Added: {rel_path}")
            else:
                print(f"  Skipped (not found): {rel_path}")
    buf.seek(0)
    return buf.read()

def deploy_to_netlify(zip_bytes):
    url = "https://api.netlify.com/api/v1/sites"
    req = urllib.request.Request(
        url,
        data=zip_bytes,
        headers={
            "Content-Type": "application/zip",
        },
        method='POST'
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = json.loads(resp.read())
            return data.get('url') or data.get('deploy_url') or str(data)
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        return f"HTTP Error {e.code}: {body}"
    except Exception as ex:
        return f"Error: {ex}"

if __name__ == "__main__":
    print("Packing portfolio files...")
    zip_bytes = create_zip()
    print(f"Total zip size: {len(zip_bytes)/1024:.1f} KB")
    print("Deploying to Netlify...")
    result = deploy_to_netlify(zip_bytes)
    print(f"\nResult: {result}")
