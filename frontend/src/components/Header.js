import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🤖 Agentic AI Newsletter
        </Link>
        <ul className="flex gap-6">
          <li>
            <Link to="/" className="hover:text-gray-200 transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/articles" className="hover:text-gray-200 transition">
              Articles
            </Link>
          </li>
          <li>
            <Link to="/generate" className="hover:text-gray-200 transition">
              Generate
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
