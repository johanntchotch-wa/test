# Quick Start Guide

Get BRVM Market extension running in 5 minutes!

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Build the Extension
```bash
npm run build
```

## Step 3: Load in Chrome
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the `dist` folder from this project

## Step 4: Configure API Key
1. Click the BRVM Market icon in your toolbar
2. Click "Configure API Key"
3. Enter your AfriMarket API key (get one at https://afrimarket.com)
4. Click "Save Settings"

## Step 5: View Market Data
1. Click the BRVM Market icon
2. View real-time BRVM market data!

## That's it! 🎉

### Next Steps
- Read [INSTALLATION.md](INSTALLATION.md) for detailed setup
- Check [TESTING.md](TESTING.md) for testing guide
- See [README.md](README.md) for full documentation

### Troubleshooting
- **No data showing?** Make sure you've entered a valid API key
- **Extension not loading?** Make sure you selected the `dist` folder
- **Build errors?** Try deleting `node_modules` and running `npm install` again

### Need Help?
- Check the [AfriMarket API docs](https://afrimarket.readthedocs.io/en/latest/)
- Open an issue on GitHub
- Read [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
