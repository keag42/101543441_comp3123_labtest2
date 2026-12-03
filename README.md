# 101543441_comp3123_labtest2

A React weather forecast app for COMP 3123 Lab Test 2. Choose a Canadian city to view its hourly temperature and precipitation probability.

## Features

- Choose from ten Canadian cities.
- Fetch hourly weather data when a city is selected.
- Show time, temperature in Celsius, and precipitation probability.
- Use RxJS Observables to handle city selections and forecast requests.
- Pass forecast values to a reusable `WeatherBox` component through props.
- Choose a weather icon from the precipitation probability.

## Technology

- React
- RxJS
- Open-Meteo Forecast API
- CSS

## Setup

Requirements: Node.js and npm.

1. Clone the repository:

   ```bash
   git clone https://github.com/keag42/101543441_comp3123_labtest2.git
   ```

2. Open the project folder:

   ```bash
   cd 101543441_comp3123_labtest2
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

The app opens at http://localhost:3000.

## API

This project uses the free [Open-Meteo Forecast API](https://open-meteo.com/). It requests the hourly `temperature_2m` and `precipitation_probability` values for the selected city's coordinates. No API key is required.

The app uses a one-day hourly forecast. The displayed icons are assigned by precipitation chance:

- Below 20%: sunny
- 20% to below 60%: cloudy
- 60% or higher: rainy

These labels are a simple app-side estimate based on precipitation probability; they are not the API's reported weather condition.

## Screenshots
![working app png](/public/workingAppSS.png)

## Notes and assumptions

- Temperatures are displayed in degrees Celsius.
- City coordinates are defined in the app.
- Selecting a city requests a new forecast for that city's coordinates.
- The icon categories are based on precipitation thresholds, as described above.

