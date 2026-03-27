import json
import os
from http.server import HTTPServer, SimpleHTTPRequestHandler
import urllib.parse
import webbrowser

PRODUCTS_FILE = 'c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/scraped_products_extended.json'
SAVE_FILE = 'c:/Users/ADMIN/Desktop/eliteshoes/selected_main_images.json'
PORT = 8080

def load_products():
    with open(PRODUCTS_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def load_selections():
    if os.path.exists(SAVE_FILE):
        with open(SAVE_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {}

def save_selection(product_id, selected_image):
    selections = load_selections()
    selections[product_id] = selected_image
    with open(SAVE_FILE, 'w', encoding='utf-8') as f:
        json.dump(selections, f, indent=2, ensure_ascii=True)

class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.end_headers()
            
            products = load_products()
            selections = load_selections()
            
            html = """
            <!DOCTYPE html>
            <html>
            <head>
                <title>Selecciona la Foto Principal</title>
                <style>
                    body { font-family: system-ui, sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
                    .header { background: #fff; padding: 20px; border-radius: 10px; margin-bottom: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                    .product { background: #fff; padding: 20px; margin-bottom: 20px; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                    .images { display: flex; overflow-x: auto; gap: 10px; padding-bottom: 10px; }
                    .img-container { flex-shrink: 0; width: 150px; cursor: pointer; border: 4px solid transparent; border-radius: 10px; transition: border 0.2s; position: relative;}
                    .img-container:hover { border-color: #ddd; }
                    .img-container.selected { border-color: #000; }
                    .img-container img { width: 100%; height: auto; border-radius: 6px; }
                    .badge { position: absolute; top: 10px; left: 10px; background: black; color: white; padding: 2px 8px; border-radius: 20px; font-weight: bold; font-size: 12px; display: none; }
                    .selected .badge { display: block; }
                </style>
                <script>
                    function selectImage(productId, imageUrl, elId) {
                        fetch('/select', {
                            method: 'POST',
                            body: JSON.stringify({productId, imageUrl})
                        }).then(r => r.json()).then(data => {
                            if(data.success) {
                                document.querySelectorAll(`[data-pid="${productId}"]`).forEach(el => el.classList.remove('selected'));
                                document.getElementById(elId).classList.add('selected');
                            }
                        });
                    }
                </script>
            </head>
            <body>
                <div class="header">
                    <h1>📸 Selector de Foto Principal</h1>
                    <p>Haz clic en la foto que muestra <strong>el par completo de frente</strong> (no la suela) para cada zapatilla. Los cambios se guardan automáticamente. Luego vuelve al chat y avísame.</p>
                </div>
            """
            
            for i, p in enumerate(products):
                pid = p['id']
                pname = p['name']
                images = p.get('images', [p['image']])
                
                # Default to the first image if not selected yet
                selected = selections.get(pid, images[0] if len(images)>0 else "")
                
                html += f'<div class="product"><h3>{i+1}. {pname}</h3><div class="images">'
                for j, img in enumerate(images):
                    is_selected = 'selected' if img == selected else ''
                    safe_id = f"img_{i}_{j}"
                    html += f'''
                    <div class="img-container {is_selected}" data-pid="{pid}" id="{safe_id}" onclick="selectImage('{pid}', '{img}', '{safe_id}')">
                        <span class="badge">PRINCIPAL</span>
                        <img src="{img}" referrerpolicy="no-referrer" />
                    </div>
                    '''
                html += '</div></div>'
                
            html += "</body></html>"
            self.wfile.write(html.encode('utf-8'))
            
        elif self.path == '/select':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length).decode('utf-8')
            data = json.loads(post_data)
            save_selection(data['productId'], data['imageUrl'])
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({'success': True}).encode('utf-8'))
        else:
            super().do_GET()

def run():
    os.chdir('c:/Users/ADMIN/Desktop/eliteshoes/hypestep-next/public')
    server_address = ('', PORT)
    httpd = HTTPServer(server_address, Handler)
    print(f"Servidor iniciado en http://localhost:{PORT}")
    webbrowser.open(f"http://localhost:{PORT}")
    httpd.serve_forever()

if __name__ == '__main__':
    run()
