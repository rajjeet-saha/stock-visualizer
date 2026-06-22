from flask import Flask, jsonify, request
from flask_cors import CORS
import yfinance as yf

app = Flask(__name__)
CORS(app)

@app.route('/stock/<symbol>')
def get_stock(symbol):
    try:
        period = request.args.get('period', '1mo')
        ticker = yf.Ticker(symbol)
        hist = ticker.history(period=period)

        if hist.empty:
            return jsonify({'error': 'Invalid stock symbol'}), 404

        info = ticker.info
        data = []
        for date, row in hist.iterrows():
            data.append({
                'date': date.strftime('%Y-%m-%d'),
                'close': round(row['Close'], 2),
                'open': round(row['Open'], 2),
                'high': round(row['High'], 2),
                'low': round(row['Low'], 2),
            })

        return jsonify({
            'symbol': symbol.upper(),
            'name': info.get('longName', symbol.upper()),
            'currency': info.get('currency', 'USD'),
            'current_price': round(info.get('currentPrice', data[-1]['close']), 2),
            'data': data
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/health')
def health():
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=False)
