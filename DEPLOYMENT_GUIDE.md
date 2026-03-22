# 🚀 GitHub Pages Deployment Setup

## Critical: Deployment is Required for Assessment

The Stage 1 criteria requires: **"The frontend part of the application is not deployed to a remote server. For Stage 1, GitHub Pages is acceptable."**

## Setup Steps

### 1. Push to GitHub Repository

```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/news-explorer.git
git push -u origin main
git push origin stage-1-frontend-and-api
```

### 2. Set Up GitHub Pages

1. **Go to your repository on GitHub**
2. **Click Settings → Pages**
3. **Source: GitHub Actions**
4. **Add Repository Secret**:
   - Go to Settings → Secrets and Variables → Actions
   - Click "New repository secret"
   - Name: `REACT_APP_NEWS_API_KEY`
   - Value: Your News API key

### 3. Deploy

The GitHub Action will automatically deploy when you:
1. Create pull request from `stage-1-frontend-and-api` → `main`
2. Merge the pull request

Your site will be available at: `https://YOUR_USERNAME.github.io/final/`

## Alternative: Manual Build and Deploy

If GitHub Actions don't work, you can deploy manually:

```bash
# Build for production
npm run build

# Deploy to gh-pages branch (install gh-pages first)
npm install --save-dev gh-pages
npx gh-pages -d dist
```

## Verification

After deployment:
1. Visit your GitHub Pages URL
2. Test search functionality
3. Test saved articles page
4. Test responsive design
5. Check that all navigation works

## Important Notes

- **Update vite.config.js base URL** if your repo name is different
- **Your API key must be added to GitHub Secrets**
- **The deployment URL must be accessible for review**
- **All functionality must work on the deployed version**

Without deployment, your project will be returned without review!
