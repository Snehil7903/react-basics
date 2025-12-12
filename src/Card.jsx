function Card({ title, description }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      margin: "10px",
      maxWidth: "300px"
    }}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;
