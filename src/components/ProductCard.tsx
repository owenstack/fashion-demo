import { Link } from "@tanstack/react-router";
import { formatPrice, type Product } from "#/data/products";
import { Media } from "./Media";

type ProductCardProps = {
	product: Product;
	className?: string;
	priority?: boolean;
};

export function ProductCard({
	product,
	className = "",
	priority = false,
}: ProductCardProps) {
	return (
		<article className={`product-card ${className}`.trim()}>
			<Link
				to="/product/$slug"
				params={{ slug: product.slug }}
				className="product-card__link"
			>
				<Media
					src={product.images[0].src}
					alt={product.images[0].alt}
					className="product-card__image"
					priority={priority}
				/>
				<div className="product-card__meta">
					<h3 className="product-card__name">{product.name}</h3>
					<p className="product-card__price">{formatPrice(product.price)}</p>
				</div>
				{product.stock ? <p className="stock-note">{product.stock}</p> : null}
			</Link>
		</article>
	);
}
