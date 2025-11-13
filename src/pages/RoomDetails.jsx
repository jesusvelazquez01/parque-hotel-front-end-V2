import { AdultsDropdown, CheckIn, CheckOut, KidsDropdown, ScrollToTop } from '../components';
import { useRoomContext } from '../context/RoomContext';
import { hotelRules } from '../constants/data';
import { useParams } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";


const RoomDetails = () => {

  const { id } = useParams(); // id get form url (/room/:id) as string...
  const { rooms } = useRoomContext();

  const room = rooms.find(room => room.id === +id);

  // for (const key in room) {
  //   console.log(key);
  // }

  const { name, description, facilities, price, imageLg } = room ?? {};

  return (
    <section>

      <ScrollToTop />

      <div className='bg-room h-[560px] relative flex justify-center items-center bg-cover bg-center'>
        <div className='absolute w-full h-full bg-black/70' />
        <h1 className='text-6xl text-white z-20 font-primary text-center'>Detalles de {name}</h1>
      </div>


      <div className='container mx-auto'>
        <div className='flex flex-col lg:flex-row lg:gap-x-8 h-full py-24'>

          {/* ⬅️⬅️⬅️ left side ⬅️⬅️⬅️ */}
          <div className='w-full lg:w-[60%] h-full text-justify'>

            <div className="flex items-center justify-between mb-4">
              <h2 className='h2'>{name}</h2>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                ${price}/noche
              </Badge>
            </div>
            
            <p className='mb-8 text-muted-foreground'>{description}</p>
            <img className='mb-8 rounded-lg shadow-lg' src={imageLg} alt="roomImg" />

            <Card className="mt-12">
              <CardHeader>
                <CardTitle>Comodidades de la Habitación</CardTitle>
                <CardDescription>Todo lo que necesitas para una estadía cómoda</CardDescription>
              </CardHeader>
              <CardContent>
                <p className='mb-8 text-justify'> 
                  Nuestras habitaciones están diseñadas pensando en tu comodidad y relajación. Disfruta de instalaciones modernas en un entorno natural incomparable, donde cada detalle ha sido cuidadosamente seleccionado para brindarte la mejor experiencia.
                </p>
                
                {/* icons grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {
                    facilities.map((item, index) =>
                      <div key={index} className='flex items-center gap-x-3'>
                        <div className='text-3xl text-primary'>{<item.icon />}</div>
                        <div className='text-sm font-medium'>{item.name}</div>
                      </div>
                    )
                  }
                </div>
              </CardContent>
            </Card>

          </div>


          {/* ➡️➡️➡️ right side ➡️➡️➡️ */}
          <div className='w-full lg:w-[40%] h-full'>

            {/* reservation */}
            <Card className="mb-8 sticky top-4">
              <CardHeader>
                <CardTitle>Hacer una Reserva</CardTitle>
                <CardDescription>Selecciona tus fechas e invitados</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className='h-[60px]'><CheckIn /></div>
                <div className='h-[60px]'><CheckOut /></div>
                <div className='h-[60px]'><AdultsDropdown /></div>
                <div className='h-[60px]'><KidsDropdown /></div>
                
                <Separator />
                
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total</span>
                  <span>${price}</span>
                </div>
                
                <Button className="w-full" size="lg">
                  Reservar Ahora
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reglas del Hotel</CardTitle>
                <CardDescription>Por favor revisa nuestras políticas</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className='flex flex-col gap-y-3'>
                  {
                    hotelRules.map(({ rules }, idx) =>
                      <li key={idx} className='flex items-center gap-x-3 text-sm'>
                        <FaCheck className='text-primary flex-shrink-0' />
                        <span>{rules}</span>
                      </li>
                    )
                  }
                </ul>
              </CardContent>
            </Card>

          </div>

        </div>
      </div>

    </section>
  );
};

export default RoomDetails;
