import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function Card({ item }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
        <p className="text-sm mb-3">{item.description}</p>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm font-medium">${item.price || '—'}</div>
        <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={() => alert('Reservar: ' + item.title)}>
          Reservar
        </button>
      </div>
    </div>
  );
}

export default function AlquilerAutos() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/alquiler-autos`, {
          headers: auth && auth.user && auth.user.token ? { Authorization: `Bearer ${auth.user.token}` } : {}
        });
        if (!res.ok) throw new Error('Fetch failed: ' + res.status);
        const data = await res.json();
        if (mounted) setItems(data);
      } catch (err) {
        console.warn('Fetch AlquilerAutos failed, using mock data', err.message);
        if (mounted) {
          setItems([
            { id: 1, title: 'AlquilerAutos Ejemplo 1', description: 'Descripción breve', price: 100 },
            { id: 2, title: 'AlquilerAutos Ejemplo 2', description: 'Descripción breve', price: 200 },
            { id: 3, title: 'AlquilerAutos Ejemplo 3', description: 'Descripción breve', price: 300 },
          ]);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, [auth]);

  return (
    <main className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Alquiler de Autos</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {loading ? (
            <div className="col-span-3 text-center">Cargando...</div>
          ) : items.length === 0 ? (
            <div className="col-span-3 text-center">No hay resultados</div>
          ) : (
            items.map(item => <Card key={item.id} item={item} />)
          )}
        </div>
      </div>
    </main>
  );
}