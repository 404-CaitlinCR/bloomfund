import "./nav.css";

export default function Nav() {
    return (
        <nav className="navbar">
            <h1 className="navbar-title">Bloomfund</h1>

            <div className="navbar-links">
                <a href="/" className="navbar-link">Home</a>
                <a href="/signin" className="navbar-link">Get Started</a>
            </div>
        </nav>
    );
}
