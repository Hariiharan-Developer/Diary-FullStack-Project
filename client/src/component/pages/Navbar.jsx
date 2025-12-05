import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light  shadow-sm">
      <div className="container">

        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          Diary<span style={{ fontFamily: "ui-sans-serif" }}>Tales</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="ms-auto navbar-nav">
            <Link to="/" className="nav-link fw-bold">
              Logout
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
