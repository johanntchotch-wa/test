# Testing Guide - BRVM Market Chrome Extension

## Manual Testing Checklist

### 1. Installation Testing

- [ ] Extension loads without errors in `chrome://extensions`
- [ ] Extension icon appears in Chrome toolbar
- [ ] All three icon sizes display correctly (16px, 48px, 128px)

### 2. Options Page Testing

- [ ] Can access options page (right-click icon → Options)
- [ ] Options page loads correctly
- [ ] Can enter and save API key
- [ ] Success message appears after saving
- [ ] API key persists after browser restart
- [ ] External links open in new tabs

### 3. Popup Testing

#### Without API Key
- [ ] Error message displays when no API key is configured
- [ ] "Configure API Key" button opens options page
- [ ] Loading state shows briefly before error

#### With Invalid API Key
- [ ] Appropriate error message displays for API errors
- [ ] "Retry" button appears
- [ ] Retry button attempts to fetch data again

#### With Valid API Key
- [ ] Loading spinner displays during data fetch
- [ ] Market data displays in table format
- [ ] Stock symbols display correctly
- [ ] Prices display with proper formatting (2 decimal places)
- [ ] Change percentages display with + or - prefix
- [ ] Positive changes show in green
- [ ] Negative changes show in red
- [ ] Last update timestamp displays correctly
- [ ] Refresh button (↻) works and updates data
- [ ] Popup maintains proper width (400px minimum)

### 4. Caching Testing

- [ ] First load fetches from API
- [ ] Subsequent loads within 5 minutes use cached data
- [ ] Refresh button forces new API call
- [ ] Cache clears when API key is updated
- [ ] Cache persists across popup open/close cycles

### 5. Error Handling Testing

- [ ] Network errors display user-friendly messages
- [ ] API errors show appropriate error details
- [ ] Timeout errors are handled gracefully
- [ ] Extension doesn't crash on API failures

### 6. UI/UX Testing

- [ ] Popup is responsive and scrollable
- [ ] Text is readable with proper contrast
- [ ] Buttons have hover states
- [ ] Loading states provide feedback
- [ ] No layout shifts during loading
- [ ] CSS styles load correctly
- [ ] No console errors in DevTools

### 7. Service Worker Testing

- [ ] Background service worker loads without errors
- [ ] Console logs "BRVM Market extension installed" on first install
- [ ] Service worker can receive messages from popup
- [ ] No service worker crashes in `chrome://serviceworker-internals`

## DevTools Testing

### Check Console for Errors
1. Right-click extension icon → "Inspect popup"
2. Look for JavaScript errors
3. Check Network tab for API calls
4. Verify storage in Application → Storage → Chrome Storage

### Check Service Worker
1. Go to `chrome://extensions`
2. Click "Service worker" link under BRVM Market extension
3. Check console for errors
4. Verify service worker stays alive

## Browser Compatibility

Test in:
- [ ] Chrome 88+
- [ ] Edge (Chromium-based) 88+
- [ ] Brave (Chromium-based)

## Performance Testing

- [ ] Extension loads quickly (< 1 second)
- [ ] API calls complete within reasonable time
- [ ] No memory leaks after multiple opens/closes
- [ ] Smooth scrolling in data list

## Security Testing

- [ ] API key stored securely in Chrome Storage
- [ ] HTTPS used for all API calls
- [ ] No sensitive data in console logs
- [ ] Content Security Policy violations checked

## Known Limitations

1. **API Dependency**: Extension requires valid AfriMarket API key
2. **Cache Duration**: 5-minute cache may show stale data
3. **Market Hours**: May show no data when market is closed
4. **Network Requirement**: Requires internet connection

## Reporting Issues

When reporting issues, please include:
- Chrome version
- Extension version
- Steps to reproduce
- Screenshots if applicable
- Console errors from DevTools
- Expected vs actual behavior
