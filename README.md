# Movie Browser 🎬

A modern, responsive movie browsing application built with React and Vite. Discover movies, search by title, filter by genre/year/rating, view detailed information, watch trailers, and manage your favorites.

## Features

### Core Features ✅
- **Movie Discovery**: Browse popular movies with posters, titles, release years, ratings, and genres
- **Search Functionality**: Search for movies by title
- **Advanced Filtering**: Filter movies by genre, release year, or rating
- **Movie Details**: View comprehensive movie information including:
  - Full description
  - Cast information with photos
  - Movie metadata (runtime, release date, rating)
  - Embedded YouTube trailers
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Bonus Features ⭐
- **Favorites/Watchlist**: Save your favorite movies using local storage
- **Pagination**: Navigate through multiple pages of results
- **Loading States**: Skeleton screens for better UX during data loading
- **Dark/Light Theme**: Toggle between dark and light themes with persistent preference
- **Error Handling**: Graceful error handling with retry functionality

## Technologies Used

- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and dev server
- **TMDB API** - Movie data source
- **CSS3** - Styling with CSS variables for theming
- **LocalStorage API** - Favorites persistence

## Setup Instructions

### Prerequisites
- Node.js (v20.19+ or v22.12+ recommended)
- npm or yarn
- TMDB API key (free registration at [themoviedb.org](https://www.themoviedb.org/))

### Installation

1. **Clone or download the repository**
   ```bash
   cd movie-browser
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your TMDB API key**
   
   Create a `.env` file in the root directory:
   ```bash
   VITE_TMDB_API_KEY=your_api_key_here
   ```
   
   To get your API key:
   - Visit [TMDB](https://www.themoviedb.org/)
   - Sign up for a free account
   - Go to Settings → API
   - Request an API key
   - Copy your API key to the `.env` file

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to `http://localhost:5173` (or the URL shown in terminal)

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
movie-browser/
├── src/
│   ├── api/
│   │   └── tmdb.js          # TMDB API integration
│   ├── components/
│   │   ├── Header.jsx        # App header with theme toggle
│   │   ├── MovieCard.jsx     # Individual movie card component
│   │   ├── MovieGrid.jsx     # Grid layout for movies
│   │   ├── MovieDetail.jsx   # Detailed movie view
│   │   ├── SearchBar.jsx     # Search input component
│   │   ├── FilterBar.jsx     # Filter controls
│   │   └── Pagination.jsx    # Page navigation
│   ├── pages/
│   │   ├── Home.jsx          # Main movie listing page
│   │   └── Favorites.jsx     # Favorites page
│   ├── utils/
│   │   ├── localStorage.js   # Favorites management
│   │   └── theme.js          # Theme management
│   ├── App.jsx               # Main app component with routing
│   ├── main.jsx              # App entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## Usage

1. **Browse Movies**: The home page displays popular movies by default
2. **Search**: Use the search bar to find movies by title
3. **Filter**: Use the filter dropdowns to narrow down results by genre, year, or rating
4. **View Details**: Click on any movie card to see detailed information
5. **Add Favorites**: Click the heart icon on any movie card to add it to favorites
6. **View Favorites**: Navigate to the "Favorites" page from the header
7. **Toggle Theme**: Use the theme toggle button in the header to switch between dark and light modes

## API Configuration

The app uses The Movie Database (TMDB) API. Make sure you have:
- A valid API key
- The key set in your `.env` file as `VITE_TMDB_API_KEY`

API endpoints used:
- `/movie/popular` - Popular movies
- `/search/movie` - Movie search
- `/movie/{id}` - Movie details
- `/discover/movie` - Filtered movie discovery
- `/genre/movie/list` - Genre list

## Deployment

### Vercel
1. Push your code to GitHub
2. Import the repository in Vercel
3. Add your `VITE_TMDB_API_KEY` in environment variables
4. Deploy

### Netlify
1. Push your code to GitHub
2. Create a new site in Netlify
3. Connect your repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Add `VITE_TMDB_API_KEY` in site settings → Environment variables

### Render (Recommended)
1. **Push your code to GitHub** (already done ✅)
   - Repository: https://github.com/singhAbhina/grantify.git

2. **Create a new Static Site on Render**:
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Static Site"
   - Connect your GitHub repository: `singhAbhina/grantify`
   - Configure the following:
     - **Name**: `movie-browser` (or any name you prefer)
     - **Branch**: `main`
     - **Build Command**: `npm install && npm run build`
     - **Publish Directory**: `dist`
   
3. **Add Environment Variable**:
   - In the Render dashboard, go to your static site settings
   - Navigate to "Environment" section
   - Add a new environment variable:
     - **Key**: `VITE_TMDB_API_KEY`
     - **Value**: Your TMDB API key
   - Click "Save Changes"

4. **Deploy**:
   - Click "Create Static Site"
   - Render will automatically build and deploy your site
   - Your site will be available at: `https://movie-browser.onrender.com` (or your custom domain)

5. **Automatic Deployments**:
   - Render automatically deploys on every push to the `main` branch
   - You can also manually trigger deployments from the dashboard

**Note**: The `render.yaml` file is included in the repository for easy configuration, but you can also configure manually through the Render dashboard.

### GitHub Pages
1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run `npm run deploy`
4. Note: You'll need to configure the base path in `vite.config.js` for GitHub Pages

## Challenges & Solutions

### Challenge 1: API Rate Limiting
- **Solution**: Implemented proper error handling and loading states to handle API failures gracefully

### Challenge 2: Responsive Design
- **Solution**: Used CSS Grid with `auto-fill` and `minmax()` for flexible layouts that adapt to different screen sizes

### Challenge 3: State Management
- **Solution**: Used React hooks (useState, useEffect) for local state management and localStorage for persistence

### Challenge 4: Theme Persistence
- **Solution**: Stored theme preference in localStorage and initialized on app load

## Future Enhancements

- [ ] User authentication and cloud-based favorites sync
- [ ] Movie recommendations based on favorites
- [ ] Watchlist separate from favorites
- [ ] Movie reviews and ratings
- [ ] Advanced sorting options
- [ ] Export favorites list
- [ ] Share movie functionality

## License

This project is created for a technical assessment. Feel free to use it as a reference or starting point for your own projects.

## Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the API
- React and Vite teams for excellent developer tools

---

**Note**: Make sure to add your TMDB API key to the `.env` file before running the application. Without it, the app will not be able to fetch movie data.
