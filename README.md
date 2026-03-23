# Personal Finance Dashboard 💰

> A precision-crafted, editorial-style expense tracker application built with React. Beautiful typography, fluid animations, and highly responsive interactions designed to give you Bloomberg-terminal vibes in a consumer app.

**Live Demo URL:** [https://your-live-app-url.vercel.app](https://your-live-app-url.vercel.app) *(Replace with your deployed URL)*

---

### ✨ Key Features

- **Editorial UI Design:** Clean, distraction-free aesthetic utilizing pristine typographic hierarchy (`Instrument Serif` & `IBM Plex`) and subtle glassmorphic UI elements.
- **Real-Time Currency Converter:** Built-in module utilizing live exchange rates from the `ExchangeRate-API`. Swiftly swap between USD, INR, EUR, CAD, and more.
- **Dynamic Formatting Engine:** Smart `Intl.NumberFormat` handling formats all expenses according to selected currency standards (e.g. `₹1,00,000.00` correctly formatted for the Indian Subcontinent).
- **Categorical Breakdown Visulization:** Animated timeline-based horizontal progress bars map out your spending proportions instantly on a separate tracking card.
- **Responsive Architecture:** Fully flexible CSS Grid spanning dual-column desktop arrays to space-saving column stacks on mobile viewports.

### 🛠️ Technology Stack

- **Frontend:** React (Hooks: `useState`, `useEffect`, `useMemo`), Vite
- **Styling:** Custom CSS properties, CSS Grid / Flexbox mapping, Native Keyframe Animations
- **APIs:** Open Exchange Rates (ER-API)
- **Data Persistence:** In-memory runtime persistence (easily reconnectable to `localStorage` or PostgreSQL/Firebase)

### 🚀 Getting Started

If you want to run this dashboard locally, ensure you have Node.js installed.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/expense-tracker.git
   cd expense-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:5173` (or the URL provided by Vite) to view the application running live in your local environment.

### 🎨 Design System ("Ledger Pro")
This project utilizes a custom, ultra-light design system dubbed **Ledger Pro**. 
- Deep `var(--ink)` blacks and stark `#ffffff` surfaces
- Pure `<Animated>` interactive hover accents on actionable components
- "Swiss Editorial" structure with precisely calculated kerning and whitespace for maximum legibility.

---
*Crafted for expense tracking mastery.*
