# Shirdi Tourism Planner

A lightweight, responsive HTML/CSS/JavaScript student project. No Node.js, Python, database, API key, or package installation is required.

## Run on Windows, macOS, or Linux

1. Extract `Shirdi-Tourism-Planner.zip` to a normal folder.
2. Open the extracted `index.html` in Chrome, Edge, Firefox, or Safari.
3. Select **Create account**, make a demo username/password, then log in.
4. Enter your starting city, total budget, and trip duration to generate an itinerary.

You can also run it through a local static server if your browser restricts local file requests. For example, with Python installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Responsive layout and dark theme toggle
- Demo sign-up and login stored in browser local storage
- Budget and duration based itinerary suggestions
- Optional current Shirdi weather via Open-Meteo (internet required)
- Link to Shirdi in Google Maps

## Important limitations

- Authentication is a browser-only demonstration, not secure server-side authentication. Passwords are stored locally in the browser; do not use a real password.
- User accounts do not sync between devices or browsers.
- Weather and Google Maps links require internet access. The planner and itinerary work without the weather service.
- Itinerary content and costs are indicative suggestions, not live travel quotes, reservations, or official temple information. Verify details before travel.

## Project structure

```text
Shirdi-Tourism-Planner/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```
