from flask import Flask, request, jsonify
import json
import os
from datetime import datetime

app = Flask(__name__)
DATA_FILE = 'mensajes.json'

# Cargar mensajes existentes o crear archivo
def cargar_mensajes():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

# Guardar mensaje nuevo
def guardar_mensaje(mensaje):
    mensajes = cargar_mensajes()
    mensajes.append(mensaje)
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(mensajes, f, indent=2, ensure_ascii=False)

@app.route('/webhook', methods=['POST'])
def recibir_mensaje():
    data = request.get_json()
    
    # Extraer datos básicos del mensaje
    try:
        entry = data['entry'][0]
        changes = entry['changes'][0]
        value = changes['value']
        messages = value.get('messages', [])

        if messages:
            msg = messages[0]
            mensaje_recibido = {
                'timestamp': datetime.now().isoformat(),
                'from': msg.get('from'),
                'type': msg.get('type'),
                'body': msg.get('text', {}).get('body', '') if msg.get('type') == 'text' else 'No es texto'
            }

            guardar_mensaje(mensaje_recibido)
            return jsonify({'status': 'ok', 'message': 'Mensaje guardado'}), 200
        else:
            return jsonify({'status': 'no_message'}), 204

    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)}), 400

if __name__ == '__main__':
    app.run(port=5000, debug=True)