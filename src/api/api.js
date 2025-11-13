import axios from 'axios';

// Configuración base de Axios
const api = axios.create({
  baseURL:'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 segundos
});

// Interceptor para agregar el token a las peticiones
api.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem('user');
    if (user) {
      const { token } = JSON.parse(user);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar respuestas y errores
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // El servidor respondió con un código de estado fuera del rango 2xx
      switch (error.response.status) {
        case 401:
          // Token expirado o no autorizado
          localStorage.removeItem('user');
          window.location.href = '/login';
          break;
        case 403:
          console.error('Acceso denegado');
          break;
        case 404:
          console.error('Recurso no encontrado');
          break;
        case 500:
          console.error('Error interno del servidor');
          break;
        default:
          console.error('Error en la petición:', error.response.data);
      }
    } else if (error.request) {
      // La petición fue hecha pero no se recibió respuesta
      console.error('No se recibió respuesta del servidor');
    } else {
      // Algo pasó al configurar la petición
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);


// ==================== PASAJEROS ====================

export const pasajerosAPI = {
  getAll: (params) => api.get('/pasajeros', { params }),
  getById: (id) => api.get(`/pasajeros/${id}`),
  create: (data) => api.post('/pasajeros', data),
  update: (id, data) => api.put(`/pasajeros/${id}`, data),
  delete: (id) => api.delete(`/pasajeros/${id}`),
  search: (query) => api.get('/pasajeros/search', { params: { q: query } }),
};

// ==================== HABITACIONES ====================

export const habitacionesAPI = {
  getAll: (params) => api.get('/habitaciones', { params }),
  getById: (id) => api.get(`/habitaciones/${id}`),
  create: (data) => api.post('/habitaciones', data),
  update: (id, data) => api.put(`/habitaciones/${id}`, data),
  delete: (id) => api.delete(`/habitaciones/${id}`),
  getDisponibles: (checkIn, checkOut) => 
    api.get('/habitaciones/disponibles', { params: { checkIn, checkOut } }),
};

// ==================== RESERVAS ====================

export const reservasAPI = {
  getAll: (params) => api.get('/reservas', { params }),
  getById: (id) => api.get(`/reservas/${id}`),
  create: (data) => api.post('/reservas', data),
  update: (id, data) => api.put(`/reservas/${id}`, data),
  delete: (id) => api.delete(`/reservas/${id}`),
  updateEstado: (id, estado) => api.patch(`/reservas/${id}/estado`, { estado }),
  getByPasajero: (pasajeroId) => api.get(`/reservas/pasajero/${pasajeroId}`),
  getByHabitacion: (habitacionId) => api.get(`/reservas/habitacion/${habitacionId}`),
};

// ==================== DASHBOARD ====================

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getRecentReservas: (limit = 5) => api.get('/dashboard/reservas-recientes', { params: { limit } }),
  getHabitacionesDisponibles: () => api.get('/dashboard/habitaciones-disponibles'),
};

export default api;
