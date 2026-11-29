# Weather Dashboard (React + Vite)

Aplicación web meteorológica en 2D construida con **React**, **Vite** y **Axios** que consulta el pronóstico extendido cada 3 horas de **OpenWeatherMap** (`/data/2.5/forecast`), agrupa los resultados de **lunes a viernes** para evitar el desplazamiento excesivo y permite inspeccionar el **detalle horario** del día seleccionado.

## Explicación de la aplicación

* **Búsqueda por ciudad:** Permite consultar cualquier ciudad (con `Madrid` como valor inicial) y actualiza los datos mediante `useEffect` y `axios` en métrico (`units=metric`) e idioma español (`lang=es`).
* **Resumen del momento actual:** Muestra temperatura actual, estado del cielo, icono oficial de OpenWeatherMap y tarjetas de métricas clave (sensación térmica, humedad, viento y visibilidad).
* **Vista agrupada de lunes a viernes:** Filtra y agrupa los pronósticos en días laborables (`lunes` a `viernes`), calculando temperaturas máxima, mínima y media de cada jornada.
* **Detalle por horas interactivo:** Al hacer clic en un día, se resalta como activo y se muestran sus tramos horarios con hora, temperatura, icono, descripción, rango térmico, sensación térmica, humedad y viento.
* **Diseño 2D con CSS puro:** Maquetación *mobile-first* con variables CSS en `:root`, efectos *glassmorphism* y cuadrículas adaptables sin depender de librerías externas de estilos ni escenas 3D.

## Estructura principal del proyecto

* `src/components/Form/Form.jsx` y `Form.css`: Gestiona el estado de la ciudad, la petición a OpenWeatherMap, la agrupación por días de lunes a viernes, el día activo, el resumen actual y el formulario de búsqueda.
* `src/components/WeatherList/WeatherList.jsx` y `WeatherList.css`: Renderiza en cuadrícula los tramos horarios correspondientes al día seleccionado.
* `src/components/WeatherCard/WeatherCard.jsx` y `WeatherCard.css`: Muestra la información de cada tramo horario (hora, temperatura, icono, descripción, mín/máx y datos complementarios).

## Requisitos previos

* **Node.js** (versión 18 o superior recomendada) y **npm**.
* Una **API Key** gratuita o activa de [OpenWeatherMap](https://openweathermap.org/).

## Instalación y ejecución en local

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone [https://github.com/reislandweb/Weather-Info-useEffect.git](https://github.com/reislandweb/Weather-Info-useEffect.git)
   cd Weather-Info-useEffect
   npm install
   ```

2. Crea un archivo `.env` en la raíz del proyecto (asegúrate de que `.env` esté incluido en `.gitignore`) y añade tu clave:

   ```env
   VITE_API_KEY=tu_api_key_de_openweathermap
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npm run dev
   ```

4. Para probar la compilación de producción en local:

   ```bash
   npm run build
   npm run preview
   ```

## Instrucciones de uso

1. Abre la aplicación en el navegador (por defecto en `http://localhost:5173` en desarrollo).
2. Revisa el clima actual y las tarjetas de métricas de la ciudad cargada.
3. Selecciona cualquiera de los días disponibles de **lunes a viernes** en el selector.
4. Observa los tramos horarios detallados del día elegido en la cuadrícula inferior.
5. Escribe el nombre de otra ciudad en el campo de búsqueda y pulsa **Buscar** para actualizar los datos.

## Despliegue en Netlify

1. Sube tus cambios a la rama conectada en GitHub (`git add .`, `git commit -m "..."`, `git push`).
2. En el panel de tu proyecto en **Netlify**, entra en **Variables ambientales** (`Environment variables`) y crea la variable:
   * **Key / Nombre:** `VITE_API_KEY`
   * **Value / Valor:** tu clave de OpenWeatherMap
3. Verifica que el comando de compilación sea `npm run build` y el directorio de publicación sea `dist`.
4. Ve a **Despliega** y lanza un nuevo despliegue (o espera al despliegue automático tras el `push`) para que Vite inyecte `VITE_API_KEY` durante el build.