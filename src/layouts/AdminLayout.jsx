import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from "@/components/ui/button";
import { Home, Users, Bed, Calendar, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/admin/pasajeros', icon: Users, label: 'Pasajeros' },
    { path: '/admin/habitaciones', icon: Bed, label: 'Habitaciones' },
    { path: '/admin/reservas', icon: Calendar, label: 'Reservas' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-crema">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-40 h-screen transition-transform ${sidebarOpen ? 'w-64' : 'w-20'} bg-verde-oscuro`}>
        <div className="h-full px-3 py-4 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            {sidebarOpen && (
              <h2 className="text-xl font-bold text-white">Parque Hotel</h2>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-verde-medio"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          {/* Menu Items */}
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center p-2 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-beige text-verde-oscuro'
                      : 'text-white hover:bg-verde-medio'
                  }`}
                >
                  <item.icon className={`${sidebarOpen ? 'mr-3' : 'mx-auto'} h-5 w-5`} />
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>

          {/* User Info & Logout */}
          <div className="absolute bottom-4 left-0 right-0 px-3">
            {sidebarOpen && (
              <div className="mb-3 p-2 bg-verde-medio rounded-lg text-white">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs opacity-75">{user?.email}</p>
              </div>
            )}
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full text-white hover:bg-destructive hover:text-white"
            >
              <LogOut className={`${sidebarOpen ? 'mr-2' : 'mx-auto'} h-5 w-5`} />
              {sidebarOpen && <span>Cerrar Sesión</span>}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} transition-margin`}>
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
