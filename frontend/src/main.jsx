import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// ✅ Load Eruda only in development mode
if (import.meta.env.DEV) {
  import("eruda").then((eruda) => {
    eruda.init();
    console.log("🧩 Eruda console loaded!");
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
