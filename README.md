# Black-Scholes Options Pricing Calculator

A modern, full-stack web application for calculating European call and put option prices using the Black-Scholes-Merton formula with continuous dividend yield support. Built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui components.

![Next.js](https://img.shields.io/badge/Next.js-14.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- ✨ **Real-time Calculations** - Option prices update instantly as you type
- 🎨 **Modern UI** - Clean, responsive design with dark mode support
- 📱 **Mobile-Friendly** - Fully responsive layout for all devices
- 🔍 **Input Validation** - Visual feedback for invalid inputs
- 💡 **Tooltips** - Helpful explanations for each parameter
- 📊 **Formula Display** - Shows the mathematical formulas used
- 🌙 **Dark Mode** - Toggle between light and dark themes
- ⚡ **Client-Side** - All calculations performed in the browser (no API needed)

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Math:** Custom implementation of Black-Scholes-Merton formula

## Installation

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/black-scholes-calculator.git
cd black-scholes-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Input Parameters

The calculator requires six parameters:

1. **Underlying Price (S)** - Current market price of the underlying asset (must be > 0)
2. **Strike Price (K)** - The price at which the option can be exercised (must be > 0)
3. **Time to Expiration (t)** - Time until expiration in years (e.g., 0.25 for 3 months, 1 for 1 year)
4. **Risk-Free Rate (r)** - Annual risk-free interest rate as percentage (e.g., 5 for 5%)
5. **Dividend Yield (q)** - Annual continuous dividend yield as percentage (e.g., 2 for 2%)
6. **Volatility (σ)** - Annualized volatility as percentage (e.g., 20 for 20%, must be > 0)

### Default Values

The calculator comes pre-filled with example values:
- S = $100
- K = $100
- t = 1 year
- r = 5%
- q = 2%
- σ = 20%

### Results

The calculator displays:
- **Call Option Price** - Theoretical price of a European call option
- **Put Option Price** - Theoretical price of a European put option

Both prices are rounded to 4 decimal places and formatted as currency.

## Black-Scholes-Merton Formula

The calculator implements the complete Black-Scholes-Merton formula with dividend yield:

### Intermediate Calculations

```
d₁ = [ln(S/K) + (r - q + σ²/2)t] / (σ√t)
d₂ = d₁ - σ√t
```

### Option Prices

```
Call = S e^(-qt) N(d₁) - K e^(-rt) N(d₂)
Put  = K e^(-rt) N(-d₂) - S e^(-qt) N(-d₁)
```

Where:
- **S** = Current stock price
- **K** = Strike price
- **t** = Time to expiration (years)
- **r** = Risk-free interest rate (annualized, as decimal)
- **q** = Dividend yield (annualized, as decimal)
- **σ** = Volatility (annualized, as decimal)
- **N(x)** = Cumulative standard normal distribution function

The cumulative normal distribution is implemented using the Abramowitz and Stegun approximation (1964) with maximum error < 1.5 × 10⁻⁷.

## Project Structure

```
black-scholes-calculator/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main calculator page
│   └── globals.css         # Global styles and theme variables
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── tooltip.tsx
│   └── theme-toggle.tsx    # Dark mode toggle component
├── lib/
│   ├── black-scholes.ts   # Black-Scholes calculation logic
│   └── utils.ts           # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Building for Production

```bash
npm run build
npm run start
```

## Features in Detail

### Real-time Calculation
All calculations are performed client-side using React's `useMemo` hook, ensuring instant updates as you modify any input field.

### Input Validation
- Visual feedback with red borders for invalid inputs
- Prevents calculation errors by validating required fields
- Ensures all positive values where required

### Dark Mode
- Toggle button in the top-right corner
- Persists preference in localStorage
- Respects system preferences on first load

### Responsive Design
- Mobile-first approach
- Grid layout adapts from 1 column (mobile) to 3 columns (desktop)
- Touch-friendly interface

## Limitations

- This calculator is for **educational and informational purposes only**
- Assumes European-style options (exercise only at expiration)
- Uses the Black-Scholes-Merton model assumptions:
  - Constant volatility
  - Constant risk-free rate
  - Continuous dividend yield
  - No transaction costs
  - Efficient markets
- **Not financial advice** - Always consult with a qualified financial advisor

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Black-Scholes-Merton model by Fischer Black, Myron Scholes, and Robert Merton
- Abramowitz and Stegun approximation for cumulative normal distribution
- shadcn/ui for the beautiful component library

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Disclaimer:** This tool is for educational purposes only. Option pricing involves significant risk, and past performance does not guarantee future results. Always consult with a qualified financial advisor before making investment decisions.
