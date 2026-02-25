import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { HiSun, HiMoon } from 'react-icons/hi2';
import './Navbar.css';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Left side: Brand + Navigation */}
                <div className="navbar-left">
                    <Link to="/" className="navbar-brand">KnowledgeHub</Link>
                    <Link to="/" className="nav-link">Home</Link>
                    {isAuthenticated && (
                        <>
                            <Link to="/articles/new" className="nav-link">New Article</Link>
                            <Link to="/dashboard" className="nav-link">My Articles</Link>
                        </>
                    )}
                </div>

                {/* Right side: User + Auth + Theme */}
                <div className="navbar-right">
                    {isAuthenticated ? (
                        <div className="nav-user">
                            <span className="nav-username">Hi, {user?.username}</span>
                            <button onClick={handleLogout} className="btn-nav btn-logout">Logout</button>
                        </div>
                    ) : (
                        <div className="nav-auth">
                            <Link to="/login" className="btn-nav">Login</Link>
                            <Link to="/signup" className="btn-nav btn-primary">Sign Up</Link>
                        </div>
                    )}
                    <button onClick={toggleTheme} className="theme-toggle" title="Toggle theme">
                        {theme === 'light' ? <HiMoon /> : <HiSun />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
