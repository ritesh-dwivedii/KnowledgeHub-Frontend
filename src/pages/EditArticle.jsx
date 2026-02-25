import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import TipTapEditor from '../components/TipTapEditor';
import AIToolbar from '../components/AIToolbar';
import toast from 'react-hot-toast';
import './ArticleForm.css';

const categories = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'];

const EditArticle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [summary, setSummary] = useState('');
    const [category, setCategory] = useState('Tech');
    const [tags, setTags] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const res = await api.get(`/articles/${id}`);
                const article = res.data.article;
                setTitle(article.title);
                setContent(article.content);
                setSummary(article.summary || '');
                setCategory(article.category);
                setTags(article.tags || '');
            } catch {
                toast.error('Article not found');
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [id]);

    const handleAIUpdate = (result, type) => {
        if (type === 'title') {
            setTitle(result);
        } else {
            setContent(result);
        }
    };

    const handleTagsSuggested = (suggestedTags) => {
        const newTags = Array.isArray(suggestedTags) ? suggestedTags.join(', ') : suggestedTags;
        setTags(prev => prev ? `${prev}, ${newTags}` : newTags);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) {
            toast.error('Title and content are required');
            return;
        }

        setSubmitting(true);
        try {
            await api.put(`/articles/${id}`, {
                title, content, summary, category, tags,
            });
            toast.success('Article updated!');
            navigate(`/articles/${id}`);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update article');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="article-form-page">
                <div className="form-loading">Loading article...</div>
            </div>
        );
    }

    return (
        <div className="article-form-page">
            <h1 className="form-page-title">Edit Article</h1>

            <div className="form-layout">
                <form onSubmit={handleSubmit} className="article-form">
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter a compelling title..."
                            className="form-input"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="form-select"
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group flex-1">
                            <label className="form-label">Tags</label>
                            <input
                                type="text"
                                value={tags}
                                onChange={(e) => setTags(e.target.value)}
                                placeholder="react, javascript, tutorial"
                                className="form-input"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Content</label>
                        <TipTapEditor content={content} onChange={setContent} />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Summary</label>
                        <textarea
                            value={summary}
                            onChange={(e) => setSummary(e.target.value)}
                            placeholder="Brief summary for the article card..."
                            className="form-textarea"
                            rows={3}
                        />
                    </div>

                    <button type="submit" disabled={submitting} className="submit-btn">
                        {submitting ? 'Saving...' : '💾 Save Changes'}
                    </button>
                </form>

                <aside className="form-sidebar">
                    <AIToolbar
                        content={content}
                        onContentUpdate={handleAIUpdate}
                        onSummaryUpdate={setSummary}
                        onTagsUpdate={handleTagsSuggested}
                    />
                </aside>
            </div>
        </div>
    );
};

export default EditArticle;
