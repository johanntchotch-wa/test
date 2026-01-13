# BRVM Market Chrome Extension

A Chrome extension that displays BRVM (Bourse Régionale des Valeurs Mobilières) market data using the AfriMarket API.

## Features

- 📊 Real-time BRVM market data display
- 🔄 Auto-caching to reduce API calls
- ⚙️ Easy API key configuration
- 🎨 Clean, minimal UI
- 📱 Responsive layout

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Chrome Manifest V3** - Extension framework
- **AfriMarket API** - Market data source

## Installation

### Development

1. Install dependencies:
```bash
npm install
```

2. Build the extension:
```bash
npm run build
```

3. Load the extension in Chrome:
   - Open Chrome and navigate to `chrome://extensions`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the `dist` folder from this project

### Configuration

1. Click the extension icon in Chrome toolbar
2. If no API key is configured, click "Configure API Key"
3. Enter your AfriMarket API key
4. Click "Save Settings"

## Development

Run the build in development mode with watch:
```bash
npm run dev
```

Type check:
```bash
npm run type-check
```

## AfriMarket API

This extension uses the AfriMarket API to fetch BRVM market data. 

- Documentation: https://afrimarket.readthedocs.io/en/latest/
- Get API key: https://afrimarket.com

## Project Structure

```
brvm-market/
├── manifest.json           # Chrome extension manifest
├── public/
│   ├── popup.html         # Popup page
│   ├── options.html       # Options page
│   └── icons/             # Extension icons
├── src/
│   ├── components/        # React components
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services
│   ├── popup.tsx         # Popup entry point
│   ├── options.tsx       # Options entry point
│   ├── background.ts     # Service worker
│   └── index.css         # Styles
└── vite.config.ts        # Vite configuration
```

## License

MIT
