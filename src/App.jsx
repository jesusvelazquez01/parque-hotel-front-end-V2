import { BrowserRouter, Route, Routes, } from 'react-router-dom';
import { Footer, Header, PageNotFound } from './components';
import { Home, RoomDetails } from './pages';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Admin Pages
import Login from './pages/Login';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import PasajerosList from './pages/admin/pasajero/PasajerosList';
import PasajeroCreate from './pages/admin/pasajero/PasajeroCreate';
import PasajeroEdit from './pages/admin/pasajero/PasajeroEdit';
import HabitacionesList from './pages/admin/habitacion/HabitacionesList';
import ReservasList from './pages/admin/reserva/ReservasList';


const App = () => {

  return (
    <AuthProvider>
      <main className=''>
        <BrowserRouter>

          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <>
                <Header />
                <Home />
                <Footer />
              </>
            } />
            <Route path="/room/:id" element={
              <>
                <Header />
                <RoomDetails />
                <Footer />
              </>
            } />

            {/* Login Route */}
            <Route path="/login" element={<Login />} />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route path="dashboard" element={<Dashboard />} />
              
              {/* Pasajeros */}
              <Route path="pasajeros" element={<PasajerosList />} />
              <Route path="pasajeros/crear" element={<PasajeroCreate />} />
              <Route path="pasajeros/editar/:id" element={<PasajeroEdit />} />
              
              {/* Habitaciones */}
              <Route path="habitaciones" element={<HabitacionesList />} />
              
              {/* Reservas */}
              <Route path="reservas" element={<ReservasList />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<PageNotFound />} />
          </Routes>

        </BrowserRouter>
      </main>
    </AuthProvider>
  )
}

export default App