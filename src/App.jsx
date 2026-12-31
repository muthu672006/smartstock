
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./App.css";

const stocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: 1250.50, change: 1.25 },
  { symbol: "TCS", name: "Tata Consultancy Services", price: 3450.80, change: 0.85 },
  { symbol: "INFY", name: "Infosys", price: 1580.20, change: -0.65 },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: 1720.40, change: 1.10 },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: 1190.60, change: -0.35 },
  { symbol: "ITC", name: "ITC Limited", price: 430.25, change: 0.75 },
];

const indices = [
  { name: "NIFTY 50", value: "Sample", change: "+0.85%", up: true },
  { name: "SENSEX", value: "Sample", change: "+0.72%", up: true },
  { name: "BANK NIFTY", value: "Sample", change: "-0.24%", up: false },
];

const stockDetails = {
  RELIANCE: {
    high: 1265.50,
    low: 1235.20,
    open: 1240.00,
    volume: "25.4 lakh",
  },
  TCS: {
    high: 3480.00,
    low: 3420.50,
    open: 3440.00,
    volume: "12.8 lakh",
  },
  INFY: {
    high: 1600.00,
    low: 1560.00,
    open: 1590.00,
    volume: "18.2 lakh",
  },
  HDFCBANK: {
    high: 1735.00,
    low: 1705.00,
    open: 1715.00,
    volume: "30.1 lakh",
  },
  ICICIBANK: {
    high: 1205.00,
    low: 1175.00,
    open: 1185.00,
    volume: "21.6 lakh",
  },
  ITC: {
    high: 438.00,
    low: 425.00,
    open: 428.00,
    volume: "16.5 lakh",
  },
};
const chartData = [
  { time: "9 AM", price: 1249},
  { time: "10 AM", price: 1248 },
  { time: "11 AM", price: 1243 },
  { time: "12 PM", price: 1255 },
  { time: "1 PM", price: 1250 },
  { time: "2 PM", price: 1260 },
  { time: "3 PM", price: 1250.5 },
];
function App() {
  const [search, setSearch] = useState("");
  const [watchlist, setWatchlist] = useState(["RELIANCE", "TCS"]);
  const [activePage, setActivePage] = useState("Overview");
  const [selectedStock, setSelectedStock] = useState(null);
  const filteredStocks = stocks.filter(
    (stock) =>
      stock.name.toLowerCase().includes(search.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const toggleWatchlist = (symbol) => {
    setWatchlist((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol]
    );
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">Smart<span>Stock.</span></h2>
        <p className="menu-title">MENU</p>

        {["Overview", "Market Watch", "Watchlist", "Stock Analysis", "Price Alerts"].map(
          (page) => (
            <button
              key={page}
              className={`menu-item ${activePage === page ? "active" : ""}`}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          )
        )}

        <div className="sidebar-bottom">
          <p>PERSONAL MARKET TRACKER</p>
          <small>Powered by SmartStock</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h2>{activePage}</h2>
            <p>Your personal stock market companion</p>
          </div>
          <span className="status">● Demo data</span>
        </header>

        <section className="hero">
          <div>
            <p className="eyebrow">YOUR MARKET COMPANION</p>
            <h1>Track the market.<br />
              <span>Understand every move.</span>
            </h1>
            <p>Monitor stocks, explore market trends and manage your watchlist.</p>
          </div>
          <div className="rupee">₹</div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2>Market Overview</h2>
            <span>Indian Market Indices</span>
          </div>

          <div className="index-grid">
            {indices.map((index) => (
              <div className="index-card" key={index.name}>
                <p>{index.name}</p>
                <h2>{index.value}</h2>
                <strong className={index.up ? "positive" : "negative"}>
                  {index.change}
                </strong>
                <small>Connect market data API to display live values</small>
              </div>
            ))}
          </div>
        </section>
          {selectedStock && (
  <section className="section">
    <div className="section-heading">
      <h2>{selectedStock.name} ({selectedStock.symbol})</h2>
      <button onClick={() => setSelectedStock(null)}>
        Close Details
      </button>
    </div>

    <div className="index-grid">
      <div className="index-card">
        <p>Current Price</p>
        <h2>₹{selectedStock.price.toLocaleString("en-IN")}</h2>
      </div>

      <div className="index-card">
        <p>Day High</p>
        <h2>₹{stockDetails[selectedStock.symbol].high}</h2>
      </div>

      <div className="index-card">
        <p>Day Low</p>
        <h2>₹{stockDetails[selectedStock.symbol].low}</h2>
      </div>

      <div className="index-card">
        <p>Opening Price</p>
        <h2>₹{stockDetails[selectedStock.symbol].open}</h2>
      </div>

      <div className="index-card">
        <p>Volume</p>
        <h2>{stockDetails[selectedStock.symbol].volume}</h2>
      </div>
    </div>
      <div className="chart-container">
  <h3>Price Movement</h3>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={chartData}>
      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
      <XAxis dataKey="time" stroke="#aaa" />
      <YAxis domain={["auto", "auto"]} stroke="#aaa" />
      <Tooltip
        contentStyle={{
          backgroundColor: "#1b1b2b",
          border: "1px solid #444",
          color: "#fff",
        }}
      />
      <Line
        type="monotone"
        dataKey="price"
        stroke="#1caa82"
        strokeWidth={3}
        dot={{ r: 4 }}
        activeDot={{ r: 7 }}
      />
    </LineChart>
  </ResponsiveContainer>

  <p className="demo-note">
    Sample price movement for demonstration only.
  </p>
</div>
    <p className="demo-note">
      These are sample values for demonstration, not live market data.
    </p>
  </section>
)}
        <section className="section">
          <div className="stock-heading">
            <div>
              <h2>{activePage === "Watchlist" ? "My Watchlist" : "Popular Stocks"}</h2>
              <p>Explore and track individual stocks</p>
            </div>

            <input
              type="text"
              placeholder="Search stocks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="stock-table">
            <div className="table-row table-head">
              <span>COMPANY</span>
              <span>PRICE (₹)</span>
              <span>CHANGE</span>
              <span>ACTION</span>
            </div>

            {filteredStocks
              .filter((stock) =>
                activePage === "Watchlist"
                  ? watchlist.includes(stock.symbol)
                  : true
              )
              .map((stock) => (
                <div
                  className="table-row"
                  key={stock.symbol}
                  onClick={() => setSelectedStock(stock)}
                  style={{ cursor: "pointer" }}
                >
                  <div>
                    <strong>{stock.symbol}</strong>
                    <small>{stock.name}</small>
                  </div>
                  <strong>{stock.price.toLocaleString("en-IN")}</strong>
                  <strong className={stock.change >= 0 ? "positive" : "negative"}>
                    {stock.change > 0 ? "+" : ""}
                    {stock.change}%
                  </strong>
                  <button
                    className="watch-button"
                    onClick={() => toggleWatchlist(stock.symbol)}
                  >
                    {watchlist.includes(stock.symbol) ? "★ Saved" : "☆ Add"}
                  </button>
                </div>
              ))}

            {filteredStocks.length === 0 && (
              <p className="empty">No matching stocks found.</p>
            )}
          </div>
        </section>

        <footer>
          SmartStock © 2026 | Personal stock market tracking platform
          <p>Displayed stock prices are sample values, not live market data.</p>
        </footer>
      </main>
    </div>
  );
  
}

export default App;
