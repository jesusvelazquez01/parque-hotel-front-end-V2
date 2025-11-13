import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useHabitaciones } from '@/hooks/useApi';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Search } from 'lucide-react';

const HabitacionesList = () => {
  const { habitaciones, loading, error, fetchHabitaciones, deleteHabitacion } = useHabitaciones();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchHabitaciones();
  }, [fetchHabitaciones]);

  const filteredHabitaciones = habitaciones.filter(h =>
    h.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta habitación?')) {
      await deleteHabitacion(id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-lg">Cargando habitaciones...</p>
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

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-verde-oscuro">Habitaciones</h1>
        <Link to="/admin/habitaciones/crear">
          <Button className="bg-verde-medio hover:bg-verde-oscuro">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Habitación
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Habitaciones</CardTitle>
          <div className="relative mt-4">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar habitación..."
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
                <TableHead>Nombre</TableHead>
                <TableHead>Tamaño</TableHead>
                <TableHead>Cap. Máx</TableHead>
                <TableHead>Precio/Noche</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHabitaciones.map((habitacion) => (
                <TableRow key={habitacion.id}>
                  <TableCell>{habitacion.id}</TableCell>
                  <TableCell className="font-medium">{habitacion.name}</TableCell>
                  <TableCell>{habitacion.size} m²</TableCell>
                  <TableCell>{habitacion.maxPerson} personas</TableCell>
                  <TableCell>
                    <Badge variant="secondary">${habitacion.price}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link to={`/admin/habitaciones/editar/${habitacion.id}`}>
                        <Button variant="outline" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(habitacion.id)}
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

export default HabitacionesList;
