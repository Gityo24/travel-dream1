import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [error, setError] = useState(null);
  const auth = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoadingLocal(true);
    setError(null);
    try {
      await auth.login(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message || 'Error en login');
    } finally {
      setLoadingLocal(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Iniciar sesión</h1>
        {error && <div className="mb-3 text-red-600">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} required type="email" className="mt-1 block w-full rounded-md border p-2" />
          </div>
          <div>
            <label className="block text-sm font-medium">Contraseña</label>
            <input value={password} onChange={e=>setPassword(e.target.value)} required type="password" className="mt-1 block w-full rounded-md border p-2" />
          </div>
          <button disabled={loadingLocal} type="submit" className="w-full py-2 rounded-lg bg-blue-600 text-white">
            {loadingLocal ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}