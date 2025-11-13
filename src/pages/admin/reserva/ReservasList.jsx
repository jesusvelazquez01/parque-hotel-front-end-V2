import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useReservas } from '@/hooks/useApi';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Search } from 'lucide-react';

const ReservasList = () => {
  const { reservas, loading, error, fetchReservas, deleteReserva } = useReservas();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchReservas();
  }, [fetchReservas]);

  const filteredReservas = reservas.filter(r =>
    r.pasajeroNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.habitacionNombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reserva?')) {
      await deleteReserva(id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg">Cargando reservas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg text-destructive">Error: {error}</p>
      </div>
    );
  }

  const getEstadoBadge = (estado) => {
    const variants = {
      confirmada: 'default',
      pendiente: 'secondary',
      cancelada: 'destructive'
    };
    return <Badge variant={variants[estado]}>{estado.toUpperCase()}</Badge>;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-verde-oscuro">Reservas</h1>
        <Link to="/admin/reservas/crear">
          <Button className="bg-verde-medio hover:bg-verde-oscuro">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Reserva
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Reservas</CardTitle>
          <div className="relative mt-4">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por pasajero o habitación..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Pasajero</TableHead>
                <TableHead>Habitación</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead>Check-out</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReservas.map((reserva) => (
                <TableRow key={reserva.id}>
                  <TableCell>{reserva.id}</TableCell>
                  <TableCell className="font-medium">{reserva.pasajeroNombre}</TableCell>
                  <TableCell>{reserva.habitacionNombre}</TableCell>
                  <TableCell>{reserva.checkIn}</TableCell>
                  <TableCell>{reserva.checkOut}</TableCell>
                  <TableCell>${reserva.total}</TableCell>
                  <TableCell>{getEstadoBadge(reserva.estado)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/reservas/editar/${reserva.id}`}>
                        <Button variant="outline" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(reserva.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReservasList;
