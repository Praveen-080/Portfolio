export default function Navbar() {
  return (
    <nav id="nav">
      <div className="nav-brand">
        <div className="brand-mark">P</div>
        <div className="brand-name">Praveen<span>.dev</span></div>
      </div>
      <div className="nav-links">
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#dsa">DSA</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="nav-right">
        <div className="status-pill"><div className="pulse"></div>Open to work</div>
      </div>
    </nav>
  );
}
