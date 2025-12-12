import Card from "./Card";

function App() {
  const projects = [
    { title: "Weather App", description: "Shows real-time weather" },
    { title: "Todo App", description: "Manage daily tasks" },
    { title: "Portfolio", description: "My personal website" },
  ];

  return (
    <div style={{ padding: "40px" }}>
      <h1>My Projects</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {projects.map((item, index) => (
          <Card 
            key={index}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

