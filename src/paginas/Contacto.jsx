import React, { useState } from 'react';
import emailjs from "emailjs-com";
function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validarCorreo = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEnviado(false);

    // Validaciones
    if (!formData.nombre.trim()) {
      setError('El nombre es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/.test(formData.nombre)) {
      setError('El nombre solo puede contener letras y espacios.');
      return;
    }
    if (!validarCorreo(formData.email)) {
      setError('El correo no es válido.');
      return;
    }
    if (!formData.mensaje.trim()) {
      setError('El mensaje no puede estar vacío.');
      return;
    }

   emailjs.send
   ( "service_fxcf0a8", 
    "template_qwrpovd", 
    formData, "_H3_5ByNoTKEMy4_3" 
) .then( () => { 
    setError("✅ Correo enviado correctamente"); 
    setFormData({
         nombre: "", email: "", mensaje: "" });
         }, (err) => { 
            console.error(err); setError("❌ Error al enviar el correo"); } );


  };

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      {/* Formulario */}
      <div style={{ flex: 1 }}>
        <h1>Contacto</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            style={{ marginBottom: '10px', padding: '8px', fontSize: '16px' }}
          />
          <input
            type="email"
            name="email"
            placeholder="Dirección de correo"
            value={formData.email}
            onChange={handleChange}
            style={{ marginBottom: '10px', padding: '8px', fontSize: '16px' }}
          />
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            value={formData.mensaje}
            onChange={handleChange}
            style={{ marginBottom: '10px', padding: '8px', fontSize: '16px', height: '100px' }}
          />
          {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
          {enviado && <p style={{ color: 'green', marginBottom: '10px' }}>Correo enviado correctamente ✅</p>}
          <button type="submit" style={{ padding: '10px', fontSize: '16px', backgroundColor: '#0077cc', color: '#fff', border: 'none', cursor: 'pointer' }}>
            Enviar
          </button>
        </form>
      </div>

      {/* Mapa */}
      <div style={{ flex: 1 }}>
        <h2>Ubicación</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.856431682432!2d-58.38155958477012!3d-34.6036845804595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a3352cc5e0c9ff%3A0x9b2c8af6f6db28a!2sObelisco!5e0!3m2!1ses-419!2sar!4v1695658145123!5m2!1ses-419!2sar"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa de ubicación"
        ></iframe>
      </div>
    </div>
  );
}
export default Contacto;

