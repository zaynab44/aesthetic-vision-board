import { useState } from "react";
import axios from "axios";

const UNSPLASH_KEY = "PpioRhbMo8WudB-ZAYGh92FcatwmHfZcgEGm3yAEsjU";

const VIBES = [
  { label: "Dark Academia", query: "dark academia library books vintage" },
  { label: "Cottagecore", query: "cottagecore nature flowers cottage cozy" },
  { label: "Minimalist", query: "minimalist clean white aesthetic" },
  { label: "Y2K", query: "y2k aesthetic colorful retro 2000s" },
  { label: "Aesthetic Nature", query: "aesthetic nature forest mountains peaceful" },
  { label: "City Vibes", query: "city night lights urban aesthetic" },
  { label: "Cozy Winter", query: "cozy winter snow warm blanket" },
  { label: "Sunset Dreams", query: "sunset golden hour aesthetic sky" },
];

const QUOTES = {
  "Dark Academia": [
    { text: "She is too fond of books and it has turned her brain.", author: "Louisa May Alcott" },
    { text: "I took a deep breath and listened to the old brag of my heart.", author: "Sylvia Plath" },
  ],
  "Cottagecore": [
    { text: "In every walk with nature, one receives far more than he seeks.", author: "John Muir" },
    { text: "Adopt the pace of nature. Her secret is patience.", author: "Ralph Waldo Emerson" },
  ],
  "Minimalist": [
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "Less is more.", author: "Ludwig Mies van der Rohe" },
  ],
  "Y2K": [
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "Be yourself. Everyone else is already taken.", author: "Oscar Wilde" },
  ],
  "Aesthetic Nature": [
    { text: "Look deep into nature and you will understand everything better.", author: "Albert Einstein" },
    { text: "The earth has music for those who listen.", author: "William Shakespeare" },
  ],
  "City Vibes": [
    { text: "The city is not a concrete jungle. It is a human zoo.", author: "Desmond Morris" },
    { text: "Cities are the greatest creations of humanity.", author: "Daniel Libeskind" },
  ],
  "Cozy Winter": [
    { text: "Winter is not a season, it is a celebration.", author: "Anamika Mishra" },
    { text: "There is no such thing as bad weather, only bad clothing.", author: "Scandinavian Proverb" },
  ],
  "Sunset Dreams": [
    { text: "Every sunset brings the promise of a new dawn.", author: "Ralph Waldo Emerson" },
    { text: "Sunsets are proof that endings can be beautiful.", author: "Unknown" },
  ],
};

const COLORS = {
  "Dark Academia": [
    { name: "Antique Brown", hex: "#8B6914", bg: "#1a1208" },
    { name: "Aged Paper", hex: "#D4C5A9", bg: "#2a2415" },
    { name: "Forest Night", hex: "#2D4A3E", bg: "#0d1a16" },
  ],
  "Cottagecore": [
    { name: "Rose Blush", hex: "#F4A7B9", bg: "#2a1520" },
    { name: "Sage Green", hex: "#87A878", bg: "#182015" },
    { name: "Cream", hex: "#FFFDD0", bg: "#2a2a1a" },
  ],
  "Minimalist": [
    { name: "Pure White", hex: "#FFFFFF", bg: "#1a1a1a" },
    { name: "Warm Gray", hex: "#9CA3AF", bg: "#1e1e1e" },
    { name: "Charcoal", hex: "#374151", bg: "#111111" },
  ],
  "Y2K": [
    { name: "Hot Pink", hex: "#FF69B4", bg: "#2a0f1e" },
    { name: "Electric Blue", hex: "#00BFFF", bg: "#0a1a2a" },
    { name: "Lime Green", hex: "#32CD32", bg: "#0a1a0a" },
  ],
  "Aesthetic Nature": [
    { name: "Forest Green", hex: "#228B22", bg: "#0a1a0a" },
    { name: "Earth Brown", hex: "#8B4513", bg: "#1a0d08" },
    { name: "Sky Blue", hex: "#87CEEB", bg: "#0f1a20" },
  ],
  "City Vibes": [
    { name: "Neon Purple", hex: "#BF00FF", bg: "#1a0a2a" },
    { name: "Steel Blue", hex: "#4682B4", bg: "#0a1020" },
    { name: "Concrete", hex: "#C0C0C0", bg: "#1a1a1a" },
  ],
  "Cozy Winter": [
    { name: "Icy Blue", hex: "#B0E0E6", bg: "#0f1820" },
    { name: "Warm Red", hex: "#CD5C5C", bg: "#200f0f" },
    { name: "Snow White", hex: "#FFFAFA", bg: "#1a1a1a" },
  ],
  "Sunset Dreams": [
    { name: "Golden Hour", hex: "#FFD700", bg: "#1a1500" },
    { name: "Coral Pink", hex: "#FF6B6B", bg: "#1a0f0f" },
    { name: "Purple Dusk", hex: "#9B59B6", bg: "#150a1a" },
  ],
};

export default function App() {
  const [selectedVibe, setSelectedVibe] = useState(null);
  const [customInput, setCustomInput] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [currentVibeName, setCurrentVibeName] = useState("");

  const generateBoard = async () => {
    const vibeName = selectedVibe ? selectedVibe.label : customInput.trim();
    const query = selectedVibe ? selectedVibe.query : customInput.trim();

    if (!query) {
      alert("Please select a vibe or type your own!");
      return;
    }

    setLoading(true);
    setGenerated(false);

    try {
      const response = await axios.get(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12&orientation=portrait`,
        { headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` } }
      );

      setImages(response.data.results);
      setCurrentVibeName(vibeName);
      setGenerated(true);
    } catch (err) {
      alert("Failed to load images. Check your Unsplash API key.");
    }

    setLoading(false);
  };

  const resetBoard = () => {
    setImages([]);
    setGenerated(false);
    setSelectedVibe(null);
    setCustomInput("");
    setCurrentVibeName("");
  };

  const quotes = QUOTES[currentVibeName] || QUOTES["Minimalist"];
  const colors = COLORS[currentVibeName] || COLORS["Minimalist"];

  const buildBoard = () => {
    const items = [];
    let imageIndex = 0;
    let quoteIndex = 0;
    let colorIndex = 0;

    for (let i = 0; i < 15; i++) {
      const rand = Math.random();
      if (rand < 0.6 && imageIndex < images.length) {
        items.push({ type: "image", data: images[imageIndex++] });
      } else if (rand < 0.8 && quoteIndex < quotes.length) {
        items.push({ type: "quote", data: quotes[quoteIndex++] });
      } else if (colorIndex < colors.length) {
        items.push({ type: "color", data: colors[colorIndex++] });
      } else if (imageIndex < images.length) {
        items.push({ type: "image", data: images[imageIndex++] });
      }
    }

    return items;
  };

  const boardItems = generated ? buildBoard() : [];

  return (
    <div className="app">
      <div className="hero">
        <div className="hero-badge">Aesthetic Vision Board</div>
        <h1>Create Your Vision Board</h1>
        <p>Pick a vibe or describe your aesthetic and we will build a beautiful board just for you.</p>

        <div className="vibes-row">
          {VIBES.map((v) => (
            <button
              key={v.label}
              className={`vibe-chip ${selectedVibe?.label === v.label ? "active" : ""}`}
              onClick={() => {
                setSelectedVibe(v);
                setCustomInput("");
              }}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="search-row">
          <input
            className="search-input"
            type="text"
            placeholder="Or describe your own vibe..."
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              setSelectedVibe(null);
            }}
          />
          <button
            className="generate-btn"
            onClick={generateBoard}
            disabled={loading}
          >
            {loading ? "Building..." : "✨ Generate Board"}
          </button>
        </div>
      </div>

      <div className="board-section">
        {loading && (
          <div className="loading-state">
            <div className="loading-dots">
              <span></span><span></span><span></span>
            </div>
            <p>Building your vision board...</p>
          </div>
        )}

        {!loading && !generated && (
          <div className="empty-state">
            <div className="empty-icon">🎨</div>
            <h2>Your vision board will appear here</h2>
            <p>Select a vibe above or type your own aesthetic to get started.</p>
          </div>
        )}

        {!loading && generated && (
          <>
            <div className="board-header">
              <div>
                <div className="board-title">{currentVibeName} Board</div>
                <div className="board-subtitle">Your personalized aesthetic vision board</div>
              </div>
              <button className="reset-btn" onClick={resetBoard}>Reset</button>
            </div>

            <div className="mood-board">
              {boardItems.map((item, i) => {
                if (item.type === "image") {
                  return (
                    <img
                      key={i}
                      className="board-image"
                      src={item.data.urls.regular}
                      alt={item.data.alt_description || "aesthetic"}
                    />
                  );
                }
                if (item.type === "quote") {
                  return (
                    <div key={i} className="quote-card">
                      <div className="quote-text">"{item.data.text}"</div>
                      <div className="quote-author">— {item.data.author}</div>
                    </div>
                  );
                }
                if (item.type === "color") {
                  return (
                    <div key={i} className="color-card" style={{ background: item.data.bg }}>
                      <div className="color-swatch" style={{ background: item.data.hex }}></div>
                      <div className="color-name">{item.data.name}</div>
                      <div className="color-hex">{item.data.hex}</div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}