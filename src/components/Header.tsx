import { Link } from "@tanstack/react-router";
import { useBag } from "#/lib/bag";

export function Header() {
	const { count, openBag } = useBag();

	return (
		<header className="site-header">
			<div className="container header-inner">
				<Link to="/" className="wordmark" aria-label="Halden, home">
					Halden
				</Link>
				<nav className="primary-nav" aria-label="Primary">
					<Link to="/collection">Shop</Link>
					<Link to="/" hash="collections">
						Collections
					</Link>
					<Link to="/" hash="notes">
						Journal
					</Link>
					<Link to="/" hash="cloth">
						About
					</Link>
				</nav>
				<button
					type="button"
					className="bag-trigger"
					onClick={openBag}
					aria-haspopup="dialog"
					aria-controls="bag-drawer"
				>
					Bag (<span className="bag-count">{count}</span>)
				</button>
			</div>
		</header>
	);
}
