import './WeatherCard.css';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  const dateObj = new Date(data.dt * 1000);
  const hour = dateObj.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const temp = Math.round(data.main.temp);
  const tempMin = Math.round(data.main.temp_min);
  const tempMax = Math.round(data.main.temp_max);
  const feelsLike = Math.round(data.main.feels_like);
  const humidity = data.main.humidity;
  const windKmh = Math.round((data.wind?.speed ?? 0) * 3.6);
  const description = data.weather?.[0]?.description ?? '';
  const iconCode = data.weather?.[0]?.icon;
  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : null;

  return (
    <article className="weather-card">
      <div className="weather-card__header">
        <span className="weather-card__hour">{hour}</span>
        <span className="weather-card__temp">{temp}°</span>
      </div>

      <div className="weather-card__body">
        {iconUrl && (
          <img
            src={iconUrl}
            alt={description}
            className="weather-card__icon"
          />
        )}
        <p className="weather-card__desc">{description}</p>
      </div>

      <div className="weather-card__range">
        <span>Máx: <strong>{tempMax}°</strong></span>
        <span>Mín: <strong>{tempMin}°</strong></span>
      </div>

      <div className="weather-card__extra">
        <span>Sens. {feelsLike}°</span>
        <span>·</span>
        <span>{humidity}%</span>
        <span>·</span>
        <span>{windKmh} km/h</span>
      </div>
    </article>
  );
};

export default WeatherCard;