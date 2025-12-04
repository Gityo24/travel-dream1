import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext'; // Importar useAuth
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Login from './pages/Login';
import Vuelos from './pages/Vuelos';
import Hoteles from './pages/Hoteles';
import Paquetes from './pages/Paquetes';
import Actividades from './pages/Actividades';
import AlquilerAutos from './pages/AlquilerAutos';
import Contacto from './pages/Contacto';
import AdminDashboard from './pages/AdminDashboard';

function Home() {
  const auth = useAuth(); // Ahora está definido

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-blue-50 to-cyan-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">🌴 Travel Dream</h1>
          <p className="text-xl text-gray-600 mb-6">Descubrí el mundo con nosotros</p>
        </div>

        {auth.user ? (
          <div className="mb-6 p-4 bg-green-100 rounded-lg border border-green-300">
            <p className="text-green-800">¡Hola <strong>{auth.user.name}</strong>! Estás autenticado.</p>
            <div className="flex gap-2 mt-2">
              <button 
                onClick={() => auth.logout()}
                className="px-3 py-1 rounded bg-red-600 text-white text-sm"
              >
                Cerrar sesión
              </button>
              {auth.user.role === 'admin' && (
                <Link to="/admin" className="px-3 py-1 rounded bg-purple-600 text-white text-sm">
                  Panel Admin
                </Link>
              )}
            </div>
          </div>
        ) : (
          <p className="mb-6 text-center text-gray-700">Bienvenido. Navegá por nuestras secciones y encontrá las mejores ofertas.</p>
        )}
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Link to="/vuelos" className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border border-blue-100">
            <div className="text-3xl mb-2">✈️</div>
            <span className="font-semibold text-gray-800">Vuelos</span>
          </Link>
          <Link to="/hoteles" className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border border-blue-100">
            <div className="text-3xl mb-2">🏨</div>
            <span className="font-semibold text-gray-800">Hoteles</span>
          </Link>
          <Link to="/paquetes" className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border border-blue-100">
            <div className="text-3xl mb-2">🎒</div>
            <span className="font-semibold text-gray-800">Paquetes</span>
          </Link>
          <Link to="/actividades" className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border border-blue-100">
            <div className="text-3xl mb-2">🎯</div>
            <span className="font-semibold text-gray-800">Actividades</span>
          </Link>
          <Link to="/alquiler-autos" className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border border-blue-100">
            <div className="text-3xl mb-2">🚗</div>
            <span className="font-semibold text-gray-800">Autos</span>
          </Link>
          <Link to="/contacto" className="bg-white rounded-xl shadow-lg p-4 text-center hover:shadow-xl transition-shadow duration-300 border border-blue-100">
            <div className="text-3xl mb-2">📞</div>
            <span className="font-semibold text-gray-800">Contacto</span>
          </Link>
        </div>

        {!auth.user && (
          <div className="text-center">
            <Link to="/login" className="inline-block px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors duration-300">
              Iniciar Sesión
            </Link>
            <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200 max-w-md mx-auto">
              <p className="font-semibold text-yellow-800">Credenciales para testing:</p>
              <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                <li><strong>Admin:</strong> admin@travel.com / admin123</li>
                <li><strong>Usuario:</strong> user@travel.com / user123</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/vuelos" element={<Vuelos />} />
          <Route path="/hoteles" element={<Hoteles />} />
          <Route path="/paquetes" element={<Paquetes />} />
          <Route path="/actividades" element={<Actividades />} />
          <Route path="/alquiler-autos" element={<AlquilerAutos />} />
          <Route path="/contacto" element={<Contacto />} />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <div className="p-6">Área privada: solo para usuarios autenticados</div>
            </ProtectedRoute>
          } />
          
          <Route path="/admin" element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } />
          
          <Route path="*" element={<div className="p-6">404 - Not found</div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}