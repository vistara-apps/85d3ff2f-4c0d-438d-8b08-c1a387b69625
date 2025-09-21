# Airdrop Hunter

A comprehensive Base Mini App for tracking and optimizing cryptocurrency airdrops. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

### Core Features
- **Airdrop Signals**: Proactive alerts on high-probability airdrop opportunities
- **Eligibility Checklist**: Guided checklists for airdrop qualification
- **Unified Dashboard**: Centralized tracking of all active airdrop campaigns
- **Gas Fee Optimizer**: Smart timing recommendations to minimize transaction costs

### Technical Features
- **Base Wallet Integration**: Seamless wallet connection and transaction monitoring
- **Farcaster Frame Support**: Embedded eligibility checking in Farcaster casts
- **Real-time Updates**: Live gas price monitoring and optimization
- **Progressive Web App**: Installable as a standalone app

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **UI Components**: Custom component library
- **Wallet Integration**: ethers.js, wagmi
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd airdrop-hunter
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── airdrops/[id]/     # Individual airdrop detail pages
│   ├── frame/             # Farcaster Frame integration
│   ├── gas-optimizer/     # Gas fee optimization page
│   ├── settings/          # User settings and preferences
│   ├── globals.css        # Global styles and design tokens
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home dashboard
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components (Card, Button, etc.)
│   └── app-shell.tsx     # Main app layout component
├── hooks/                # Custom React hooks
│   └── use-wallet.ts     # Wallet connection logic
├── lib/                  # Utility libraries
│   └── utils.ts          # General utilities (cn function)
├── stores/               # Zustand state stores
│   ├── user-store.ts     # User data and preferences
│   └── airdrop-store.ts  # Airdrop data and progress
├── types/                # TypeScript type definitions
│   └── index.ts          # Main type definitions
└── utils/                # Helper functions
    ├── api.ts           # API integration utilities
    └── mock-data.ts     # Mock data for development
```

## Design System

### Colors
- Background: `hsl(220 20% 10%)`
- Primary: `hsl(220 80% 45%)`
- Accent: `hsl(30 80% 55%)`
- Text: `hsl(0 0% 95%)`

### Typography
- Font Family: Geist Sans
- Display: `text-3xl font-bold`
- Heading: `text-xl font-semibold`
- Body: `text-base font-normal`

### Components
- **AppShell**: Main layout container
- **Card**: Content containers with elevation
- **Button**: Interactive elements with variants
- **Alert**: Notification and status messages
- **Progress**: Progress indicators and bars

## API Integrations

### Base Network
- Transaction history monitoring
- Smart contract interaction tracking
- Gas price optimization

### Farcaster Hub
- Social activity monitoring
- Cast interaction tracking
- Frame integration

### OpenSea
- NFT ownership verification
- Collection data fetching

## Business Model

### Freemium Model
- **Free Tier**: Basic signals, eligibility tracking, limited dashboard
- **Pro Tier**: $5/month for advanced features, real-time alerts, gas optimization

### Monetization Features
- Subscription management
- Feature gating
- Premium analytics

## Deployment

### Base Mini App Requirements
- Responsive design for mobile wallets
- Touch-friendly interactions
- Optimized for embedded environments

### Environment Variables
```env
# Add your environment variables here
NEXT_PUBLIC_BASE_RPC_URL=https://mainnet.base.org
NEXT_PUBLIC_FARCASTER_HUB_URL=https://hub.farcaster.xyz
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team

---

Built with ❤️ for the Base ecosystem

