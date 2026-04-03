import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateNewsletter } from '../services/api';
import { ToastContainer, toast } from 'react-toastify';

function GeneratorPage({ apiUrl }) {
  const navigate = useNavigate();
  const [topics, setTopics] = useState(['AI', 'Machine Learning']);
  const [newTopic, setNewTopic] = useState('');
  const [loading, setLoading] = useState(false);

  const addTopic = () => {
    if (newTopic.trim() && !topics.includes(newTopic)) {
      setTopics([...topics, newTopic]);
      setNewTopic('');
    }
  };

  const removeTopic = (topic) => {
    setTopics(topics.filter((t) => t !== topic));
  };

  const handleGenerate = async () => {
    if (topics.length === 0) {
      toast.error('Please add at least one topic');
      return;
    }

    try {
      setLoading(true);
      const result = await generateNewsletter(apiUrl, topics);

      if (result.status === 201) {
        toast.success('Newsletter generated successfully!');
        setTimeout(() => {
          navigate(`/articles/${result.data.id}`);
        }, 1500);
      }
    } catch (error) {
      toast.error('Failed to generate newsletter');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">🚀 Generate Newsletter</h1>

      <div className="card space-y-6">
        <div>
          <label className="block text-lg font-semibold mb-4">Research Topics</label>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTopic()}
              placeholder="Enter a topic (e.g., AI, Web Development)"
              className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              onClick={addTopic}
              className="btn-primary"
            >
              Add Topic
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <div
                key={topic}
                className="badge flex items-center gap-2"
              >
                {topic}
                <button
                  onClick={() => removeTopic(topic)}
                  className="font-bold text-blue-900 hover:text-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-6">
          <p className="text-gray-600 mb-4">
            The system will research these topics across Google, GitHub, and Hacker News,
            then generate a comprehensive newsletter with analysis and insights.
          </p>

          <button
            onClick={handleGenerate}
            disabled={loading || topics.length === 0}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Newsletter'}
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

export default GeneratorPage;
