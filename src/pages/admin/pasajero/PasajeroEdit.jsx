import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usePasajeros } from '@/hooks/useApi';
import { pasajerosAPI } from '@/api/api';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from 'lucide-react';

const PasajeroEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updatePasajero, loading } = usePasajeros();
  
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    documento: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchPasajero = async () => {
      try {
        const response = await pasajerosAPI.getById(id);
        setFormData(response.data);
      } catch (error) {
        console.error('Error al cargar pasajero:', error);
        navigate('/admin/pasajeros');
      }
    };
    fetchPasajero();
  }, [id, navigate]);

  const validate = () => {
    const newErrors = {};
    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!formData.email.trim()) newErrors.email = 'El email es requerido';
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.documento.trim()) newErrors.documento = 'El documento es requerido';
    
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validate()) {
      await updatePasajero(id, formData);
      navigate('/admin/pasajeros');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate('/admin/pasajeros')}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-3xl font-bold text-verde-oscuro">Editar Pasajero</h1>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Información del Pasajero</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre Completo *</Label>
              <Input
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Juan Pérez"
              />
              {errors.nombre && <p className="text-sm text-destructive">{errors.nombre}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="juan@example.com"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">Teléfono *</Label>
              <Input
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="123456789"
              />
              {errors.telefono && <p className="text-sm text-destructive">{errors.telefono}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="documento">Documento de Identidad *</Label>
              <Input
                id="documento"
                name="documento"
                value={formData.documento}
                onChange={handleChange}
                placeholder="12345678"
              />
              {errors.documento && <p className="text-sm text-destructive">{errors.documento}</p>}
            </div>

            <div className="flex gap-2 pt-4">
              <Button type="submit" className="bg-verde-medio hover:bg-verde-oscuro" disabled={loading}>
                {loading ? 'Actualizando...' : 'Actualizar Pasajero'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/pasajeros')}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PasajeroEdit;
