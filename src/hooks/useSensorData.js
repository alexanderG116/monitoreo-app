import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';

export const useSensorData = (sensorId) => {
  const [actual, setActual] = useState(null);
  const [historicos, setHistoricos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sensorId) return;

    const actualRef = ref(database, `valorActual/${sensorId}`);
    const historicoRef = ref(database, `valoresHistoricos/${sensorId}`);

    const unsubscribeActual = onValue(actualRef, (snapshot) => {
      setActual(snapshot.val());
    });

    const unsubscribeHistoricos = onValue(historicoRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const listaHistorica = Object.values(data).sort((a, b) => b.timestamp - a.timestamp);
        setHistoricos(listaHistorica);
      } else {
        setHistoricos([]);
      }
      setLoading(false);
    });

    return () => {
      unsubscribeActual();
      unsubscribeHistoricos();
    };
  }, [sensorId]);

  return { actual, historicos, loading };
};