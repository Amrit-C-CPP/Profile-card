function ProfileCard({ name, role, image }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "16px",
      width: "220px",
      textAlign: "center",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
    }}>
      <img 
        src={image} 
        alt={name} 
        style={{ width: "100px", height: "100px", borderRadius: "50%" }} 
      />
      <h2 style={{ margin: "10px 0" }}>{name}</h2>
      <p style={{ color: "#555" }}>{role}</p>
    </div>
  );
}

export default ProfileCard;
