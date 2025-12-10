# MetaMask Connection & Testing Guide

## 📋 Overview

This guide explains how to connect MetaMask to the AI Health Chains application and how to test both **connected** and **disconnected** states as required by the assessment.

---

## 🔧 Prerequisites

1. **Install MetaMask Extension**
   - Download from: https://metamask.io/download/
   - Available for Chrome, Firefox, Brave, Edge browsers
   - Follow the setup wizard to create or import a wallet

2. **Ensure Backend & Frontend are Running**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start
   # Should show: "Backend server running on http://localhost:5000"

   # Terminal 2 - Frontend
   cd frontend
   npm start
   # Should open: http://localhost:3000
   ```

---

## 🔌 How to Connect MetaMask

### Step 1: Open the Application
1. Navigate to `http://localhost:3000` in your browser
2. You should see the "AI Health Chains" header with a **"Connect MetaMask"** button

### Step 2: Click "Connect MetaMask" Button
1. Click the **"Connect MetaMask"** button in the top-right corner of the header
2. MetaMask extension will open a popup asking for permission

### Step 3: Approve Connection
1. In the MetaMask popup, click **"Next"**
2. Review the permissions (the app wants to view your account address)
3. Click **"Connect"** to approve

### Step 4: Verify Connection
- The button should change from "Connect MetaMask" to show:
  - Your wallet address (truncated): `0x742d...0bEb`
  - A **"Disconnect"** button

### Step 5: Select Account (if multiple)
- If you have multiple accounts in MetaMask, you may need to select which one to use
- The app will use the first connected account

---

## ✅ Testing with MetaMask CONNECTED

### What to Test:

#### 1. **ConsentManagement Component**
   - ✅ Navigate to the **"Consents"** tab
   - ✅ You should **NOT** see the warning message: "Please connect your MetaMask wallet to manage consents"
   - ✅ The **"Create New Consent"** button should be **enabled** (not grayed out)
   - ✅ Click **"Create New Consent"** button
   - ✅ Fill in the form:
     - Patient ID: `patient-001`
     - Purpose: Select from dropdown (e.g., "Research Study Participation")
   - ✅ Click **"Sign & Create Consent"**
   - ✅ MetaMask popup should appear asking you to **sign a message**
   - ✅ The message will be: `"I consent to: Research Study Participation for patient: patient-001"`
   - ✅ Click **"Sign"** in MetaMask
   - ✅ Consent should be created successfully
   - ✅ New consent should appear in the list with "pending" status

#### 2. **TransactionHistory Component**
   - ✅ Navigate to the **"Transactions"** tab
   - ✅ You should see a checkbox: **"Filter by my wallet: 0x742d...0bEb"**
   - ✅ Check the checkbox to filter transactions by your wallet address
   - ✅ Transactions should filter to show only your wallet's transactions
   - ✅ Uncheck to see all transactions

#### 3. **Wallet Address Display**
   - ✅ Your wallet address should be visible in:
     - Header (top-right): Truncated address
     - Consent cards: Wallet address shown
     - Transaction cards: From/To addresses shown

---

## ❌ Testing with MetaMask DISCONNECTED

### How to Disconnect:

#### Method 1: Using the App's Disconnect Button
1. Click the **"Disconnect"** button in the header (top-right)
2. Wallet should disconnect immediately

#### Method 2: Using MetaMask Extension
1. Open MetaMask extension
2. Click the three dots (⋮) next to your account
3. Click **"Disconnect"** or **"Remove Connection"** for the site

### What to Test:

#### 1. **ConsentManagement Component**
   - ✅ Navigate to the **"Consents"** tab
   - ✅ You **SHOULD** see the yellow warning message:
     > "Please connect your MetaMask wallet to manage consents"
   - ✅ The **"Create New Consent"** button should be **disabled** (grayed out)
   - ✅ If you try to click it, nothing should happen
   - ✅ You can still **view** existing consents
   - ✅ You can still **filter** consents (All/Active/Pending)
   - ✅ You **CANNOT** create new consents
   - ✅ You **CANNOT** update consent status (approve/revoke buttons should not appear or be disabled)

#### 2. **TransactionHistory Component**
   - ✅ Navigate to the **"Transactions"** tab
   - ✅ The wallet filter checkbox should **NOT** be visible (or be disabled)
   - ✅ You should see **all** transactions (not filtered)
   - ✅ Transaction list should still display properly

#### 3. **Other Components**
   - ✅ **Patients** tab: Should work normally (no wallet required)
   - ✅ **PatientDetail**: Should work normally (no wallet required)
   - ✅ **Statistics**: Should work normally (no wallet required)

---

## 🧪 Complete Testing Checklist

### MetaMask Connected State ✅

- [ ] Wallet address displays in header
- [ ] ConsentManagement: No warning message
- [ ] ConsentManagement: "Create New Consent" button enabled
- [ ] ConsentManagement: Can create new consent with signature
- [ ] ConsentManagement: MetaMask popup appears for signing
- [ ] ConsentManagement: Signature message format is correct
- [ ] ConsentManagement: Can update consent status
- [ ] TransactionHistory: Wallet filter checkbox visible
- [ ] TransactionHistory: Can filter by wallet address
- [ ] All wallet addresses display correctly

### MetaMask Disconnected State ✅

- [ ] Header shows "Connect MetaMask" button
- [ ] ConsentManagement: Warning message displayed
- [ ] ConsentManagement: "Create New Consent" button disabled
- [ ] ConsentManagement: Cannot create consents
- [ ] ConsentManagement: Cannot update consent status
- [ ] TransactionHistory: Wallet filter not available
- [ ] TransactionHistory: Shows all transactions
- [ ] Patients tab: Works normally
- [ ] PatientDetail: Works normally
- [ ] Statistics: Works normally

---

## 🔍 Troubleshooting

### Issue: "Please install MetaMask" Alert
**Solution:**
- Make sure MetaMask extension is installed
- Refresh the page
- Check that MetaMask is enabled in your browser

### Issue: Connection Fails
**Solution:**
- Check MetaMask is unlocked
- Try disconnecting and reconnecting
- Check browser console for errors
- Make sure you're on `http://localhost:3000` (not `https://`)

### Issue: Signature Popup Doesn't Appear
**Solution:**
- Check MetaMask is unlocked
- Check browser popup blocker settings
- Try clicking "Sign & Create Consent" again
- Check browser console for errors

### Issue: "Wallet not connected" Error
**Solution:**
- Make sure you clicked "Connect MetaMask" first
- Check that MetaMask is still connected (check header)
- Try disconnecting and reconnecting

### Issue: Wrong Network
**Solution:**
- This app works with any network (local development)
- MetaMask may show a network warning, but it should still work
- For production, you'd typically use a testnet or mainnet

---

## 📝 Expected Behavior Summary

| Feature | MetaMask Connected | MetaMask Disconnected |
|---------|-------------------|----------------------|
| **Header** | Shows wallet address + Disconnect | Shows "Connect MetaMask" button |
| **ConsentManagement** | Can create/update consents | Warning shown, buttons disabled |
| **TransactionHistory** | Can filter by wallet | Shows all transactions |
| **Patients** | Works normally | Works normally |
| **Statistics** | Works normally | Works normally |

---

## 🎯 Assessment Requirements

As stated in `README.md` line 264:
> **"Test with MetaMask connected and disconnected"**

This means you need to verify:
1. ✅ Application works correctly **WITH** MetaMask connected
2. ✅ Application works correctly **WITHOUT** MetaMask connected
3. ✅ Proper error messages/warnings when wallet is not connected
4. ✅ Features that require wallet are disabled when disconnected
5. ✅ Features that don't require wallet work in both states

---

## 💡 Quick Test Commands

### Test Connection Status
Open browser console (F12) and run:
```javascript
// Check if MetaMask is available
typeof window.ethereum !== 'undefined'

// Check if connected
window.ethereum.request({ method: 'eth_accounts' })
  .then(accounts => console.log('Connected accounts:', accounts))
```

### Test Signature (when connected)
In ConsentManagement, try creating a consent - you should see:
1. MetaMask popup appears
2. Message to sign: `"I consent to: {purpose} for patient: {patientId}"`
3. After signing, consent is created

---

## ✅ Verification Steps

1. **Start with MetaMask Disconnected**
   - Verify warning messages appear
   - Verify buttons are disabled
   - Verify read-only features work

2. **Connect MetaMask**
   - Click "Connect MetaMask"
   - Approve in MetaMask popup
   - Verify address appears in header

3. **Test Connected Features**
   - Create a consent (requires signature)
   - Filter transactions by wallet
   - Verify all features work

4. **Disconnect MetaMask**
   - Click "Disconnect" button
   - Verify warning messages return
   - Verify buttons are disabled again

5. **Reconnect and Test Again**
   - Ensure reconnection works
   - Verify state management is correct

---

## 🎉 Success Criteria

Your implementation is correct if:
- ✅ App works with MetaMask connected
- ✅ App works with MetaMask disconnected
- ✅ Proper warnings/errors shown when wallet needed but not connected
- ✅ Features requiring wallet are disabled when disconnected
- ✅ No console errors in either state
- ✅ User experience is clear and intuitive

---

## 📚 Additional Resources

- MetaMask Documentation: https://docs.metamask.io/
- ethers.js Documentation: https://docs.ethers.org/v6/
- React Hooks: https://react.dev/reference/react

---

**Note:** This application is for development/testing purposes. In production, you would typically:
- Use a specific network (testnet/mainnet)
- Add network switching functionality
- Implement proper error handling for network issues
- Add transaction confirmation UI

