import { Link } from "@tanstack/react-router";

export function Footer() {
	return (
		<footer className="site-footer">
			<div className="container footer-grid">
				<div className="footer-brand">
					<Link to="/" className="footer-wordmark">
						Halden
					</Link>
					<p>
						Tailored essentials in wool, linen and cotton, cut in small runs in
						Porto and Hawick.
					</p>
				</div>
				<nav aria-label="Shop">
					<h2>Shop</h2>
					<Link to="/collection">All pieces</Link>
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
				<nav aria-label="Help">
					<h2>Help</h2>
					<Link
						to="/product/$slug"
						params={{ slug: "overshirt-in-loden-wool" }}
						hash="shipping"
					>
						Shipping and returns
					</Link>
					<Link
						to="/product/$slug"
						params={{ slug: "overshirt-in-loden-wool" }}
						hash="fit"
					>
						Sizing
					</Link>
					<Link to="/" hash="cloth">
						Care
					</Link>
					<a href="mailto:studio@halden.example">Contact</a>
				</nav>
			</div>
			<div className="container footer-bottom">
				<p>© 2026 Halden</p>
				<p>Made in small runs. Porto and Hawick.</p>
			</div>
		</footer>
	);
}
