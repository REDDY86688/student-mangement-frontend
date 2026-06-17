import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Student MS
        </Link>

        <div>
          <Link className="btn btn-light me-2" to="/">
            Dashboard
          </Link>

          <Link className="btn btn-light" to="/students">
            Students
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;