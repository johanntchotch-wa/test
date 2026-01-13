# Installation Guide - BRVM Market Chrome Extension

## Prerequisites

- Node.js 18+ and npm
- Chrome browser
- AfriMarket API key (get it from https://afrimarket.com)

## Development Setup

1. **Clone the repository and install dependencies:**

```bash
npm install
```

2. **Build the extension:**

```bash
npm run build
```

This will create a `dist` folder with the compiled extension.

## Loading the Extension in Chrome

1. **Open Chrome Extensions Page:**
   - Navigate to `chrome://extensions/` in your Chrome browser
   - Or click the three dots menu → More tools → Extensions

2. **Enable Developer Mode:**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension:**
   - Click "Load unpacked" button
   - Navigate to and select the `dist` folder from this project
   - The BRVM Market extension icon should now appear in your toolbar

## Configuration

1. **Click the extension icon** in the Chrome toolbar
   
2. **On first run**, you'll see an error message about missing API key

3. **Click "Configure API Key"** or right-click the extension icon and select "Options"

4. **Enter your AfriMarket API key** and click "Save Settings"

5. **Click the extension icon again** to view BRVM market data

## Troubleshooting

### Extension doesn't load
- Make sure you selected the `dist` folder, not the project root
- Check Chrome DevTools Console for errors (right-click extension → Inspect popup)

### API errors
- Verify your API key is correct
- Check that you have an active internet connection
- Ensure the AfriMarket API is accessible

### No data showing
- Make sure you've configured a valid API key
- Check that the BRVM market is currently open
- Try clicking the refresh button (↻) in the popup

## Development Mode

For development with hot reload:

```bash
npm run dev
```

Then load the `dist` folder in Chrome. You'll need to click the refresh button on the extension card in `chrome://extensions/` after each build.

## Type Checking

Run TypeScript type checking:

```bash
npm run type-check
```

## Building for Production

```bash
npm run build
```

The production-ready extension will be in the `dist` folder and can be:
- Loaded directly in Chrome (as described above)
- Packaged and distributed via Chrome Web Store
- Shared as a ZIP file

## AfriMarket API Documentation

For more information about the AfriMarket API:
- Documentation: https://afrimarket.readthedocs.io/en/latest/
- API Base URL: https://api.afrimarket.com

## Supported Features

✅ Real-time BRVM market data display  
✅ Automatic data caching (5-minute cache)  
✅ Manual refresh capability  
✅ Configurable API key storage  
✅ Error handling and user-friendly messages  
✅ Clean, responsive UI  

## Browser Support

- Chrome 88+ (Manifest V3 support required)
- Edge 88+ (Chromium-based)
- Other Chromium-based browsers with Manifest V3 support
