# News Explorer

A React application that allows users to search for news articles and save them to their profiles.

<!-- Stage 1.2: Complete implementation with API integration -->

## Project Overview

This is the final project for TripleTen's Software Engineering program. The application consists of:

- **Frontend**: React application with search functionality and article management
- **API Integration**: Uses News API for fetching articles
- **Responsive Design**: Mobile-first approach with BEM methodology

## Features

### Stage 1.2 (Current Implementation)
- [x] News API integration with proper error handling
- [x] Search form validation ("Please enter a keyword")
- [x] Preloader animation during API requests
- [x] "Nothing Found" message for empty results
- [x] "Sorry, something went wrong" error message
- [x] Article rendering with proper date formatting
- [x] "Show more" button for pagination (3 articles at a time)
- [x] Save/unsave article functionality (localStorage)
- [x] Active/inactive save icon states with hover tooltips
- [x] Simulated authentication (login/logout/register)
- [x] SavedNews page with keyword display and article management
- [x] Environment-based API URL (proxy for production)
- [x] Responsive design with BEM methodology
- [x] Accessibility features (ARIA, focus states)

### Future Stages (Optional)
- [ ] Stage 2: Backend with user authentication
- [ ] Stage 3: Frontend authorization integration
- Clean, modern UI based on provided design specifications

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd final
```

2. Install dependencies:
```bash
npm install
```

3. Set up your News API key:
   - Go to [newsapi.org](https://newsapi.org/)
   - Register for a free account
   - Get your API key
   - Create a `.env` file in the root directory (copy from `.env.example`)
   - Add your API key: `VITE_NEWS_API_KEY=your_actual_api_key_here`

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3002](http://localhost:3002) in your browser.

## Live Demo

🚀 **Live Application**: [Add your deployed GitHub Pages URL here]

## API Configuration

This application uses the News API for fetching articles. In development, it connects directly to newsapi.org. For production deployment, it uses a proxy server at nomoreparties.co to bypass CORS restrictions.

### Environment Variables

Create a `.env` file in the root directory with:
```
VITE_NEWS_API_KEY=your_api_key_here
```

## Project Structure

```
src/
├── components/
│   ├── App/                    # Main App component with routing
│   ├── Header/                 # Header with navigation
│   ├── Navigation/             # Navigation menu component
│   ├── Main/                   # Homepage with search and results
│   ├── SearchForm/             # Search input with validation
│   ├── NewsCard/               # Individual article card
│   ├── NewsCardsList/          # Article grid with pagination
│   ├── About/                  # About section component
│   ├── SavedNews/              # Saved articles page
│   ├── Preloader/              # Loading animation component
│   ├── ModalWithForm/          # Base modal component
│   ├── LoginModal/             # Login modal form
│   ├── RegisterModal/          # Register modal form
│   └── Footer/                 # Footer component
├── contexts/
│   ├── AppContext.jsx          # Article management state
│   └── AuthContext.jsx         # Authentication state (simulated)
├── utils/
│   └── NewsApi.js             # News API integration
├── images/
├── fonts/
├── index.css
└── main.jsx
```

## Technologies Used

- React 19.0.4 with Hooks and Context API
- React Router DOM 7.1.1 for routing
- Vite 8.0.1 for build tooling and development server
- CSS3 with BEM methodology for styling
- News API for fetching articles
- GitHub Actions for deployment automation

## Deployment

### GitHub Pages (Recommended for Stage 1)

1. Push your code to GitHub
2. Ensure the GitHub Actions workflow is set up (already included)
3. Push to main branch to trigger deployment
4. Your site will be available at: `https://yourusername.github.io/repository-name`

### Local Build

To build the project for production:

```bash
npm run build
```

The build files will be generated in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Next Steps for Submission

### Before Submitting Stage 1.2:

1. **Get your News API key**: Register at [newsapi.org](https://newsapi.org/) and add it to a `.env` file
2. **Test the application**: Verify all features work correctly
3. **Deploy to GitHub Pages**: Push your code and update the live demo link above
4. **Create Pull Request**: Open a PR from `stage-1-frontend-and-api` branch to `main`
5. **Submit for Review**: Submit the link to your pull request (not the repository)

### What's Implemented:

- ✅ Complete News API integration with error handling
- ✅ All required UI components and pages
- ✅ Search functionality with validation and pagination
- ✅ Article saving/unsaving with localStorage persistence
- ✅ Simulated authentication system
- ✅ Responsive design following BEM methodology
- ✅ GitHub Pages deployment configuration
- ✅ Accessibility improvements

## Project Pitch Video

Check out [this video](ADD_LINK_HERE), where I describe my project and some challenges I faced while building it.

## License

This project is part of the TripleTen Web Development Program final project.
