import React, { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Usuarios = () => {
  const { user } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState({ name: '', email: '', password: '', role: 'TECNICO' });

  useEffect(() => {
    api.get('/users').then(res => setUsuarios(res.data));
  }, []);

  const crearUsuario = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post('/users', nuevoUsuario);
      
      api.get('/users').then(res => setUsuarios(res.data));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
          👥 Gestión de Usuarios
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulario nuevo usuario */}
        <div className="bg-white p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6">➕ Nuevo Técnico</h2>
          <form onSubmit={crearUsuario} className="space-y-4">
            <input
              type="text"
              placeholder="Nombre completo"
              value={nuevoUsuario.name}
              onChange={e => setNuevoUsuario({...nuevoUsuario, name: e.target.value})}
              className="w-full p-4 border rounded-xl focus:ring-4 focus:ring-red-500"
            />
            <input
              type="email"
              placeholder="email@ejemplo.com"
              value={nuevoUsuario.email}
              onChange={e => setNuevoUsuario({...nuevoUsuario, email: e.target.value})}
              className="w-full p-4 border rounded-xl focus:ring-4 focus:ring-red-500"
            />
            <input
              type="password"
              placeholder="Contraseña"
              value={nuevoUsuario.password}
              onChange={e => setNuevoUsuario({...nuevoUsuario, password: e.target.value})}
              className="w-full p-4 border rounded-xl focus:ring-4 focus:ring-red-500"
            />
            <select
              value={nuevoUsuario.role}
              onChange={e => setNuevoUsuario({...nuevoUsuario, role: e.target.value})}
              className="w-full p-4 border rounded-xl focus:ring-4 focus:ring-red-500"
            >
              <option value="TECNICO">Técnico</option>
              <option value="ALMACEN">Almacén</option>
              <option value="CALIDAD">Calidad</option>
            </select>
            <button type="submit" className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-bold">
              Crear Usuario
            </button>
          </form>
        </div>

        {/* Lista usuarios */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-red-50 to-red-100">
              <tr>
                <th className="px-6 py-4 text-left font-bold">Nombre</th>
                <th className="px-6 py-4 text-left font-bold">Email</th>
                <th className="px-6 py-4 text-left font-bold">Rol</th>
                <th className="px-6 py-4 text-left font-bold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((u: any) => (
                <tr key={u.id} className="hover:bg-red-50">
                  <td className="px-6 py-4 font-medium">{u.name}</td>
                  <td className="px-6 py-4">{u.email}</td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      u.role === 'ADMIN' ? 'bg-yellow-100 text-yellow-800' :
                      u.role === 'ALMACEN' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-red-600 hover:text-red-900 mr-2">🔑 Cambiar Pass</button>
                    <button className="text-red-600 hover:text-red-900">🗑️ Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Usuarios;