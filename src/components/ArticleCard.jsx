import { Link } from 'react-router-dom';
import './ArticleCard.css';

const ArticleCard = ({ article }) => {
    const date = new Date(article.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });

    const tags = article.tags ? article.tags.split(',').map(t => t.trim()).filter(Boolean) : [];

    return (
        <Link to={`/articles/${article.id}`} className="article-card">
            <div className="card-category">{article.category}</div>
            <h3 className="card-title">{article.title}</h3>
            <p className="card-summary">
                {article.summary || article.content?.replace(/<[^>]*>/g, '').substring(0, 150) + '...'}
            </p>
            <div className="card-tags">
                {tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="card-tag">{tag}</span>
                ))}
            </div>
            <div className="card-footer">
                <div className="card-author">
                    <span className="author-avatar">
                        {article.author?.username?.charAt(0).toUpperCase()}
                    </span>
                    <span className="author-name">{article.author?.username}</span>
                </div>
                <span className="card-date">{date}</span>
            </div>
        </Link>
    );
};

export default ArticleCard;
