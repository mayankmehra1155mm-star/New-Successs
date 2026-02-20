import Link from "next/link";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <h4>About New Success</h4>
            <p>Leading coaching institute in Kota for Classes 5-12, dedicated to building strong concepts and achieving exam success.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/courses">Courses</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href="/admin/login.html" target="_blank" rel="noopener noreferrer" style={{ color: '#999', fontSize: '0.85rem' }}>Admin</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Classes</h4>
            <ul className="footer-links">
              <li><Link href="/courses#foundation">Class 5-8</Link></li>
              <li><Link href="/courses#board">Class 9-10</Link></li>
              <li><Link href="/courses#advanced">Class 11-12</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>
              <strong>Address:</strong><br />
              123 Coaching Lane, Kota<br />
              Rajasthan 324001, India
            </p>
            <p>
              <strong>Phone:</strong> <a href="tel:+919876543210">+91 98765 43210</a>
            </p>
            <p>
              <strong>Email:</strong> <a href="mailto:info@newsuccesscareer.com">info@newsuccesscareer.com</a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} New Success Career Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
