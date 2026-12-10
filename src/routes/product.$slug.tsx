import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Media } from "#/components/Media";
import {
	formatPrice,
	getProduct,
	type Product,
	type Size,
} from "#/data/products";
import { useBag } from "#/lib/bag";
import { useFocusTrap } from "#/lib/trapFocus";

export const Route = createFileRoute("/product/$slug")({
	component: ProductRoute,
});

function ProductRoute() {
	const { slug } = Route.useParams();
	const product = getProduct(slug);

	if (!product) {
		return (
			<section className="empty-page container">
				<h1>We couldn't find that piece.</h1>
				<p>It may have sold through, or the link may be out of date.</p>
				<Link to="/collection" className="button">
					Shop the collection
				</Link>
			</section>
		);
	}

	return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
	const { addItem, openBag } = useBag();
	const [activeImage, setActiveImage] = useState(0);
	const [selectedColour, setSelectedColour] = useState(
		product.colours[0]?.name ?? "",
	);
	const [selectedSize, setSelectedSize] = useState<Size | null>(
		product.sizes.length === 1 && product.sizes[0] === "One size"
			? "One size"
			: null,
	);
	const [error, setError] = useState("");
	const [added, setAdded] = useState(false);
	const [lightboxOpen, setLightboxOpen] = useState(false);
	const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
	const firstSizeRef = useRef<HTMLButtonElement>(null);
	const lightboxRef = useRef<HTMLDialogElement>(null);
	const lightboxCloseRef = useRef<HTMLButtonElement>(null);
	const sizeGuideRef = useRef<HTMLDialogElement>(null);
	const sizeGuideCloseRef = useRef<HTMLButtonElement>(null);
	const enlargeButtonRef = useRef<HTMLButtonElement>(null);
	const sizeGuideTriggerRef = useRef<HTMLButtonElement>(null);
	const lightboxWasOpen = useRef(false);
	const sizeGuideWasOpen = useRef(false);
	useFocusTrap(lightboxOpen, lightboxRef);
	useFocusTrap(sizeGuideOpen, sizeGuideRef);

	useEffect(() => {
		const dialog = lightboxRef.current;
		if (!dialog) return;
		if (lightboxOpen) {
			if (!dialog.open) dialog.showModal();
			document.body.style.overflow = "hidden";
			lightboxCloseRef.current?.focus();
			lightboxWasOpen.current = true;
			return;
		}
		if (!lightboxWasOpen.current) return;
		if (dialog.open) dialog.close();
		document.body.style.overflow = "";
		enlargeButtonRef.current?.focus();
		lightboxWasOpen.current = false;
	}, [lightboxOpen]);

	useEffect(() => {
		const dialog = sizeGuideRef.current;
		if (!dialog) return;
		if (sizeGuideOpen) {
			if (!dialog.open) dialog.showModal();
			document.body.style.overflow = "hidden";
			sizeGuideCloseRef.current?.focus();
			sizeGuideWasOpen.current = true;
			return;
		}
		if (!sizeGuideWasOpen.current) return;
		if (dialog.open) dialog.close();
		document.body.style.overflow = "";
		sizeGuideTriggerRef.current?.focus();
		sizeGuideWasOpen.current = false;
	}, [sizeGuideOpen]);

	useEffect(() => {
		return () => {
			document.body.style.overflow = "";
		};
	}, []);

	const selectColour = (name: string) => {
		setSelectedColour(name);
		setAdded(false);
	};

	const selectSize = (size: Size) => {
		setSelectedSize(size);
		setError("");
		setAdded(false);
	};

	const addToBag = () => {
		if (!selectedSize) {
			setError("Choose a size to add this to your bag.");
			firstSizeRef.current?.focus();
			return;
		}
		setError("");
		addItem(product, selectedSize, selectedColour);
		setAdded(true);
	};

	return (
		<article className="product-view">
			<div className="container product-main">
				<div className="product-main__grid">
					<div className="gallery">
						<button
							ref={enlargeButtonRef}
							type="button"
							className="gallery-main"
							onClick={() => setLightboxOpen(true)}
							aria-label={`Enlarge image: ${product.images[activeImage].alt}`}
						>
							<Media
								src={product.images[activeImage].src}
								alt={product.images[activeImage].alt}
								className="gallery-main__image"
								priority
							/>
						</button>
						<div className="gallery-thumbs">
							{product.images.map((image, index) => (
								<button
									key={image.alt}
									type="button"
									className="gallery-thumb"
									aria-pressed={index === activeImage}
									aria-label={`View image ${index + 1}: ${image.alt}`}
									onClick={() => setActiveImage(index)}
								>
									<Media
										src={image.src}
										alt=""
										width={1000}
										height={1250}
										className="gallery-thumb__image"
									/>
								</button>
							))}
						</div>
					</div>

					<div className="product-info">
						<div className="product-info__inner">
							<h1>{product.name}</h1>
							<div className="product-price-row">
								<p className="product-price">{formatPrice(product.price)}</p>
								{product.stock ? (
									<p className="stock-note">{product.stock}</p>
								) : null}
							</div>
							<p className="product-description">{product.description}</p>

							<div className="selector">
								<div className="selector-head">
									<h2 id="colour-label">Colour</h2>
									<p className="selection-label">{selectedColour}</p>
								</div>
								<fieldset
									className="swatch-group"
									aria-labelledby="colour-label"
								>
									{product.colours.map((colour) => (
										<button
											key={colour.name}
											type="button"
											className="swatch-button"
											aria-pressed={selectedColour === colour.name}
											aria-label={colour.name}
											onClick={() => selectColour(colour.name)}
										>
											<span
												className="swatch"
												style={{ background: `var(${colour.token})` }}
												aria-hidden="true"
											/>
										</button>
									))}
								</fieldset>
							</div>

							<div className="selector">
								<div className="selector-head">
									<h2 id="size-label">Size</h2>
									<button
										ref={sizeGuideTriggerRef}
										type="button"
										className="text-button"
										onClick={() => setSizeGuideOpen(true)}
										aria-haspopup="dialog"
									>
										Size guide
									</button>
								</div>
								<fieldset className="size-group" aria-labelledby="size-label">
									{product.sizes.map((size, index) => (
										<button
											key={size}
											ref={index === 0 ? firstSizeRef : undefined}
											type="button"
											className="size-option"
											aria-pressed={selectedSize === size}
											onClick={() => selectSize(size)}
										>
											{size}
										</button>
									))}
								</fieldset>
								<p className="field-error" role="alert">
									{error}
								</p>
							</div>

							<button
								type="button"
								className="button button--wide"
								onClick={addToBag}
							>
								Add to bag
							</button>

							{added ? (
								<output className="added-confirmation" aria-live="polite">
									<span>Added to bag</span>
									<button
										type="button"
										className="text-button"
										onClick={openBag}
									>
										View bag
									</button>
								</output>
							) : null}
						</div>
					</div>
				</div>

				<section
					id="cloth"
					className="product-section"
					aria-labelledby="cloth-h"
				>
					<div className="product-section__grid">
						<h2 id="cloth-h">The cloth</h2>
						<dl className="spec-list">
							<div>
								<dt>Composition</dt>
								<dd>{product.composition}</dd>
							</div>
							<div>
								<dt>Weight</dt>
								<dd>{product.weight}</dd>
							</div>
							<div>
								<dt>Mill</dt>
								<dd>{product.mill}</dd>
							</div>
							<div>
								<dt>Care</dt>
								<dd>{product.care}</dd>
							</div>
							<div>
								<dt>How it ages</dt>
								<dd>{product.ageing}</dd>
							</div>
						</dl>
					</div>
				</section>

				<section id="fit" className="product-section" aria-labelledby="fit-h">
					<div className="product-section__grid">
						<h2 id="fit-h">Fit</h2>
						<p className="fit-copy">{product.fit}</p>
					</div>
				</section>

				<section
					id="shipping"
					className="product-section"
					aria-labelledby="shipping-h"
				>
					<div className="product-section__grid">
						<h2 id="shipping-h">Shipping and returns</h2>
						<div className="accordions">
							<details>
								<summary>Shipping</summary>
								<p>
									Orders ship within two working days. Standard delivery takes
									three to five days. We ship to the UK, Europe, and North
									America.
								</p>
							</details>
							<details>
								<summary>Returns</summary>
								<p>
									Return unworn pieces within 30 days for a refund. Email{" "}
									<a href="mailto:studio@halden.example">
										studio@halden.example
									</a>{" "}
									for a return label.
								</p>
							</details>
						</div>
					</div>
				</section>
			</div>

			<dialog
				ref={lightboxRef}
				className="lightbox"
				aria-label="Enlarged product image"
				onCancel={(event) => {
					event.preventDefault();
					setLightboxOpen(false);
				}}
				onPointerDown={(event) => {
					if (event.target === lightboxRef.current) {
						event.preventDefault();
						setLightboxOpen(false);
					}
				}}
			>
				<div className="lightbox-inner">
					<div className="lightbox-head">
						<p>
							{activeImage + 1} of {product.images.length}
						</p>
						<button
							ref={lightboxCloseRef}
							type="button"
							className="text-button"
							onClick={() => setLightboxOpen(false)}
						>
							Close
						</button>
					</div>
					<Media
						src={product.images[activeImage].src}
						alt={product.images[activeImage].alt}
						className="lightbox-image"
					/>
				</div>
			</dialog>

			<dialog
				ref={sizeGuideRef}
				className="size-guide"
				aria-labelledby="size-guide-title"
				onCancel={(event) => {
					event.preventDefault();
					setSizeGuideOpen(false);
				}}
				onPointerDown={(event) => {
					if (event.target === sizeGuideRef.current) {
						event.preventDefault();
						setSizeGuideOpen(false);
					}
				}}
			>
				<div className="size-guide-inner">
					<div className="lightbox-head">
						<h2 id="size-guide-title">Size guide</h2>
						<button
							ref={sizeGuideCloseRef}
							type="button"
							className="text-button"
							onClick={() => setSizeGuideOpen(false)}
						>
							Close
						</button>
					</div>
					<p>
						Measurements are in centimetres. If you are between sizes, take the
						larger size for outerwear.
					</p>
					<table>
						<thead>
							<tr>
								<th scope="col">Size</th>
								<th scope="col">Chest</th>
								<th scope="col">Waist</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<th scope="row">XS</th>
								<td>86–90</td>
								<td>71–75</td>
							</tr>
							<tr>
								<th scope="row">S</th>
								<td>91–96</td>
								<td>76–81</td>
							</tr>
							<tr>
								<th scope="row">M</th>
								<td>97–102</td>
								<td>82–87</td>
							</tr>
							<tr>
								<th scope="row">L</th>
								<td>103–108</td>
								<td>88–93</td>
							</tr>
							<tr>
								<th scope="row">XL</th>
								<td>109–114</td>
								<td>94–99</td>
							</tr>
						</tbody>
					</table>
				</div>
			</dialog>
		</article>
	);
}
