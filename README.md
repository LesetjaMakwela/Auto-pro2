# Vault OBS + OTE Analyzer V3

Installable Android PWA with candlestick chart and automatic heuristic SMC analysis.

## Vault Markets connection
Vault Markets currently promotes MT4/MT5 as its trading platforms. This app therefore uses a **broker bridge** architecture rather than pretending there is a public browser API. The UI accepts a WebSocket bridge URL and expects normalized OHLC messages.

Example bridge message:
```json
{"type":"candle","symbol":"XAUUSD","time":1723812000,"open":3350.1,"high":3352.4,"low":3348.8,"close":3351.7}
```

The bridge can be an MT5 Expert Advisor or a small local/server service that reads authorized MT5 data and forwards candles. Never put a Vault/MT5 password inside this web app.

## Run
npm install
npm run dev

## Android
Build with `npm run build`, deploy the `dist` folder to HTTPS hosting, open it in Chrome on Android, then use **Add to Home screen / Install app**.

## Safety
Signals are decision support, not guaranteed predictions. Backtest and paper trade first.
