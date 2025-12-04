import React, { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function Card({ item, onReservar }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <div className="h-48 bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
        <span className="text-6xl text-white">🏨</span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
        <p className="text-gray-600 mb-4">{item.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-orange-600">${item.price}</div>
            <div className="text-sm text-gray-500">por noche</div>
          </div>
          <button 
            onClick={() => onReservar(item)}
            className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-300 font-semibold"
          >
            Reservar
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Hoteles() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = useAuth();

  const hotelesData = [
    { 
      id: 1, 
      title: 'Hotel Plaza Premium', 
      description: '5 estrellas en el centro de la ciudad. Piscina y spa incluidos.', 
      price: 200,
      tipo: 'Hotel'
    },
    { 
      id: 2, 
      title: 'Beach Resort', 
      description: 'Frente al mar con acceso privado a la playa. Todo incluido.', 
      price: 350,
      tipo: 'Hotel'
    },
    { 
      id: 3, 
      title: 'Mountain Lodge', 
      description: 'Cabañas de lujo con vista a las montañas. Desayuno incluido.', 
      price: 180,
      tipo: 'Hotel'
    },
    { 
      id: 4, 
      title: 'City Business Hotel', 
      description: 'Perfecto para viajes de negocios. Centro de conferencias.', 
      price: 120,
      tipo: 'Hotel'
    },
    { 
      id: 5, 
      title: 'Boutique Hotel', 
      description: 'Diseño único y servicio personalizado. Ambiente íntimo.', 
      price: 220,
      tipo: 'Hotel'
    },
    { 
      id: 6, 
      title: 'Eco Resort', 
      description: 'Turismo sostenible en la naturaleza. Experiencia única.', 
      price: 190,
      tipo: 'Hotel'
    }
  ];

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/hoteles`, {
          headers: auth && auth.user && auth.user.token ? { Authorization: `Bearer ${auth.user.token}` } : {}
        });
        if (!res.ok) throw new Error('Fetch failed: ' + res.status);
        const data = await res.json();
        if (mounted) setItems(data);
      } catch (err) {
        console.warn('Fetch Hoteles failed, using mock data', err.message);
        if (mounted) {
          setItems(hotelesData);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, [auth]);

  const handleReservar = (item) => {
    if (!auth.user) {
      alert('Por favor, inicia sesión para realizar una reserva.');
      return;
    }

    const reserva = auth.agregarReserva({
      tipo: item.tipo,
      item: item.title,
      precio: item.price
    });

    alert(`✅ Reserva confirmada!\n\n${item.title}\nPrecio: $${item.price} por noche\nID de reserva: #${reserva.id}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">🏨 Hoteles</h1>
          <p className="text-xl text-gray-600">Encontrá el alojamiento perfecto para tu viaje</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-3 text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
              <p className="mt-4 text-gray-600">Buscando los mejores hoteles...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="col-span-3 text-center py-12 text-gray-500">
              No hay hoteles disponibles en este momento.
            </div>
          ) : (
            items.map(item => (
              <Card key={item.id} item={item} onReservar={handleReservar} />
            ))
          )}
        </div>

        {auth.user && auth.getReservasUsuario().filter(r => r.tipo === 'Hotel').length > 0 && (
          <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Tus Reservas de Hoteles</h2>
            <div className="space-y-3">
              {auth.getReservasUsuario()
                .filter(r => r.tipo === 'Hotel')
                .map(reserva => (
                  <div key={reserva.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <span className="font-semibold">{reserva.item}</span>
                      <span className="text-gray-600 ml-4">${reserva.precio}/noche</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      reserva.estado === 'confirmada' ? 'bg-green-100 text-green-800' :
                      reserva.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {reserva.estado}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}