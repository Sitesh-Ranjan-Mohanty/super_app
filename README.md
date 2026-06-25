# Super App

Super App is a multi-feature React dashboard that combines user registration, entertainment category onboarding, live weather, rotating news, notes, a countdown timer, and movie recommendations in one place.

## Live Links

- GitHub Repository: Add your public repository link here
- Deployed App: Add your Vercel or Netlify link here
- Screen Recording: Add your Loom, Google Drive, or YouTube link here

## Features

- Registration form with validation for name, username, email, mobile number, and consent checkbox.
- Category onboarding with a minimum selection requirement of 3 categories.
- Protected routes so users complete registration and category selection before accessing the dashboard or movies page.
- Dashboard with user profile, selected category chips, weather, notes, news, and timer widgets.
- Weather widget using OpenWeatherMap with a safe fallback when the API key or request fails.
- News widget using NewsAPI with auto-rotation every 2 seconds and fallback articles.
- Notes widget with localStorage persistence and a clear action.
- Countdown timer with custom hours, minutes, seconds, start, pause, reset, and expiry state.
- Movie recommendation page based on selected categories.
- Movie detail modal with poster, title, genre, rating, runtime, plot, and cast.
- Broken image fallbacks for category cards, news, and movie posters.
- Responsive layout for desktop, tablet, and mobile screens.

## Tech Stack

- React
- Vite
- React Router
- Zustand
- Axios
- Tailwind CSS import support with custom CSS
- Local Storage

## Folder Structure

```text
super-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   └── user-avatar.svg
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   ├── MovieModal.jsx
│   │   ├── NewsWidget.jsx
│   │   ├── NotesWidget.jsx
│   │   ├── TimerWidget.jsx
│   │   └── WeatherWidget.jsx
│   ├── pages/
│   │   ├── Categories.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Movies.jsx
│   │   └── Register.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── services/
│   │   ├── movieApi.js
│   │   ├── newsApi.js
│   │   └── weatherApi.js
│   ├── store/
│   │   └── useStore.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Registration | Public |
| `/categories` | Category Selection | Requires registration |
| `/dashboard` | Dashboard | Requires registration and at least 3 categories |
| `/movies` | Entertainment Discovery | Requires registration and at least 3 categories |

## Environment Variables

Create a `.env` file in the project root.

```env
VITE_WEATHER_API_KEY=your_openweathermap_key
VITE_NEWS_API_KEY=your_newsapi_key
VITE_OMDB_API_KEY=your_omdb_key
```

The app includes fallback content, so it still runs without API keys. Live API data appears when valid keys are provided.

## Installation

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## API Notes

- Weather data is fetched from OpenWeatherMap.
- News data is fetched from NewsAPI and rotates automatically every 2 seconds.
- Movie search/details use OMDB-style responses. If the API returns no usable data, local fallback recommendations are displayed.

## Persistence

The following data persists in browser localStorage:

- Registered user details
- Selected entertainment categories
- Notes content

## Design Notes

The UI follows the provided Super App reference screens:

- Dark theme with green Super App branding.
- Split registration page with visual hero area.
- Category cards with colorful tiles and selected state.
- Modular dashboard widgets.
- Horizontal-style movie recommendation sections with hover scaling.
- Modal overlay for movie details.

## Submission Checklist

- Public GitHub repository link added above.
- Deployed project link added above.
- Screen recording link added above.
- `.env` keys are not committed publicly.
- `npm run lint` passes.
- `npm run build` passes.
