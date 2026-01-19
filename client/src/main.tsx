import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Initialize Umami Analytics if configured
const initializeAnalytics = () => {
  const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
  const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;

  if (endpoint && websiteId) {
    const script = document.createElement("script");
    script.defer = true;
    script.src = `${endpoint}/umami`;
    script.dataset.websiteId = websiteId;
    document.body.appendChild(script);
  }
};

initializeAnalytics();

createRoot(document.getElementById("root")!).render(<App />);
