import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white border-t border-blue-700 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-4">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold mb-3">
            <span className="text-white">Dev</span>
            <span className="text-blue-200">Hub</span>
          </h2>
          <p className="text-blue-100 text-sm">
            Empowering learners to achieve their dreams with real-world skills and expert guidance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-blue-100">
            <li><Link to="/" className="hover:text-blue-200">Home</Link></li>
            <li><Link to="/courses" className="hover:text-blue-200">Courses</Link></li>
            <li><Link to="/ignite-program" className="hover:text-blue-200">Ignite Program</Link></li>
            <li><Link to="/about" className="hover:text-blue-200">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-200">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-blue-100">
            <li>Email: support@devhub.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Hyderabad, India</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-200"><Facebook size={22} /></a>
            <a href="#" className="hover:text-blue-200"><Twitter size={22} /></a>
            <a href="#" className="hover:text-blue-200"><Instagram size={22} /></a>
            <a href="#" className="hover:text-blue-200"><Linkedin size={22} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-blue-700 py-4 text-center text-blue-200 text-sm">
        © {new Date().getFullYear()} DevHub. All rights reserved.
      </div>
    </footer>
  );
}