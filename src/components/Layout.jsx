import { Link, Outlet } from "react-router-dom";
import { useState } from "react";

function Layout() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <nav className="navbar">
        <h3>Portfolio</h3>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <button onClick={() => setDark(!dark)}>
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      <div className="container">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
