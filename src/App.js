import './App.css';
import { useEffect, useMemo, useState } from "react";
import { EMPTY, from, Subject } from "rxjs";
import { catchError, switchMap } from "rxjs/operators";

const cities = {
  "Toronto, ON": { latitude: 43.6532, longitude: -79.3832 },
  "Montreal, QC": { latitude: 45.5019, longitude: -73.5674 },
  "Calgary, AB": { latitude: 51.0447, longitude: -114.0719 },
  "Ottawa, ON": { latitude: 45.4215, longitude: -75.6972 },
  "Edmonton, AB": { latitude: 53.5461, longitude: -113.4938 },
  "Winnipeg, MB": { latitude: 49.8951, longitude: -97.1384 },
  "Mississauga, ON": { latitude: 43.589, longitude: -79.6441 },
  "Vancouver, BC": { latitude: 49.2827, longitude: -123.1207 },
  "Brampton, ON": { latitude: 43.7315, longitude: -79.7624 },
  "Hamilton, ON": { latitude: 43.2557, longitude: -79.8711 },
};

const initialCity = "Toronto, ON";

function WeatherBox({ time, temperature, precipitation }) {
  const icon = precipitation < 20 ? "/sunny.svg" : precipitation < 60 ? "/cloudy.svg" : "/rainy.svg";
  const condition = precipitation < 20 ? "Sunny" : precipitation < 60 ? "Cloudy" : "Rainy";

  return (
    <div className="weather-box">
      <img className="weather-icon" src={icon} alt={condition} />
      <div>{time}</div>
      <div>{temperature}°C</div>
      <div>{precipitation}%</div>
    </div>
  );
}

function App() {
  const [city, setCity] = useState(initialCity);
  const [times, setTimes] = useState([]);
  const [temperatures, setTemperatures] = useState([]);
  const [precipitation, setPrecipitation] = useState([]);
  const cityChanges$ = useMemo(() => new Subject(), []);

  useEffect(() => {
    const subscription = cityChanges$
      .pipe(
        switchMap((selectedCity) => {
          const { latitude, longitude } = cities[selectedCity];
          const api = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation_probability&forecast_days=1`;

          return from(
            fetch(api).then((response) => {
              if (!response.ok) throw new Error("Request failed");
              return response.json();
            })
          ).pipe(
            catchError((error) => {
              console.error(error);
              return EMPTY;
            })
          );
        })
      )
      .subscribe((weather) => {
        setTimes(weather.hourly.time);
        setTemperatures(weather.hourly.temperature_2m);
        setPrecipitation(weather.hourly.precipitation_probability);
      });

    cityChanges$.next(initialCity);
    return () => subscription.unsubscribe();
  }, [cityChanges$]);

  return (
    <div className="App">
      <header className="App-header">
        <div className="weatherTitle">
          <h1>Today's {city} Weather</h1>
          <img src="/earth.svg" alt="Earth" />
        </div>

        <nav className="city-list" aria-label="Choose a city">
          {Object.keys(cities).map((name) => (
            <button
              key={name}
              type="button"
              className={city === name ? "city-button selected" : "city-button"}
              aria-pressed={city === name}
              onClick={() => {
                setCity(name);
                cityChanges$.next(name);
              }}
            >
              {name}
            </button>
          ))}
        </nav>

        <div className="weather">
          {[times.slice(0, 12), times.slice(12, 24)].map((row, rowIndex) => (
            <div className="weather-row" key={rowIndex}>
              {row.map((time, index) => {
                const hourIndex = index + rowIndex * 12;
                return (
                  <WeatherBox
                    key={time}
                    time={time.split("T")[1]}
                    temperature={temperatures[hourIndex]}
                    precipitation={precipitation[hourIndex]}
                  />
                );
              })}
            </div>
          ))}
          <div className="legend">
            <div>Time</div>
            <div>Temperature</div>
            <div>Precipitation</div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
