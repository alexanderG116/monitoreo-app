import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSensorData } from '../hooks/useSensorData';

export const Dashboard = () => {
  const { sensorId } = useParams();
  const { actual, historicos, loading } = useSensorData(sensorId);

  if (loading) return <p>Cargando datos del sensor...</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <Link to="/ubicaciones">← Volver a Ubicaciones</Link>
      <h2>Dashboard - Sensor: {sensorId}</h2>

      {actual ? (
        <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div style={{ border: '1px solid #007bff', padding: '15px', borderRadius: '5px' }}>
            <h4>Temperatura Actual</h4>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>{actual.temperatura} °C</p>
          </div>
          <div style={{ border: '1px solid #28a745', padding: '15px', borderRadius: '5px' }}>
            <h4>Humedad Actual</h4>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>{actual.humedad} %</p>
          </div>
          <div style={{ border: '1px solid #ffc107', padding: '15px', borderRadius: '5px' }}>
            <h4>Presión Atmosférica</h4>
            <p style={{ fontSize: '20px', fontWeight: 'bold' }}>{actual.presionAtmosferica} hPa</p>
          </div>
          <div style={{ border: '1px solid #6c757d', padding: '15px', borderRadius: '5px' }}>
            <h4>Última Actualización</h4>
            <p>{new Date(actual.timestamp).toLocaleString()}</p>
          </div>
        </div>
      ) : (
        <p>No hay datos actuales para este sensor.</p>
      )}

      <h3>Histórico de Valores</h3>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th>Fecha y Hora</th>
            <th>Temperatura (°C)</th>
            <th>Humedad (%)</th>
            <th>Presión (hPa)</th>
          </tr>
        </thead>
        <tbody>
          {historicos.map((item, index) => (
            <tr key={index}>
              <td>{new Date(item.timestamp).toLocaleString()}</td>
              <td>{item.temperatura}</td>
              <td>{item.humedad}</td>
              <td>{item.presionAtmosferica}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};