# 🃏 BSV Blockchain Collectible Card Creator

A decentralized application for creating, displaying, and redeeming collectible trading cards on the Bitcoin SV blockchain using the PushDrop token protocol.

## 📋 Overview

Lab L-8 from Metanet University - A complete implementation of a blockchain-based collectible card system with wallet integration and token management.

## ✨ Features

- **Create Cards**: Mint unique collectible cards as PushDrop tokens on the BSV blockchain
- **Display Collection**: View all your cards with decoded attributes in a responsive grid layout
- **Redeem Cards**: Spend card tokens with MetaNet Client wallet signing
- **Real-time Updates**: Cards appear immediately after creation and disappear after redemption
- **Professional UI**: Material-UI components with dark theme and color-coded rarity system

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type-safe development
- **Material-UI (MUI)** - Component library
- **Vite** - Build tool and dev server

### Blockchain
- **BSV SDK** - Bitcoin SV blockchain integration
- **PushDrop Protocol** - Token standard for data embedding
- **MetaNet Client** - Wallet for transaction signing

## 🎨 Card Attributes

Each card contains:
- **Name** - Card title
- **Description** - Card details
- **Rarity** - Common, Rare, Epic, or Legendary (with color coding)
- **Ability** - Special card power/effect
- **History** - Creation timestamp
- **Value** - Satoshi amount locked in the token

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MetaNet Client wallet installed and running
- BSV testnet or mainnet satoshis for creating cards

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ROBKAM75/lab-l8-card-creator.git
cd lab-l8-card-creator
```

2. Install dependencies:
```bash
npm install
cd frontend
npm install
```

3. Start the development server:
```bash
cd frontend
npm start
```

4. Open your browser to `http://localhost:5173`

## 💡 How It Works

### Creating Cards

1. Fill in the card creation form with:
   - Card name
   - Description
   - Rarity (common/rare/epic/legendary)
   - Ability text
   - History/notes
   - Satoshi value (minimum 1)

2. Click "Create Card"
3. MetaNet Client will request permission
4. Card is minted as a PushDrop token and stored in the "cards" basket

### Technical Implementation

**PushDrop Encoding:**
- Card attributes (name, description, rarity, ability) are JSON-encoded
- Converted to UTF-8 byte array
- Embedded in PushDrop locking script with unique keyID
- History and keyID stored in transaction customInstructions

**Loading Cards:**
- Dual API calls: one for locking scripts, one for BEEF data
- PushDrop.decode() extracts embedded card data
- LockingScript.fromHex() converts stored scripts to objects
- Cards rendered in responsive Material-UI Grid

**Redeeming Cards:**
- PushDrop.unlock() generates unlocking script template
- BEEF data provides transaction proof
- Wallet signs spending transaction
- Card token is consumed and removed from basket

## 🏗️ Project Structure
```
lab-l8-card-creator/
├── frontend/
│   ├── src/
│   │   ├── App.tsx              # Main UI component
│   │   ├── CardManager.ts       # PushDrop logic & blockchain operations
│   │   ├── index.tsx            # React bootstrap
│   │   └── Utils/
│   │       └── footer.tsx       # Footer component
│   ├── index.html               # HTML entry point
│   ├── package.json             # Frontend dependencies
│   ├── tsconfig.json            # TypeScript config
│   └── vite.config.ts           # Vite configuration
├── package.json                 # Root package config
└── deployment-info.json         # Deployment metadata
```

## 🔑 Key Components

### CardManager.ts
Core blockchain logic with three main functions:

- `createCard()` - Encodes card data with PushDrop and creates blockchain transaction
- `loadCards()` - Retrieves outputs from wallet basket and decodes PushDrop tokens
- `redeemCard()` - Spends card tokens with proper unlocking scripts

### App.tsx
React component managing:
- Form state for card creation
- Card collection state
- Loading states and error handling
- UI rendering and event handlers

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ BSV blockchain transaction creation
- ✅ PushDrop token protocol implementation
- ✅ Wallet API integration and signing flows
- ✅ UTXO-based token management
- ✅ React state management and async operations
- ✅ TypeScript interfaces and type safety
- ✅ Material-UI component composition

## 📝 Notes

- Cards are stored in the MetaNet Client "cards" basket
- Once redeemed, cards are permanently spent (blockchain tokens are consumed)
- The app requires an active MetaNet Client connection on localhost:3321
- BEEF (Background Evaluation Extended Format) data is cached globally for redemption

## 🐛 Known Limitations

- BEEF data stored in window global variable (could be improved with React Context)
- No card editing feature (blockchain UTXOs are immutable by design)
- Minimal error handling for wallet disconnection scenarios

## 🔮 Future Enhancements

- Card trading between users
- Card history evolution (creating new versions)
- Export cards as images
- Rarity-based filtering and sorting
- Card statistics dashboard

## 👨‍💻 Author

**Rob** - Metanet University Student
- GitHub: [@ROBKAM75](https://github.com/ROBKAM75)

## 📜 License

This project is part of Metanet University Lab L-8 coursework.

## 🙏 Acknowledgments

- Metanet University for the comprehensive blockchain curriculum
- BSV Blockchain for the robust SDK and documentation
- The Bitcoin SV community for the PushDrop protocol specification

---

**Built with ❤️ and patience through extensive debugging** 😅