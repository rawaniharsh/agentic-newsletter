import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getArticles } from '../services/api';

function ArticlesPage({ apiUrl }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    fetchArticles(page);
  }, [page, apiUrl]);

  const fetchArticles = async (pageNum) => {
    try {
      setLoading(true);
      const data = await getArticles(apiUrl, pageNum);
      setArticles(data.data || []);
      setPagination(data.pagination);
      setError(null);
    } catch (err) {
      setError('Failed to fetch articles');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">📰 Newsletters</h1>

      <div className="space-y-4">
        {articles.length > 0 ? (
          articles.map((article) => (
            <Link
              key={article._id}
              to={`/articles/${article._id}`}
              className="card hover:shadow-lg transition cursor-pointer"
            >
              <h2 className="text-xl font-bold mb-2 text-blue-600 hover:text-blue-800">
                {article.title}
              </h2>
              <div className="flex gap-2 mb-2">
                {article.topics.map((topic) => (
                  <span key={topic} className="badge">
                    {topic}
                  </span>
                ))}
              </div>
              <p className="text-gray-600 mb-2">{article.excerpt}</p>
              <p className="text-sm text-gray-500">
                Published: {new Date(article.createdAt).toLocaleDateString()}
              </p>
            </Link>
          ))
        ) : (
          <p className="text-gray-600 text-center py-8">No articles found</p>
        )}
      </div>

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="btn-primary disabled:opacity-50"
          >
            Previous
          </button>
          <span className="flex items-center text-gray-600">
            Page {page} of {pagination.pages}
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === pagination.pages}
            className="btn-primary disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ArticlesPage;
