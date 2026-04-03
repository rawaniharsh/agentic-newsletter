import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">
          🤖 Agentic AI Newsletter System
        </h1>
        <p className="text-xl text-gray-600 mb-6">
          Autonomous research agents that gather, analyze, and generate high-quality newsletters
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/articles" className="btn-primary">
            Read Articles
          </Link>
          <Link to="/generate" className="btn-secondary">
            Generate Newsletter
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-2">🔍 Research Agent</h3>
          <p className="text-gray-600">
            Automatically scrapes content from Google, GitHub, and Hacker News based on topics
          </p>
        </div>
        <div className="card">
          <h3 className="text-xl font-bold mb-2">✏️ Editor Agent</h3>
          <p className="text-gray-600">
            Filters duplicates, fact-checks content, and ranks articles by importance
          </p>
        </div>
        <div className="card">
          <h3 className="text-xl font-bold mb-2">📝 Writer Agent</h3>
          <p className="text-gray-600">
            Generates professional newsletters in Markdown with structured sections
          </p>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="card">
        <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div>
            <h4 className="font-bold text-blue-600">Backend</h4>
            <ul className="text-sm text-gray-600">
              <li>Node.js + Express</li>
              <li>MongoDB</li>
              <li>Python Agents</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-blue-600">AI/ML</h4>
            <ul className="text-sm text-gray-600">
              <li>CrewAI / AutoGen</li>
              <li>Llama 3 via Ollama</li>
              <li>LangChain</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-blue-600">Frontend</h4>
            <ul className="text-sm text-gray-600">
              <li>React 18</li>
              <li>Tailwind CSS</li>
              <li>React Router</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
