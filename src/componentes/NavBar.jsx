import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Mi App</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/contacto" style={styles.link}>Contacto</Link>
        <Link to="/servicios" style={styles.link}>Servicios</Link>
        <Link to="/api" style={styles.link}>Api</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#0077cc',
    color: '#fff',
  },
  logo: {
    margin: 0,
  },
  link: {
    marginLeft: '15px',
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
  }
};

export default Navbar;