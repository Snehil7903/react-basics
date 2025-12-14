import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <nav style={{ padding: "20px", background: "#004aad" }}>
        <Link to="/" style={{ color: "white", marginRight: "20px" }}>Home</Link>
        <Link to="/about" style={{ color: "white", marginRight: "20px" }}>About</Link>
        <Link to="/projects" style={{ color: "white" }}>Projects</Link>
      </nav>

      <div style={{ padding: "40px" }}>
        <Outlet />
      </div>
    </>
  );
}

export default Layout;
