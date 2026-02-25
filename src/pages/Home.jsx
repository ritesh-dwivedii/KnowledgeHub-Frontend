import { useState, useEffect } from 'react';
import api from '../api/axios';
import ArticleCard from '../components/ArticleCard';
import { HiMagnifyingGlass } from 'react-icons/hi2';
import './Home.css';

const categories = ['All', 'Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'Other'];

const Home = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchArticles = async () => {
        setLoading(true);
        try {
            const params = { page, limit: 12 };
            if (search) params.q = search;
            if (category !== 'All') params.category = category;

            const res = await api.get('/articles', { params });
            setArticles(res.data.articles);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error('Failed to fetch articles', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArticles();
    }, [page, category]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        fetchArticles();
    };

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-glow" />
                <h1 className="hero-title">
                    Discover & Share <span className="gradient-text">Knowledge</span>
                </h1>
                <p className="hero-subtitle">
                    Explore technical articles, powered by AI-assisted writing
                </p>

                <form className="search-bar" onSubmit={handleSearch}>
                    <HiMagnifyingGlass className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search articles by title, content, or tags..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="search-input"
                    />
                    <button type="submit" className="search-btn">Search</button>
                </form>

                <div className="category-filters">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => { setCategory(cat); setPage(1); }}
                            className={`category-btn ${category === cat ? 'active' : ''}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </section>

            <section className="articles-section">
                {loading ? (
                    <div className="loading-grid">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="skeleton-card" />
                        ))}
                    </div>
                ) : articles.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-icon">📝</span>
                        <h3>No articles found</h3>
                        <p>Be the first to share your knowledge!</p>
                    </div>
                ) : (
                    <>
                        <div className="articles-grid">
                            {articles.map((article) => (
                                <ArticleCard key={article.id} article={article} />
                            ))}
                        </div>

                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                    className="page-btn"
                                >
                                    Previous
                                </button>
                                <span className="page-info">
                                    Page {page} of {totalPages}
                                </span>
                                <button
                                    onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                    disabled={page === totalPages}
                                    className="page-btn"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
};

export default Home;
