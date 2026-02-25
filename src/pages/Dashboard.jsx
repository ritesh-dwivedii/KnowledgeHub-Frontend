import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiPencilSquare, HiTrash, HiPlus } from 'react-icons/hi2';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMyArticles = async () => {
        try {
            const res = await api.get('/articles/user/me');
            setArticles(res.data.articles);
        } catch (error) {
            console.error('Failed to fetch articles', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMyArticles(); }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        try {
            await api.delete(`/articles/${id}`);
            setArticles(prev => prev.filter(a => a.id !== id));
            toast.success('Article deleted');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete');
        }
    };

    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">My Articles</h1>
                    <p className="dashboard-subtitle">
                        Welcome back, <strong>{user?.username}</strong>!
                        {articles.length > 0 && ` You have ${articles.length} article${articles.length > 1 ? 's' : ''}.`}
                    </p>
                </div>
                <Link to="/articles/new" className="new-article-btn">
                    <HiPlus /> New Article
                </Link>
            </div>

            {loading ? (
                <div className="dash-loading">
                    {[...Array(3)].map((_, i) => <div key={i} className="dash-skeleton" />)}
                </div>
            ) : articles.length === 0 ? (
                <div className="dash-empty">
                    <span className="empty-icon">✍️</span>
                    <h3>No articles yet</h3>
                    <p>Start sharing your knowledge with the world!</p>
                    <Link to="/articles/new" className="new-article-btn">
                        <HiPlus /> Write Your First Article
                    </Link>
                </div>
            ) : (
                <div className="dash-list">
                    {articles.map((article) => (
                        <div key={article.id} className="dash-item">
                            <div className="dash-item-info">
                                <Link to={`/articles/${article.id}`} className="dash-item-title">
                                    {article.title}
                                </Link>
                                <div className="dash-item-meta">
                                    <span className="dash-category">{article.category}</span>
                                    <span className="dash-date">
                                        {new Date(article.createdAt).toLocaleDateString('en-US', {
                                            year: 'numeric', month: 'short', day: 'numeric',
                                        })}
                                    </span>
                                </div>
                            </div>
                            <div className="dash-item-actions">
                                <Link to={`/articles/${article.id}/edit`} className="dash-btn dash-edit">
                                    <HiPencilSquare /> Edit
                                </Link>
                                <button onClick={() => handleDelete(article.id)} className="dash-btn dash-delete">
                                    <HiTrash /> Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
