import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Bed, Calendar, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Pasajeros',
      value: '156',
      icon: Users,
      color: 'text-verde-medio',
      bgColor: 'bg-verde-claro/20'
    },
    {
      title: 'Habitaciones',
      value: '8',
      icon: Bed,
      color: 'text-beige',
      bgColor: 'bg-beige/20'
    },
    {
      title: 'Reservas Activas',
      value: '24',
      icon: Calendar,
      color: 'text-marron',
      bgColor: 'bg-marron/20'
    },
    {
      title: 'Ingresos del Mes',
      value: '$12,450',
      icon: DollarSign,
      color: 'text-verde-oscuro',
      bgColor: 'bg-verde-oscuro/20'
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-verde-oscuro mb-6">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Reservas Recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              No hay reservas recientes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Habitaciones Disponibles</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              6 de 8 habitaciones disponibles
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
