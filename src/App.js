import './App.css';
import {useEffect, useState} from "react";

const api ="https://api.open-meteo.com/v1/forecast?latitude=43.7064&longitude=-79.3986&hourly=temperature_2m,precipitation_probability&forecast_days=1"
async function getWeather(){
    const response = await fetch(api);
    if (!response.ok) throw new Error("Request failed");
    const weather = await response.json();
    console.log(weather)
}

function App() {
    const [times, setTimes] = useState([]);
    const [temperatures, setTemperatures] = useState([]);
    const [precipitation, setPrecipitation] = useState([]);

    useEffect(() => {
        async function getWeather() {
            const response = await fetch(api);
            if (!response.ok) throw new Error("Request failed");

            const weather = await response.json();

            setTimes(weather.hourly.time);
            setTemperatures(weather.hourly.temperature_2m);
            setPrecipitation(weather.hourly.precipitation_probability);
        }

        getWeather().catch(console.error);
    }, []);

    return (
    <div className="App">
      <header className="App-header">
        Weather and shit

          <ul className="weather-list">
              {times.map((time, index) => (
                  <li key={time}>
                      {time.split("T")[1]}: {temperatures[index]}°C
                  </li>
              ))}
          </ul>


      </header>
    </div>
  );
}


export default App;
