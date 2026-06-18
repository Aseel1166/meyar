import logo from "../assets/logo.svg";

export default function Navbar({ onUpload, onHome }) {
  return (
    <div className="nav-wrap">
      <div className="nav-inner">
        <a className="brand">
          <img src={logo} alt="MEYAR Logo" className="logo" />
          <div>
            <div className="brand-title">MEYAR </div>
            <div className="brand-sub">Saudi Contract Compliance Agent</div>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#upload">Start Review</a>
          <a href="#how">How it works</a>
        </nav>
      </div>
    </div>
  );
}