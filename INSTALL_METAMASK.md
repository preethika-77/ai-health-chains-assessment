# How to Install MetaMask

## 📦 Installation Steps

### Step 1: Choose Your Browser
MetaMask is available for:
- ✅ Google Chrome
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Brave Browser

### Step 2: Download MetaMask

**Option A: Official Website (Recommended)**
1. Go to: **https://metamask.io/download/**
2. Click on your browser icon (Chrome, Firefox, Edge, or Brave)
3. You'll be redirected to your browser's extension store

**Option B: Browser Extension Store Direct Links**

**For Chrome/Edge:**
- Visit: https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn
- Click **"Add to Chrome"** or **"Add to Edge"**

**For Firefox:**
- Visit: https://addons.mozilla.org/en-US/firefox/addon/ether-metamask/
- Click **"Add to Firefox"**

**For Brave:**
- Visit: https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn
- Click **"Add to Brave"**

### Step 3: Install the Extension
1. Click **"Add Extension"** or **"Add to [Browser]"** button
2. Wait for installation to complete
3. You'll see a MetaMask icon appear in your browser toolbar

### Step 4: Set Up MetaMask

#### First Time Setup:
1. **Click the MetaMask icon** in your browser toolbar
2. You'll see a welcome screen
3. Choose one of these options:

   **Option A: Create a New Wallet (Recommended for Testing)**
   - Click **"Create a Wallet"**
   - Create a password (8+ characters)
   - **IMPORTANT:** Save your Secret Recovery Phrase
     - Write it down on paper
     - Store it securely
     - Never share it with anyone
   - Confirm your Secret Recovery Phrase
   - ✅ Wallet created!

   **Option B: Import Existing Wallet**
   - Click **"Import Wallet"**
   - Enter your Secret Recovery Phrase
   - Create a password
   - ✅ Wallet imported!

### Step 5: Verify Installation

1. **Check Browser Toolbar**
   - Look for the MetaMask icon (fox head) in your browser toolbar
   - It should be visible and clickable

2. **Test MetaMask**
   - Click the MetaMask icon
   - You should see your wallet dashboard
   - Your account address should be visible (starts with `0x...`)

3. **Test with the Application**
   - Open `http://localhost:3000`
   - Click **"Connect MetaMask"** button
   - MetaMask should open and ask for permission
   - Click **"Connect"** to approve

---

## 🎯 For Testing This Application

### Recommended Setup for Development:

1. **Use a Test Account**
   - Create a new wallet specifically for testing
   - Or use MetaMask's test account feature

2. **No Real Funds Needed**
   - This application works in development mode
   - You don't need real ETH or tokens
   - Signing messages is free (no gas fees)

3. **Network Settings**
   - The app works with any network
   - MetaMask may show a network warning, but it's safe to ignore for development
   - For production, you'd use a testnet (Sepolia, Goerli) or mainnet

---

## 🔍 Troubleshooting

### Issue: MetaMask Icon Not Appearing
**Solution:**
- Check if extension is enabled in browser settings
- Go to: `chrome://extensions/` (Chrome) or `about:addons` (Firefox)
- Make sure MetaMask is enabled
- Pin it to toolbar if needed

### Issue: "MetaMask is not installed" Error
**Solution:**
- Make sure MetaMask is installed and enabled
- Refresh the page (`Ctrl+R` or `Cmd+R`)
- Check browser console for errors (F12)

### Issue: Connection Popup Doesn't Appear
**Solution:**
- Check browser popup blocker settings
- Allow popups for `localhost:3000`
- Try clicking "Connect MetaMask" again

### Issue: "Please install MetaMask" Alert
**Solution:**
- Verify MetaMask is installed
- Make sure it's enabled in browser extensions
- Restart browser if needed

---

## ✅ Verification Checklist

After installation, verify:
- [ ] MetaMask icon appears in browser toolbar
- [ ] Can click icon and see wallet dashboard
- [ ] Wallet address is visible (starts with `0x...`)
- [ ] Can open `http://localhost:3000`
- [ ] "Connect MetaMask" button works
- [ ] MetaMask popup appears when clicking connect
- [ ] Can approve connection
- [ ] Wallet address appears in app header after connection

---

## 📱 Mobile Option (Optional)

MetaMask is also available as a mobile app:
- **iOS:** App Store
- **Android:** Google Play Store

However, for this assessment, the browser extension is recommended.

---

## 🔐 Security Reminders

⚠️ **Important Security Notes:**
- Never share your Secret Recovery Phrase
- Never enter your phrase on any website
- Only download MetaMask from official sources
- Be cautious of phishing sites
- For testing, use a separate wallet from your main one

---

## 🎉 Next Steps

Once MetaMask is installed:

1. **Start the Application**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start

   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

2. **Open the App**
   - Navigate to `http://localhost:3000`

3. **Connect MetaMask**
   - Click "Connect MetaMask" button
   - Approve in MetaMask popup

4. **Test Features**
   - Try creating a consent (requires signature)
   - Filter transactions by wallet
   - Test with MetaMask disconnected

---

## 📚 Additional Resources

- **MetaMask Official Site:** https://metamask.io/
- **MetaMask Documentation:** https://docs.metamask.io/
- **MetaMask Support:** https://support.metamask.io/

---

**Ready to test!** Once MetaMask is installed, you can proceed with testing both connected and disconnected states as required by the assessment.

