import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { HiArrowLeft, HiPencilSquare, HiTrash, HiCalendar, HiUser } from 'react-icons/hi2';
import './ArticleDetail.css';

const ArticleDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await api.get(`/articles/${id}`);
                setArticle(res.data.article);
            } catch {
                toast.error('Article not found');
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this article?')) return;
        try {
            await api.delete(`/articles/${id}`);
            toast.success('Article deleted');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete article');
        }
    };

    if (loading) {
        return (
            <div className="article-detail-page">
                <div className="detail-skeleton">
                    <div className="skel-title" />
                    <div className="skel-meta" />
                    <div className="skel-content" />
                    <div className="skel-content short" />
                </div>
            </div>
        );
    }

    if (!article) return null;

    const tags = article.tags ? article.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    const createdDate = new Date(article.createdAt).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
    });
    const updatedDate = new Date(article.updatedAt).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
    });
    const isAuthor = user?.id === article.authorId;

    return (
        <div className="article-detail-page">
            <div className="detail-nav">
                <Link to="/" className="back-link">
                    <HiArrowLeft /> Back to articles
                </Link>
                {isAuthor && (
                    <div className="detail-actions">
                        <Link to={`/articles/${id}/edit`} className="action-btn edit-btn">
                            <HiPencilSquare /> Edit
                        </Link>
                        <button onClick={handleDelete} className="action-btn delete-btn">
                            <HiTrash /> Delete
                        </button>
                    </div>
                )}
            </div>

            <article className="article-content-wrapper">
                <span className="detail-category">{article.category}</span>
                <h1 className="detail-title">{article.title}</h1>

                <div className="detail-meta">
                    <div className="meta-item">
                        <HiUser />
                        <span>{article.author?.username}</span>
                    </div>
                    <div className="meta-item">
                        <HiCalendar />
                        <span>{createdDate}</span>
                    </div>
                    {article.createdAt !== article.updatedAt && (
                        <div className="meta-item updated">
                            Updated: {updatedDate}
                        </div>
                    )}
                </div>

                {tags.length > 0 && (
                    <div className="detail-tags">
                        {tags.map((tag, i) => (
                            <span key={i} className="detail-tag">{tag}</span>
                        ))}
                    </div>
                )}

                {article.summary && (
                    <div className="detail-summary">
                        <strong>Summary:</strong> {article.summary}
                    </div>
                )}

                <div
                    className="detail-content"
                    dangerouslySetInnerHTML={{ __html: article.content }}
                />
            </article>
        </div>
    );
};

export default ArticleDetail;
