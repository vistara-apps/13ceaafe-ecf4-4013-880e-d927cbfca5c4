# COT Signals - Base Mini App

Navigate Markets with Sentiment & COT Data

## Features

- **Real-time Sentiment Feed**: Instant sentiment scores for crypto assets
- **Customizable Dashboard**: Personalized trading information hub
- **Trading Signals**: Data-backed buy/sell signals from sentiment + COT analysis
- **COT Report Analysis**: Simplified Commitment of Traders insights

## Tech Stack

- Next.js 15 with App Router
- TypeScript
- Tailwind CSS
- MiniKit for Base integration
- OnchainKit components
- Recharts for data visualization

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
# Add your MiniKit API key
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                 # Next.js App Router
├── components/          # React components
├── lib/                 # Utilities and types
└── public/             # Static assets
```

## Base Mini App Integration

This app is built as a Base Mini App using MiniKit, providing:
- Seamless wallet integration
- Social-native UX within Base App
- Frame actions for data refresh and customization
- Notification system for trading signals

## License

MIT
