from flask import Flask, send_from_directory, request, jsonify
import json
import os
import threading

app = Flask(__name__)

TULOS_TIEDOSTO = os.path.join(app.root_path, 'tulokset.json')
tulos_lukko = threading.Lock()


@app.route('/')
def home():
    return send_from_directory('static', 'index.html')

#SELAIN VOI HAKEA STATIC KANSION TIEDOSTOT

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('static', filename)

#HAKEE ENNÄTYKSET JA PALAUTTAA NE

@app.route('/api/tulokset', methods=['GET'])
def hae_tulokset():
    with tulos_lukko:
        if not os.path.exists(TULOS_TIEDOSTO):
            return jsonify([])

        try:
            with open(TULOS_TIEDOSTO, 'r', encoding='utf-8') as tiedosto:
                tulokset = json.load(tiedosto)
        except (json.JSONDecodeError, OSError):
            tulokset = []

    return jsonify(tulokset)

#VASTAANOTTAA SELAIMELTA UUDEN TULOKSEN

@app.route('/api/tallenna', methods=['POST'])
def tallenna_tulos():
    data = request.get_json(silent=True) or {}

# HEATAAN NIMI POISTETAAN VÄLILYÖNNIT JA RAJOITETAAN MERKKIMÄÄRÄ 12
   
    nimi = str(data.get('nimi', 'Nimetön')).strip()[:12] or 'Nimetön'

    try:
        pisteet = int(data.get('pisteet'))
        if pisteet < 0:
            return jsonify({'virhe': 'Virheellinen pistemäärä'}), 400
    except (TypeError, ValueError):
        return jsonify({'virhe': 'Virheellinen pistemäärä'}), 400

    # ESTETÄÄN PÄÄLLEKKÄINEN TALLENTAMINEN
    with tulos_lukko:
        if os.path.exists(TULOS_TIEDOSTO):
            try:
                with open(TULOS_TIEDOSTO, 'r', encoding='utf-8') as tiedosto:
                    tulokset = json.load(tiedosto)
            except (json.JSONDecodeError, OSError):
                tulokset = []
        else:
            tulokset = []

       # LISÄTÄÄN PELAAJA JA PISTEET LISTAAN
        tulokset.append({
            'nimi': nimi,
            'pisteet': pisteet
        })

      # JÄRJESTETÄÄN TOP 5 TULOSTA SUURIMMASTA PIENINPÄÄN
        tulokset.sort(key=lambda t: t['pisteet'], reverse=True)
        tulokset = tulokset[:5]

       # VÄLIAIKAINEN TIEDOSTO
        valiaikainen = TULOS_TIEDOSTO + '.tmp'

        # TALLENNETAAN VÄLIAIKAISEEN TIEDOSTOON TULOKSET
        with open(valiaikainen, 'w', encoding='utf-8') as tiedosto:
            json.dump(tulokset, tiedosto, ensure_ascii=False, indent=2)

        # KORVATAAN VANHA LISTA UUDELLA
        os.replace(valiaikainen, TULOS_TIEDOSTO)

    return jsonify(tulokset)


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000)