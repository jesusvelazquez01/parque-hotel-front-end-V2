import { useState, useEffect } from 'react';
import { pasajerosAPI, habitacionesAPI, reservasAPI, dashboardAPI } from '../api/api';

// ==================== PASAJEROS ====================

export const usePasajeros = () => {
  const [pasajeros, setPasajeros] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPasajeros = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await pasajerosAPI.getAll(params);
      setPasajeros(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar pasajeros');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createPasajero = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await pasajerosAPI.create(data);
      setPasajeros([...pasajeros, response.data]);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear pasajero');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePasajero = async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await pasajerosAPI.update(id, data);
      setPasajeros(pasajeros.map(p => p.id === id ? response.data : p));
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar pasajero');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePasajero = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await pasajerosAPI.delete(id);
      setPasajeros(pasajeros.filter(p => p.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar pasajero');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    pasajeros,
    loading,
    error,
    fetchPasajeros,
    createPasajero,
    updatePasajero,
    deletePasajero,
  };
};

// ==================== HABITACIONES ====================

export const useHabitaciones = () => {
  const [habitaciones, setHabitaciones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHabitaciones = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await habitacionesAPI.getAll(params);
      setHabitaciones(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar habitaciones');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createHabitacion = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await habitacionesAPI.create(data);
      setHabitaciones([...habitaciones, response.data]);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear habitación');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateHabitacion = async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await habitacionesAPI.update(id, data);
      setHabitaciones(habitaciones.map(h => h.id === id ? response.data : h));
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar habitación');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteHabitacion = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await habitacionesAPI.delete(id);
      setHabitaciones(habitaciones.filter(h => h.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar habitación');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    habitaciones,
    loading,
    error,
    fetchHabitaciones,
    createHabitacion,
    updateHabitacion,
    deleteHabitacion,
  };
};

// ==================== RESERVAS ====================

export const useReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchReservas = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await reservasAPI.getAll(params);
      setReservas(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar reservas');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createReserva = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await reservasAPI.create(data);
      setReservas([...reservas, response.data]);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear reserva');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateReserva = async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await reservasAPI.update(id, data);
      setReservas(reservas.map(r => r.id === id ? response.data : r));
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar reserva');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteReserva = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await reservasAPI.delete(id);
      setReservas(reservas.filter(r => r.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar reserva');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateEstadoReserva = async (id, estado) => {
    setLoading(true);
    setError(null);
    try {
      const response = await reservasAPI.updateEstado(id, estado);
      setReservas(reservas.map(r => r.id === id ? response.data : r));
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar estado');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    reservas,
    loading,
    error,
    fetchReservas,
    createReserva,
    updateReserva,
    deleteReserva,
    updateEstadoReserva,
  };
};

// ==================== DASHBOARD ====================

export const useDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar estadísticas');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    stats,
    loading,
    error,
    fetchStats,
  };
};
