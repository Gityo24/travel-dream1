import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { user, getAllReservas, actualizarEstadoReserva, eliminarReserva } = useAuth();
  const [reservas] = useState(getAllReservas());
  const [filtro, setFiltro] = useState('todas');

  const reservasFiltradas = reservas.filter(reserva => {
    if (filtro === 'todas') return true;
    return reserva.estado === filtro;
  });

  const estados = ['pendiente', 'confirmada', 'cancelada'];

  const handleCambiarEstado = (id, nuevoEstado) => {
    actualizarEstadoReserva(id, nuevoEstado);
    window.location.reload();
  };

  const handleEliminar = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reserva?')) {
      eliminarReserva(id);
      window.location.reload();
    }
  };

  const stats = {
    total: reservas.length,
    confirmadas: reservas.filter(r => r.estado === 'confirmada').length,
    pendientes: reservas.filter(r => r.estado === 'pendiente').length,
    canceladas: reservas.filter(r => r.estado === 'cancelada').length
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1>
          <p className="text-gray-600">Bienvenido, {user.name}</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
            <div className="text-gray-600">Total Reservas</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <div className="text-2xl font-bold text-gray-800">{stats.confirmadas}</div>
            <div className="text-gray-600">Confirmadas</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
            <div className="text-2xl font-bold text-gray-800">{stats.pendientes}</div>
            <div className="text-gray-600">Pendientes</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
            <div className="text-2xl font-bold text-gray-800">{stats.canceladas}</div>
            <div className="text-gray-600">Canceladas</div>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-center">
            <span className="font-semibold">Filtrar por estado:</span>
            {['todas', 'pendiente', 'confirmada', 'cancelada'].map(estado => (
              <button
                key={estado}
                onClick={() => setFiltro(estado)}
                className={`px-4 py-2 rounded-full capitalize ${
                  filtro === estado 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {estado}
              </button>
            ))}
          </div>
        </div>

        {/* Tabla de reservas */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reservasFiltradas.map((reserva) => (
                  <tr key={reserva.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{reserva.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reserva.tipo}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reserva.item}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reserva.usuario}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{reserva.fecha}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${reserva.precio}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        reserva.estado === 'confirmada' ? 'bg-green-100 text-green-800' :
                        reserva.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {reserva.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      {estados.map(estado => (
                        <button
                          key={estado}
                          onClick={() => handleCambiarEstado(reserva.id, estado)}
                          disabled={reserva.estado === estado}
                          className={`text-xs px-2 py-1 rounded ${
                            reserva.estado === estado 
                              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                              : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                          }`}
                        >
                          {estado}
                        </button>
                      ))}
                      <button
                        onClick={() => handleEliminar(reserva.id)}
                        className="text-xs px-2 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {reservasFiltradas.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No hay reservas que coincidan con el filtro seleccionado.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}