# Stock Price Visualizer

A full-stack web app that displays interactive stock price charts powered by a Python Flask backend and a React frontend.

## Tech Stack

- **Frontend:** React.js, Recharts, Axios, CSS3
- **Backend:** Python, Flask, Flask-CORS
- **Data:** yfinance (Yahoo Finance API)

## Features

- Search any stock by symbol (e.g. AAPL, TSLA, MSFT)
- View interactive line charts with historical price data
- Switch between time ranges: 1W, 1M, 3M, 1Y
- See current price, open, high, low, and close stats
- Price change and percentage change from period start

## Project Structure

```
stock-visualizer/
├── backend/
│   └── app.py          # Flask server & API routes
└── frontend/
    └── src/
        ├── App.js      # Main React component
        └── App.css     # Styling
```

## Getting Started

### Prerequisites
- Python 3.x
- Node.js

### Backend Setup

```bash
cd backend
pip install flask yfinance flask-cors
python app.py
```

Flask runs on [http://127.0.0.1:5001](http://127.0.0.1:5001)

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /stock/\<symbol\> | Get historical stock data |
| GET | /stock/\<symbol\>?period=1mo | Get data for specific period |
| GET | /health | Health check |

### Supported Periods
- `5d` — 1 Week
- `1mo` — 1 Month
- `3mo` — 3 Months
- `1y` — 1 Year

## Example

Search for `AAPL` to see Apple's stock price history with an interactive chart.

## Screenshots

> Add a screenshot of your app here after running it locally.
