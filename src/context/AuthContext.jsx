import React, { createContext, useState, useContext, useEffect } from 'react';
import { API_BASE_URL } from '../config';

export const AuthContext = createContext();

// Datos mock de reservas
const initialReservas = [
  { id: 1, tipo: 'Vuelo', item: 'Buenos Aires - París', usuario: 'user@travel.com', fecha: '2024-01-15', precio: 850, estado: 'confirmada' },
  { id: 2, tipo: 'Hotel', item: 'Hotel Plaza', usuario: 'user@travel.com', fecha: '2024-01-20', precio: 200, estado: 'pendiente' },
  { id: 3, tipo: 'Auto', item: 'Toyota Corolla', usuario: 'demo@travel.com', fecha: '2024-01-25', precio: 75, estado: 'confirmada' },
  { id: 4, tipo: 'Actividad', item: 'Tour por la ciudad', usuario: 'test@test.com', fecha: '2024-02-01', precio: 50, estado: 'cancelada' }
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reservas, setReservas] = useState(initialReservas);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const validCredentials = [
      { email: 'admin@travel.com', password: 'admin123', role: 'admin', name: 'Administrador' },
      { email: 'user@travel.com', password: 'user123', role: 'user', name: 'Usuario Regular' },
      { email: 'demo@travel.com', password: 'demo123', role: 'user', name: 'Usuario Demo' },
      { email: 'test@test.com', password: 'test', role: 'user', name: 'Usuario Test' }
    ];

    const userCredential = validCredentials.find(cred => 
      cred.email === email && cred.password === password
    );

    if (userCredential) {
      const token = 'mock-jwt-token-' + Date.now();
      const userData = {
        email: userCredential.email,
        name: userCredential.name,
        role: userCredential.role,
        token: token
      };
      
      localStorage.setItem('token', token);
      localStorage.setItem('userData', JSON.stringify(userData));
      setUser(userData);
    } else {
      throw new Error('Credenciales inválidas. Usa: admin@travel.com / admin123');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    setUser(null);
  };

  const agregarReserva = (reserva) => {
    const nuevaReserva = {
      ...reserva,
      id: Date.now(),
      usuario: user.email,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'confirmada'
    };
    setReservas(prev => [...prev, nuevaReserva]);
    return nuevaReserva;
  };

  const actualizarEstadoReserva = (id, nuevoEstado) => {
    setReservas(prev => 
      prev.map(reserva => 
        reserva.id === id ? { ...reserva, estado: nuevoEstado } : reserva
      )
    );
  };

  const eliminarReserva = (id) => {
    setReservas(prev => prev.filter(reserva => reserva.id !== id));
  };

  const getReservasUsuario = () => {
    return reservas.filter(reserva => reserva.usuario === user.email);
  };

  const getAllReservas = () => {
    return reservas;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      logout,
      agregarReserva,
      actualizarEstadoReserva,
      eliminarReserva,
      getReservasUsuario,
      getAllReservas
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}