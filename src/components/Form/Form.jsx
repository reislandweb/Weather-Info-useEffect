// import { useEffect, useState } from 'react';
// import axios from 'axios'
// import './Form.css';
// import WeatherList from '../WeatherList/WeatherList.jsx';

// const Form = () => {
//   const [city, setCity] = useState("Madrid");
//   const [weather , setWeather ] = useState([]);

//   useEffect(() => {
//     async function weatherData() {
//       const API_KEY = import.meta.env.VITE_API_KEY;
//       const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`
//       try {
//         const res = await axios.get(url);
//         const data = res.data;
//         setWeather(data.list)
//       } catch(e) {
//         console.log(e)
//         setWeather([])
//       }
//     }
//     weatherData()
//   }, [city])

//   const handleSubmit = e => {
//     e.preventDefault();
//     console.log(e.target.city.value);
//     setCity(e.target.city.value)
//   }


//   return (
//     <div className="weather-wrapper">
//       <div className="weather-container">
//         <h2 className="weather-title">Clima Actual</h2>
//         <form className="weather-form" onSubmit={handleSubmit}>
//           <label className="weather-label">
//             <h1>Ciudad</h1>
//             <input
//               className="weather-input"
//               type="text"
//               name="city"
//               placeholder="Ej. Madrid, Barcelona..."
//             />
//           </label>
//           <button  className="weather-button" type="submit">Buscar</button>
//         </form>

//       </div>
//       <WeatherList forecast={weather}/>
//     </div>
//   );
// };

// export default Form;



import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import './Form.css';
import WeatherList from '../WeatherList/WeatherList.jsx';

const Form = () => {
  const [city, setCity] = useState("Madrid");
  const [weather, setWeather] = useState([]);
  const [selectedDayKey, setSelectedDayKey] = useState(null);

  useEffect(() => {
    async function weatherData() {
      const API_KEY = import.meta.env.VITE_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`;
      try {
        const res = await axios.get(url);
        const list = res.data.list || [];
        setWeather(list);

        // Buscamos el primer día de lunes a viernes disponible para seleccionarlo por defecto
        const firstWeekdayItem = list.find((item) => {
          const dayNum = new Date(item.dt * 1000).getDay();
          return dayNum >= 1 && dayNum <= 5;
        });

        if (firstWeekdayItem) {
          setSelectedDayKey(firstWeekdayItem.dt_txt.split(' ')[0]);
        } else if (list[0]) {
          setSelectedDayKey(list[0].dt_txt.split(' ')[0]);
        }
      } catch (e) {
        console.log(e);
        setWeather([]);
      }
    }
    weatherData();
  }, [city]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.city.value.trim();
    if (!value) return;
    setCity(value);
  };

  // Agrupamos los tramos de 3h por día (solo lunes a viernes: getDay() 1..5)
  const weekdayGroups = useMemo(() => {
    const groupsMap = new Map();

    weather.forEach((item) => {
      const dateObj = new Date(item.dt * 1000);
      const dayOfWeek = dateObj.getDay(); // 0 = dom, 1 = lun ... 5 = vie, 6 = sáb

      if (dayOfWeek < 1 || dayOfWeek > 5) return;

      const dayKey = item.dt_txt.split(' ')[0];
      if (!groupsMap.has(dayKey)) {
        groupsMap.set(dayKey, {
          dayKey,
          dateObj,
          weekdayLabel: dateObj.toLocaleDateString('es-ES', { weekday: 'long' }),
          dayNumber: dateObj.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: 'short',
          }),
          items: [],
        });
      }
      groupsMap.get(dayKey).items.push(item);
    });

    return Array.from(groupsMap.values()).map((group) => {
      const temps = group.items.map((i) => i.main.temp);
      const minTemp = Math.round(Math.min(...group.items.map((i) => i.main.temp_min)));
      const maxTemp = Math.round(Math.max(...group.items.map((i) => i.main.temp_max)));
      const avgTemp = Math.round(
        temps.reduce((acc, val) => acc + val, 0) / temps.length
      );
      // Tomamos el tramo del mediodía si existe, o el primero del día como icono representativo
      const midDayItem =
        group.items.find((i) => i.dt_txt.includes('12:00:00')) || group.items[0];

      return {
        ...group,
        minTemp,
        maxTemp,
        avgTemp,
        description: midDayItem?.weather?.[0]?.description ?? '',
        icon: midDayItem?.weather?.[0]?.icon ?? '',
      };
    });
  }, [weather]);

  const activeDayGroup =
    weekdayGroups.find((g) => g.dayKey === selectedDayKey) || weekdayGroups[0] || null;

  const current = weather[0];
  const currentTemp = current ? Math.round(current.main.temp) : null;
  const feelsLike = current ? Math.round(current.main.feels_like) : null;
  const humidity = current?.main?.humidity ?? null;
  const windKmh =
    current?.wind?.speed !== undefined ? Math.round(current.wind.speed * 3.6) : null;
  const visibilityKm =
    current?.visibility !== undefined ? (current.visibility / 1000).toFixed(1) : null;
  const description = current?.weather?.[0]?.description ?? '';
  const iconCode = current?.weather?.[0]?.icon;
  const iconUrl = iconCode
    ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
    : null;

  return (
    <div className="weather-app">
      <div className="weather-bg-orb weather-bg-orb--one" aria-hidden="true" />
      <div className="weather-bg-orb weather-bg-orb--two" aria-hidden="true" />

      <div className="weather-wrapper">
        <div className="weather-container">
          <div className="weather-header-row">
            <div>
              <span className="weather-kicker">Lunes · Viernes</span>
              <h1 className="weather-title">Clima Actual</h1>
            </div>

            {currentTemp !== null && (
              <div className="weather-live-badge">
                {iconUrl && (
                  <img
                    src={iconUrl}
                    alt={description}
                    className="weather-live-badge__icon"
                  />
                )}
                <div>
                  <span className="weather-live-badge__temp">{currentTemp}°</span>
                  <span className="weather-live-badge__city">{city}</span>
                </div>
              </div>
            )}
          </div>

          <form className="weather-form" onSubmit={handleSubmit}>
            <label className="weather-label">
              Ciudad
              <input
                className="weather-input"
                type="text"
                name="city"
                placeholder="Ej. Madrid, Barcelona..."
              />
            </label>
            <button className="weather-button" type="submit">
              Buscar
            </button>
          </form>

          {current && (
            <div className="weather-metrics-grid">
              <article className="metric-card">
                <span className="metric-card__label">Estado</span>
                <strong className="metric-card__value metric-card__value--cap">
                  {description}
                </strong>
              </article>
              <article className="metric-card">
                <span className="metric-card__label">Sensación</span>
                <strong className="metric-card__value">{feelsLike}°C</strong>
              </article>
              <article className="metric-card">
                <span className="metric-card__label">Humedad</span>
                <strong className="metric-card__value">{humidity}%</strong>
              </article>
              <article className="metric-card">
                <span className="metric-card__label">Viento / Vis.</span>
                <strong className="metric-card__value">
                  {windKmh} km/h · {visibilityKm} km
                </strong>
              </article>
            </div>
          )}
        </div>

        {/* Selector de días de lunes a viernes */}
        {weekdayGroups.length > 0 && (
          <section className="days-selector-section" aria-label="Días de lunes a viernes">
            <h2 className="section-heading">Selecciona un día (Lun – Vie)</h2>
            <div className="days-grid">
              {weekdayGroups.map((day) => {
                const isSelected = activeDayGroup?.dayKey === day.dayKey;
                const dayIconUrl = day.icon
                  ? `https://openweathermap.org/img/wn/${day.icon}@2x.png`
                  : null;

                return (
                  <button
                    key={day.dayKey}
                    type="button"
                    onClick={() => setSelectedDayKey(day.dayKey)}
                    className={`day-pill ${isSelected ? 'day-pill--active' : ''}`}
                  >
                    <div className="day-pill__top">
                      <span className="day-pill__weekday">{day.weekdayLabel}</span>
                      <span className="day-pill__date">{day.dayNumber}</span>
                    </div>

                    <div className="day-pill__center">
                      {dayIconUrl && (
                        <img
                          src={dayIconUrl}
                          alt={day.description}
                          className="day-pill__icon"
                        />
                      )}
                      <span className="day-pill__avg">{day.avgTemp}°</span>
                    </div>

                    <div className="day-pill__temps">
                      <span className="day-pill__max">Máx {day.maxTemp}°</span>
                      <span className="day-pill__min">Mín {day.minTemp}°</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Detalle por horas del día seleccionado */}
        <div className="weather-list-wrapper">
          {activeDayGroup && (
            <div className="selected-day-banner">
              <h2 className="section-heading">
                Detalle por horas ·{' '}
                <span className="selected-day-banner__name">
                  {activeDayGroup.weekdayLabel} ({activeDayGroup.dayNumber})
                </span>
              </h2>
              <span className="selected-day-banner__count">
                {activeDayGroup.items.length} tramos
              </span>
            </div>
          )}
          <WeatherList forecast={activeDayGroup ? activeDayGroup.items : []} />
        </div>
      </div>
    </div>
  );
};

export default Form;