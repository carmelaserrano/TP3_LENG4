//0a7e114d8e014c02895132741250610
import { useEffect, useState } from "react";
import "../componentes/API.css";
import img3 from '../imagenes/img3.jpeg'

export default function API() {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("Buenos Aires");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/current.json?key=0a7e114d8e014c02895132741250610&q=${city}&lang=es`
        );
        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      }
    };

    fetchData();
  }, [city]);

  return (
    <div className="api-page">
      <h1>Clima actual</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Escribí una ciudad..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

    {data && data.location ? (
    <div className="weather-card">
        <h2>{data.location.name}, {data.location.country}</h2>
          <img
            src={data.current.condition.icon}
            alt={data.current.condition.text}
          />
          <p><strong>Temperatura:</strong> {data.current.temp_c} °C</p>
          <p><strong>Condición:</strong> {data.current.condition.text}</p>
          <p><strong>Humedad:</strong> {data.current.humidity}%</p>
          <p><strong>Viento:</strong> {data.current.wind_kph} km/h</p>
        </div>
      ) : (
        <p>Cargando datos...</p>
      )}
      <div className="img-container">
        <img src={img3} alt="Imagen" className="img-abajo" />
    </div>
    </div>
  );
}
