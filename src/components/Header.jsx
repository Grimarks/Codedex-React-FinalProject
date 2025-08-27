import { Link } from 'react-router-dom';

export default function Header({ onReset }) {
    return (
        <header>
            <h1>🎨 Artwork Quiz</h1>
            <nav>
                <Link to="/" onClick={onReset}>Take Quiz</Link>
            </nav>
        </header>
    );
}
