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
    const city = "Toronto"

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
        console.log(precipitation)
    }, []);

    
    return (
    <div className="App">
      <header className="App-header">

          <div className="weatherTitle">
              <h1>Today's {city} Weather</h1>
              <img src="/earth.svg" alt="Earth" />
          </div>

          <div className="weather">
              {[times.slice(0, 12), times.slice(12, 24)].map((row, rowIndex) => (
                  <div className="weather-row" key={rowIndex}>
                      {row.map((time, index) => {
                          const hourIndex = index + rowIndex * 12;
                          const chance = precipitation[hourIndex];
                          const icon = chance < 20 ? "/sunny.svg" : chance < 60 ? "/cloudy.svg" : "/rainy.svg";

                          return (
                              <div className="weather-box" key={time}>
                                  <img className={"weather-icon"} src={icon} alt={chance < 20 ? "Sunny" : chance < 60 ? "Cloudy" : "Rainy"} />
                                  <div>{time.split("T")[1]}</div>
                                  <div>{temperatures[hourIndex]}°C</div>
                                  <div>{precipitation[hourIndex]}% </div>
                              </div>
                          );
                      })}
                  </div>
              ))}
              <div className="legend">
                  <div>Time</div>
                  <div>Temperture</div>
                  <div>precipitation</div>
              </div>
          </div>


      </header>
    </div>
  );
}


export default App;
