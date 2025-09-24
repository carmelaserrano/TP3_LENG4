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
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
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
        <button type="submit" style={{ padding: '10px', fontSize: '16px', backgroundColor: '#0077cc', color: '#fff', border: 'none', cursor: 'pointer' }}>Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;

