import { useState, useEffect } from "react";

function WeatherApi() {
  const [weatherData, setweatherData] = useState([]);
  const [city, setcity] = useState([]); // تجيب معلومات الطقس للمدينه
  const [selectedCity, setselectedCity] = useState(null); // هنا المستخدم هو اللي يختار المدينه
  const [searchType, setsearchType] = useState(""); // اذا اليوزر هو اللي يكتب نحط "" اما اذا جاي من api فهي null
  const [loading, setloading] = useState(false); // loading حق الصفحه كلها
  const [searchLoading, setsearchLoading] = useState(false); // loading حق السيرش
  const [showDropDown, setshowDropDown] = useState(false);

  useEffect(() => {
    if (searchType.length < 1) {
      setcity([]);
      setshowDropDown(false);
      return;
    }
    setsearchLoading(true);
    const timer = setTimeout(() => {
      fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${searchType}&count=5&language=en&format=json`,
      )
        .then((response) => response.json())
        .then((data) => {
          if (data.results) { // الريزلت هنا اسم الاراي حق البيانات داخل الرابط مو اسم عشوائي
            setcity(data.results);
            setshowDropDown(true);
          } else {
            setcity([]);
            setshowDropDown(false);
          }
          setloading(false);
        })
        .catch((error) => {
          console.error("error",error);
          setcity([]);
          setsearchLoading(false);
        });
    }, 500);
    return () => clearTimeout(timer);
  }, [searchType]);
  const fetchWeather = (city) => {
    setloading(true);
    setshowDropDown(false);

    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`)
      .then((response) => response.json())
      .then(
        (data) =>
          setweatherData({
            temperature: data.current_weather.temperature,
            windspeed: data.current_weather.windspeed,
            weathercode: data.current_weather.weathercode,
            time: data.current_weather.time,
          }),
        setloading(false),
      );
  };

  const handleCitySelect = (city) => {
    setselectedCity(city);
    setsearchType(city.name);
    fetchWeather(city);
  };

    return (
    <div className="weather-container">
      <h2>Weather API</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for a city..."
          value={searchType}
          onChange={(e) => setsearchType(e.target.value)}
        />

        {showDropDown && city.length > 0 && (
          <ul className="suggestions-list">
            {city.map((c) => (
              <li key={c.id} onClick={() => handleCitySelect(c)}>
                {c.name}, {c.country}
              </li>
            ))}
          </ul>
        )}
      </div>

      
      {loading && <p style={{color: '#73877B', fontWeight: 'bold'}}>Loading weather details...</p>}
      {!loading && selectedCity && weatherData.temperature && (
        <div className="weather-card">
          <h3> {selectedCity.name}</h3>
          
          <div className="weather-info">
            <p>
              <span>Temperature</span>
              <span>{weatherData.temperature}°C</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );


}

export default WeatherApi;
