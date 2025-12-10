# Render Deployment Guide

## Quick Start - Deploy to Render

Your code is already pushed to GitHub: https://github.com/singhAbhina/grantify.git

### Step-by-Step Instructions

1. **Sign up/Login to Render**
   - Go to [https://dashboard.render.com](https://dashboard.render.com)
   - Sign up with GitHub (recommended) or email

2. **Create New Static Site**
   - Click the **"New +"** button in the top right
   - Select **"Static Site"** from the dropdown

3. **Connect Your Repository**
   - Click **"Connect GitHub"** (or GitLab/Bitbucket if you prefer)
   - Authorize Render to access your repositories
   - Search for and select: **`singhAbhina/grantify`**
   - Click **"Connect"**

4. **Configure Build Settings**
   - **Name**: `movie-browser` (or any name you like)
   - **Branch**: `main`
   - **Root Directory**: Leave empty (or `movie-browser` if deploying from subdirectory)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

5. **Add Environment Variable**
   - Scroll down to **"Environment Variables"** section
   - Click **"Add Environment Variable"**
   - **Key**: `VITE_TMDB_API_KEY`
   - **Value**: Your TMDB API key (get it from [themoviedb.org](https://www.themoviedb.org/settings/api))
   - Click **"Save"**

6. **Deploy**
   - Review all settings
   - Click **"Create Static Site"**
   - Render will start building your site
   - Wait for the build to complete (usually 2-5 minutes)

7. **Access Your Site**
   - Once deployed, your site will be available at:
   - `https://movie-browser.onrender.com` (or your custom name)
   - The URL will be shown in the Render dashboard

### Important Notes

- **Free Tier**: Render offers a free tier for static sites with automatic SSL
- **Custom Domain**: You can add a custom domain in the site settings
- **Auto-Deploy**: Every push to the `main` branch will automatically trigger a new deployment
- **Build Logs**: You can view build logs in the Render dashboard if something goes wrong

### Troubleshooting

**Build Fails:**
- Check that `VITE_TMDB_API_KEY` is set correctly
- Verify Node.js version compatibility (Render uses Node 18+ by default)
- Check build logs in Render dashboard for specific errors

**Site Works but API Calls Fail:**
- Ensure `VITE_TMDB_API_KEY` environment variable is set
- Verify your API key is valid and active
- Check browser console for CORS or API errors

**Routes Not Working:**
- This is a React SPA, so all routes should work automatically
- If you get 404s on refresh, Render should handle this automatically for static sites

### Next Steps After Deployment

1. Test all features:
   - Search functionality
   - Filtering
   - Movie details page
   - Favorites functionality
   - Theme toggle

2. Share your deployed URL:
   - Your site is now live and shareable!
   - Add it to your README, portfolio, or submission form

3. Monitor:
   - Check Render dashboard for deployment status
   - Monitor usage if on free tier

---

**Need Help?**
- Render Documentation: https://render.com/docs
- Render Support: support@render.com
- Check build logs in Render dashboard for detailed error messages

