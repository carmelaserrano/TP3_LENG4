import imagen1 from '../imagenes/imagen1.png'
import imagen2 from '../imagenes/imagen2.png'
import Dest from '../componentes/Dest'

function Servicios() {
  const Data = [
    { id: 1, titulo: "Habitación Suite", precio: 170000, imagen: imagen1 },
    { id: 2, titulo: "Habitación con vista", precio: 140000, imagen: imagen2 }
  ];

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      padding: "20px",
      backgroundColor: "#f9f9f9",
    }}>
      {Data.map((item) => (
        <Dest 
          key={item.id}
          titulo={item.titulo}
          precio={item.precio}
          imagen={item.imagen}
        />
      ))}
    </div>
  );
}

export default Servicios;