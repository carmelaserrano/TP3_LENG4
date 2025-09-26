function Dest({ titulo, precio, imagen }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px",
      textAlign: "center",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      backgroundColor: "#fff",
      transition: "transform 0.2s ease",
    }}
    onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
    onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}>
      
      <img 
        src={imagen} 
        alt={titulo} 
        style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }} 
      />
      <h3 style={{ margin: "10px 0", color: "#0077cc" }}>{titulo}</h3>
      <p style={{ fontWeight: "bold", fontSize: "18px", color: "#333" }}>${precio}</p>
    </div>
  );
}

export default Dest;