# SkyCast — Weather Dashboard

A responsive React weather dashboard built for **Assignment 4: Weather Dashboard using API**. It uses the OpenWeatherMap Current Weather API and demonstrates `fetch`, `async/await`, `useEffect`, loading states, and error handling.

## Features

- Search weather by city name (also supports `City, CountryCode`, e.g. `Kolkata, IN`)
- Current temperature and feels-like temperature
- Humidity, wind speed, and weather description/icon
- Sunrise and sunset in the searched city's local time
- Loading spinner while fetching data
- Friendly error messages for empty searches, unknown cities, invalid API keys, network issues, and API limits
- Responsive layout for mobile and desktop
- Default city: Kolkata

## Requirements

- Node.js 18 or newer
- VS Code (recommended)
- An OpenWeatherMap API key

## 1. Get your free API key

1. Visit [OpenWeatherMap](https://openweathermap.org/api).
2. Create a free account / sign in.
3. Open **My API keys** and copy your key.
4. Newly created keys may take a little time to become active.

## 2. Run in VS Code

1. Extract `weather-dashboard-assignment.zip`.
2. Open the extracted `weather-dashboard-assignment` folder in VS Code.
3. Open the terminal in VS Code (**Terminal → New Terminal**).
4. Install packages:

   ```bash
   npm install
   ```

5. Create a file named `.env` in the project root (same level as `package.json`).
6. Add your API key:

   ```env
   VITE_OPENWEATHER_API_KEY=PASTE_YOUR_API_KEY_HERE
   ```

   Do not add quotes or spaces around `=`. Do not commit `.env` to GitHub.

7. Start the development server:

   ```bash
   npm run dev
   ```

8. Open the local URL printed by Vite (usually `http://localhost:5173`).

## 3. Build for deployment

Run:

```bash
npm run build
```

Vite creates the production website in the `dist` folder. To test the production build locally:

```bash
npm run preview
```

## 4. Upload to GitHub

Create an empty repository on GitHub, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Add weather dashboard assignment"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own repository URL.

**Important:** `.env` is ignored by `.gitignore`. Never upload your API key to GitHub. The `.env.example` file is safe to upload.

## 5. Deploy on Vercel

1. Sign in at [Vercel](https://vercel.com/) using GitHub.
2. Click **Add New → Project** and import your repository.
3. Keep the framework preset as **Vite**.
4. In **Environment Variables**, add:
   - Name: `VITE_OPENWEATHER_API_KEY`
   - Value: your OpenWeatherMap API key
5. Click **Deploy**.
6. If you add or change the environment variable later, redeploy the project.

You can also deploy on Netlify by importing the GitHub repository, using `npm run build` as the build command, `dist` as the publish directory, and adding the same environment variable in Site settings.

## API used

`https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric`

The API returns the weather details, weather icon code, and sunrise/sunset Unix timestamps. The app converts timestamps using the city's timezone offset.

## Project structure

```text
weather-dashboard-assignment/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    └── index.css
```

## Troubleshooting

- **401 / Invalid API key:** check the `.env` spelling and key; wait if the key was just created, then restart `npm run dev`.
- **404 / City not found:** check the city spelling or try `City, CountryCode`.
- **429 / Too many requests:** wait and try again later.
- **Blank page after editing `.env`:** stop and restart the Vite server.
- **Deployment says API key is missing:** add `VITE_OPENWEATHER_API_KEY` in the hosting provider's environment-variable settings and redeploy.

## Assignment concepts demonstrated

- `useState` manages the city input, weather data, loading state, and error message.
- `useEffect` loads the default city's weather when the component mounts.
- `fetch` + `async/await` call the OpenWeatherMap API.
- `try/catch/finally` handles failures and always clears the loading state.
