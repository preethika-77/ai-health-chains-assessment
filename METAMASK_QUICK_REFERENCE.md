# MetaMask Quick Reference Card

## 🚀 Quick Start

### Connect MetaMask
1. Open `http://localhost:3000`
2. Click **"Connect MetaMask"** button (top-right)
3. Approve connection in MetaMask popup
4. ✅ Connected! Address appears in header

### Disconnect MetaMask
1. Click **"Disconnect"** button (top-right)
2. ✅ Disconnected! "Connect MetaMask" button returns

---

## ✅ Testing Checklist

### With MetaMask CONNECTED:
- [ ] Header shows wallet address (e.g., `0x742d...0bEb`)
- [ ] **Consents tab:** No warning message
- [ ] **Consents tab:** "Create New Consent" button is **ENABLED**
- [ ] **Consents tab:** Can create consent (MetaMask popup appears)
- [ ] **Consents tab:** Can approve/revoke consents
- [ ] **Transactions tab:** Wallet filter checkbox visible
- [ ] **Transactions tab:** Can filter by wallet address

### With MetaMask DISCONNECTED:
- [ ] Header shows "Connect MetaMask" button
- [ ] **Consents tab:** Yellow warning message appears
- [ ] **Consents tab:** "Create New Consent" button is **DISABLED** (grayed out)
- [ ] **Consents tab:** Cannot create consents
- [ ] **Consents tab:** Cannot approve/revoke consents
- [ ] **Transactions tab:** Wallet filter not available
- [ ] **Transactions tab:** Shows all transactions
- [ ] **Patients tab:** Works normally ✅
- [ ] **Statistics tab:** Works normally ✅

---

## 🔍 Key Features by Component

| Component | Requires MetaMask? | Connected Behavior | Disconnected Behavior |
|-----------|-------------------|-------------------|----------------------|
| **Patients** | ❌ No | Works normally | Works normally |
| **PatientDetail** | ❌ No | Works normally | Works normally |
| **Consents** | ✅ Yes (for create/update) | Can create/update consents | Warning shown, buttons disabled |
| **Transactions** | ⚠️ Optional (for filtering) | Can filter by wallet | Shows all transactions |
| **Statistics** | ❌ No | Works normally | Works normally |

---

## 🎯 Assessment Requirement

> **"Test with MetaMask connected and disconnected"** (README.md line 264)

**What this means:**
- ✅ Test all features work when MetaMask is **connected**
- ✅ Test all features work when MetaMask is **disconnected**
- ✅ Verify proper warnings/errors when wallet needed but not connected
- ✅ Verify features requiring wallet are disabled when disconnected

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Please install MetaMask" | Install MetaMask extension |
| Connection fails | Unlock MetaMask, refresh page |
| Signature popup doesn't appear | Check popup blocker, unlock MetaMask |
| Button still disabled after connecting | Refresh page, check console for errors |

---

## 📝 Expected Messages

### When Disconnected:
- **Header:** "Connect MetaMask" button
- **Consents tab:** Yellow warning: *"Please connect your MetaMask wallet to manage consents"*
- **Consents tab:** "Create New Consent" button is grayed out

### When Connected:
- **Header:** Wallet address + "Disconnect" button
- **Consents tab:** No warning message
- **Consents tab:** "Create New Consent" button is active (blue)

---

## 🔗 Message Format for Signing

When creating a consent, MetaMask will ask you to sign:
```
I consent to: {purpose} for patient: {patientId}
```

Example:
```
I consent to: Research Study Participation for patient: patient-001
```

---

## ✅ Success Indicators

Your implementation is correct if:
1. ✅ App works with MetaMask connected
2. ✅ App works with MetaMask disconnected  
3. ✅ Warning messages appear when wallet needed but not connected
4. ✅ Buttons are disabled when wallet needed but not connected
5. ✅ No console errors in either state
6. ✅ User experience is clear and intuitive

---

**For detailed instructions, see:** `METAMASK_TESTING_GUIDE.md`

