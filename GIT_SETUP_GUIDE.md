# Git Repository Setup Guide

## Prerequisites

### 1. Install Git (if not already installed)

**For Windows:**
1. Download Git from: https://git-scm.com/download/win
2. Run the installer
3. Use default settings (recommended)
4. Restart your terminal/PowerShell after installation

**Verify Installation:**
```bash
git --version
```

### 2. Configure Git (First Time Only)

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

## Step-by-Step: Create Repository and Push to GitHub

### Step 1: Navigate to Project Directory

```bash
cd C:\Users\marut\Downloads\take-home-assessment-main\take-home-assessment-main
```

### Step 2: Initialize Git Repository

```bash
git init
```

### Step 3: Create .gitignore File

Create a `.gitignore` file in the root directory with this content:

```
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Build outputs
build/
dist/
*.log

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Testing
coverage/
.nyc_output/

# Misc
*.pem
.cache/
```

### Step 4: Add All Files

```bash
git add .
```

### Step 5: Create Initial Commit

```bash
git commit -m "Initial commit: Complete frontend implementation for AI Health Chains assessment

- Implemented PatientList component with search and pagination
- Implemented PatientDetail component with patient info and medical records
- Implemented ConsentManagement component with MetaMask signature integration
- Implemented TransactionHistory component (optional)
- Implemented StatsDashboard component (optional)
- Added comprehensive error handling and loading states
- Added MetaMask Web3 integration
- Added responsive design and user-friendly UI
- All components follow React best practices"
```

### Step 6: Create GitHub Repository

**Option A: Using GitHub Website**
1. Go to https://github.com/new
2. Repository name: `ai-health-chains-assessment` (or your preferred name)
3. Description: "Web3 Healthcare Data Management Platform - Frontend Implementation"
4. Choose: **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have files)
6. Click **"Create repository"**

**Option B: Using GitHub CLI (if installed)**
```bash
gh repo create ai-health-chains-assessment --public --source=. --remote=origin --push
```

### Step 7: Add Remote Repository

After creating the GitHub repository, copy the repository URL and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/ai-health-chains-assessment.git
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 8: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

If prompted for credentials:
- Username: Your GitHub username
- Password: Use a **Personal Access Token** (not your GitHub password)
  - Create token: https://github.com/settings/tokens
  - Select scopes: `repo` (full control of private repositories)

---

## Alternative: Using GitHub Desktop

If you prefer a GUI:

1. **Download GitHub Desktop:** https://desktop.github.com/
2. **Install and sign in** with your GitHub account
3. **File → Add Local Repository**
4. Select the project folder
5. **Publish repository** button
6. Choose name and visibility
7. Click **"Publish Repository"**

---

## Complete Command Sequence

Here's the complete sequence of commands (run in order):

```bash
# Navigate to project
cd C:\Users\marut\Downloads\take-home-assessment-main\take-home-assessment-main

# Initialize git
git init

# Add all files
git add .

# Create commit
git commit -m "Initial commit: Complete frontend implementation for AI Health Chains assessment"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ai-health-chains-assessment.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Troubleshooting

### Issue: "git is not recognized"
**Solution:** Install Git from https://git-scm.com/download/win and restart terminal

### Issue: "Authentication failed"
**Solution:** 
- Use Personal Access Token instead of password
- Create token: https://github.com/settings/tokens
- Select `repo` scope

### Issue: "Repository not found"
**Solution:**
- Verify repository URL is correct
- Make sure repository exists on GitHub
- Check you have access to the repository

### Issue: "Permission denied"
**Solution:**
- Check your GitHub username is correct
- Use Personal Access Token for password
- Verify repository permissions

---

## Repository Structure to Push

Your repository should include:

```
take-home-assessment-main/
├── backend/              # (DO NOT MODIFY - as per requirements)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PatientList.js          ✅ Implemented
│   │   │   ├── PatientDetail.js         ✅ Implemented
│   │   │   ├── ConsentManagement.js     ✅ Implemented
│   │   │   ├── TransactionHistory.js    ✅ Implemented
│   │   │   └── StatsDashboard.js        ✅ Implemented
│   │   ├── hooks/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
├── ASSESSMENT_INSTRUCTIONS.md
├── README.md
├── IMPLEMENTATION_SUMMARY.md
├── METAMASK_TESTING_GUIDE.md
├── METAMASK_QUICK_REFERENCE.md
├── INSTALL_METAMASK.md
├── TESTING_RESULTS.md
├── REQUIREMENTS_VERIFICATION.md
├── DETAILED_IMPLEMENTATION_REPORT.md
└── GIT_SETUP_GUIDE.md (this file)
```

---

## After Pushing

Once pushed, your repository will be available at:
```
https://github.com/YOUR_USERNAME/ai-health-chains-assessment
```

You can then:
1. Share the repository URL with the hiring team
2. Add a README.md with setup instructions
3. Add screenshots of the application
4. Add any additional documentation

---

## Quick Reference

**Essential Commands:**
```bash
git init                    # Initialize repository
git add .                   # Stage all files
git commit -m "message"     # Commit changes
git remote add origin URL   # Add remote repository
git push -u origin main    # Push to GitHub
```

**Check Status:**
```bash
git status                  # Check repository status
git log                     # View commit history
git remote -v               # View remote repositories
```

---

## Next Steps

After pushing to GitHub:

1. ✅ Verify all files are uploaded
2. ✅ Test that repository is accessible
3. ✅ Share repository URL with assessment team
4. ✅ Update README.md if needed
5. ✅ Add any additional documentation

---

**Good luck with your submission!** 🚀

