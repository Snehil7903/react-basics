import { Link, Outlet } from "react-router-dom";
import { useState } from "react";

function Layout() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <nav className="navbar">
        <h3>Snehil | Frontend Developer</h3>

        <div>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <a href="https://github.com/Snehil7903" target="_blank">GitHub</a>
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
