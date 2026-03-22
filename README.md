# News Explorer

A React application that allows users to search for news articles and save them to their profiles.

## Project Overview

This is the final project for TripleTen's Software Engineering program. The application consists of:

- **Frontend**: React application with search functionality and article management
- **API Integration**: Uses News API for fetching articles
- **Responsive Design**: Mobile-first approach with BEM methodology

## Features

### Stage 1 (Current)
- [x] Search for news articles by keyword
- [x] Display search results in a responsive grid
- [x] Article cards with proper formatting
- [x] Navigation between Home and Saved Articles pages
- [x] Responsive design for mobile and desktop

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

3. Get a News API key:
   - Go to [newsapi.org](https://newsapi.org/)
   - Register for a free account
   - Get your API key
   - Add it to `src/utils/NewsApi.js`

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── components/
│   ├── App/
│   ├── Header/
│   ├── Main/
│   ├── SearchForm/
│   ├── NewsCard/
│   ├── NewsCardsList/
│   ├── SavedNews/
│   └── Footer/
├── utils/
│   └── NewsApi.js
├── images/
├── index.css
└── main.jsx
```

## Technologies Used

- React 19.2.4
- React Router DOM
- Vite
- CSS3 with BEM methodology
- News API

## Deployment

To build the project for production:

```bash
npm run build
```

The build files will be generated in the `dist` directory.

## Next Steps

- Integrate News API functionality
- Add authentication and user profiles
- Implement article saving to backend
- Add more advanced filtering and search options

## License

This project is part of the TripleTen Web Development Program final project.
