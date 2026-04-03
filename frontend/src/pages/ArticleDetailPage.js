import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getArticleById } from '../services/api';

function ArticleDetailPage({ apiUrl }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchArticle();
  }, [id, apiUrl]);

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const data = await getArticleById(apiUrl, id);
      setArticle(data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch article');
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

  if (!article) {
    return <div className="text-center py-12">Article not found</div>;
  }

  return (
    <div className="space-y-6">
      <button onClick={() => navigate('/articles')} className="text-blue-600 hover:underline">
        ← Back to Articles
      </button>

      <article className="card prose max-w-none">
        <h1 className="text-3xl font-bold mb-4">{article.title}</h1>

        <div className="mb-6 pb-6 border-b border-gray-200">
          <div className="flex gap-2 mb-4">
            {article.topics.map((topic) => (
              <span key={topic} className="badge">
                {topic}
              </span>
            ))}
          </div>
          <p className="text-gray-500">
            Published: {new Date(article.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          <p className="text-gray-500">Views: {article.views}</p>
        </div>

        <div className="markdown-content">
          <ReactMarkdown>{article.markdown}</ReactMarkdown>
        </div>

        {article.sources && article.sources.length > 0 && (
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold mb-4">Sources</h3>
            <ul className="space-y-2">
              {article.sources.map((source, idx) => (
                <li key={idx}>
                  <a
                    href={source.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {source.title}
                  </a>
                  <span className="text-gray-500 ml-2">({source.source})</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </div>
  );
}

export default ArticleDetailPage;
