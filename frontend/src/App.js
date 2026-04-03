import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import GeneratorPage from './pages/GeneratorPage';

function App() {
  const [apiUrl] = useState(process.env.REACT_APP_API_URL || 'http://localhost:5000/api');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/articles" element={<ArticlesPage apiUrl={apiUrl} />} />
            <Route path="/articles/:id" element={<ArticleDetailPage apiUrl={apiUrl} />} />
            <Route path="/generate" element={<GeneratorPage apiUrl={apiUrl} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
