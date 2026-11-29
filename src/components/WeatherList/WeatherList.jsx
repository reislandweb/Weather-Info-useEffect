import WeatherCard from '../WeatherCard/WeatherCard.jsx';
import './WeatherList.css';

const WeatherList = ({ forecast }) => {
  if (!Array.isArray(forecast) || forecast.length === 0) return null;

  return (
    <div className="weather-list">
      {forecast.map((item) => (
        <WeatherCard key={item.dt} data={item} />
      ))}
    </div>
  );
};

export default WeatherList;