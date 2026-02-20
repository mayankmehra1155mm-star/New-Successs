import Link from "next/link";
import "./Header.css";

export default function Header() {
  return (
    <header className="header sticky-header">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
         <div className="logo-section">
  <div className="monogram" aria-hidden="true">NS</div>

  <div className="brand-text">
    <h1 className="logo">New Success</h1>
    <p className="logo-tagline">Career Institute</p>
  </div>
</div>
</div>
          
          <nav className="nav">
            <ul className="nav-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/courses">Courses</Link></li>
              <li><Link href="/admission">Admission</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
