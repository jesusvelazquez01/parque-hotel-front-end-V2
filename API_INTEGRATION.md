# Integración Frontend-Backend

## 🔧 Configuración de la API

### Variables de Entorno

1. Copia el archivo `.env.example` como `.env`:
```bash
cp .env.example .env
```

2. Configura la URL del backend en `.env`:
```env
VITE_API_URL=http://localhost:8080/api
```

### Estructura de la API

```
src/api/
└── api.js          # Configuración de Axios y endpoints
```

## 📡 Endpoints Configurados

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/validate` - Validar token

### Pasajeros
- `GET /api/pasajeros` - Listar todos
- `GET /api/pasajeros/:id` - Obtener por ID
- `POST /api/pasajeros` - Crear nuevo
- `PUT /api/pasajeros/:id` - Actualizar
- `DELETE /api/pasajeros/:id` - Eliminar
- `GET /api/pasajeros/search?q=query` - Buscar

### Habitaciones
- `GET /api/habitaciones` - Listar todas
- `GET /api/habitaciones/:id` - Obtener por ID
- `POST /api/habitaciones` - Crear nueva
- `PUT /api/habitaciones/:id` - Actualizar
- `DELETE /api/habitaciones/:id` - Eliminar
- `GET /api/habitaciones/disponibles?checkIn=&checkOut=` - Disponibles por fecha

### Reservas
- `GET /api/reservas` - Listar todas
- `GET /api/reservas/:id` - Obtener por ID
- `POST /api/reservas` - Crear nueva
- `PUT /api/reservas/:id` - Actualizar
- `DELETE /api/reservas/:id` - Eliminar
- `PATCH /api/reservas/:id/estado` - Actualizar estado
- `GET /api/reservas/pasajero/:pasajeroId` - Por pasajero
- `GET /api/reservas/habitacion/:habitacionId` - Por habitación

### Dashboard
- `GET /api/dashboard/stats` - Estadísticas generales
- `GET /api/dashboard/reservas-recientes?limit=5` - Reservas recientes
- `GET /api/dashboard/habitaciones-disponibles` - Habitaciones disponibles

## 🎯 Uso de los Hooks

### Hook de Pasajeros

```jsx
import { usePasajeros } from '@/hooks/useApi';

function PasajerosList() {
  const { pasajeros, loading, error, fetchPasajeros, deletePasajero } = usePasajeros();

  useEffect(() => {
    fetchPasajeros();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deletePasajero(id);
      alert('Pasajero eliminado');
    } catch (err) {
      alert('Error al eliminar');
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {pasajeros.map(p => (
        <div key={p.id}>{p.nombre}</div>
      ))}
    </div>
  );
}
```

### Hook de Habitaciones

```jsx
import { useHabitaciones } from '@/hooks/useApi';

function HabitacionesList() {
  const { habitaciones, loading, error, fetchHabitaciones } = useHabitaciones();

  useEffect(() => {
    fetchHabitaciones();
  }, []);

  return (
    // Tu componente
  );
}
```

### Hook de Reservas

```jsx
import { useReservas } from '@/hooks/useApi';

function ReservasList() {
  const { reservas, loading, error, fetchReservas, updateEstadoReserva } = useReservas();

  useEffect(() => {
    fetchReservas();
  }, []);

  const cambiarEstado = async (id, estado) => {
    await updateEstadoReserva(id, estado);
  };

  return (
    // Tu componente
  );
}
```

## 🔐 Autenticación

### Token JWT

El sistema maneja automáticamente el token JWT:

1. **Login**: Se envía `email` y `password` al backend
2. **Respuesta**: El backend devuelve `{ email, name, role, token }`
3. **Almacenamiento**: Se guarda en `localStorage`
4. **Interceptor**: Todas las peticiones incluyen `Authorization: Bearer {token}`
5. **Error 401**: Redirige automáticamente a `/login`

### Modo Fallback

Si el backend no está disponible:
- El login funciona en modo mock
- Se genera un token temporal
- Permite desarrollo sin backend activo

## 📦 Formato de Datos Esperado del Backend

### Pasajero
```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "123456789",
  "documento": "12345678"
}
```

### Habitación
```json
{
  "id": 1,
  "name": "Habitación Superior",
  "description": "Descripción...",
  "size": 30,
  "maxPerson": 2,
  "price": 115,
  "facilities": [...],
  "image": "url",
  "imageLg": "url"
}
```

### Reserva
```json
{
  "id": 1,
  "pasajeroId": 1,
  "pasajeroNombre": "Juan Pérez",
  "habitacionId": 1,
  "habitacionNombre": "Habitación Superior",
  "checkIn": "2025-11-15",
  "checkOut": "2025-11-18",
  "adultos": 2,
  "ninos": 0,
  "total": 345,
  "estado": "confirmada"
}
```

### Dashboard Stats
```json
{
  "totalPasajeros": 156,
  "totalHabitaciones": 8,
  "reservasActivas": 24,
  "ingresosMes": 12450
}
```

## ⚙️ Interceptores de Axios

### Request Interceptor
- Agrega automáticamente el token JWT a cada petición
- Header: `Authorization: Bearer {token}`

### Response Interceptor
- **401**: Redirecciona a `/login`
- **403**: Muestra error de acceso denegado
- **404**: Recurso no encontrado
- **500**: Error del servidor
- **Network Error**: Permite modo offline/mock

## 🚀 Comandos

### Desarrollo
```bash
npm run dev
```

### Variables de Entorno
```bash
# Desarrollo
VITE_API_URL=http://localhost:8080/api

# Producción
VITE_API_URL=https://api.parquehotel.com/api
```

## 📝 Notas Importantes

1. **CORS**: Asegúrate de configurar CORS en Spring Boot para permitir peticiones desde `http://localhost:5173`

2. **Formato de Fechas**: Usar ISO 8601 (YYYY-MM-DD)

3. **Validaciones**: El frontend valida antes de enviar, pero el backend debe validar también

4. **Manejo de Errores**: Todos los hooks capturan y manejan errores automáticamente

5. **Loading States**: Cada hook tiene un estado `loading` para mostrar spinners/skeletons
