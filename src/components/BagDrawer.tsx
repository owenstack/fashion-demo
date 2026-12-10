import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { formatPrice, getProduct } from "#/data/products";
import { itemPrice, useBag } from "#/lib/bag";
import { useFocusTrap } from "#/lib/trapFocus";
import { Media } from "./Media";

export function BagDrawer() {
	const { items, count, subtotal, isOpen, closeBag, removeItem, setQuantity } =
		useBag();
	const dialogRef = useRef<HTMLDialogElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const restoreFocusRef = useRef<HTMLElement | null>(null);
	const [checkoutMessage, setCheckoutMessage] = useState("");
	useFocusTrap(isOpen, dialogRef);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (isOpen) {
			restoreFocusRef.current =
				document.activeElement instanceof HTMLElement
					? document.activeElement
					: null;
			if (!dialog.open) dialog.showModal();
			document.body.style.overflow = "hidden";
			closeButtonRef.current?.focus();
		} else {
			if (dialog.open) dialog.close();
			document.body.style.overflow = "";
			restoreFocusRef.current?.focus();
			setCheckoutMessage("");
		}
	}, [isOpen]);

	useEffect(() => {
		return () => {
			document.body.style.overflow = "";
		};
	}, []);

	return (
		<dialog
			ref={dialogRef}
			id="bag-drawer"
			className="bag-drawer"
			aria-labelledby="bag-title"
			onCancel={(event) => {
				event.preventDefault();
				closeBag();
			}}
			onPointerDown={(event) => {
				if (event.target === dialogRef.current) {
					event.preventDefault();
					closeBag();
				}
			}}
		>
			<div className="bag-panel">
				<div className="bag-head">
					<h2 id="bag-title">
						Your bag (<span className="bag-count">{count}</span>)
					</h2>
					<button
						ref={closeButtonRef}
						type="button"
						className="text-button"
						onClick={closeBag}
					>
						Close
					</button>
				</div>

				{items.length === 0 ? (
					<div className="bag-empty">
						<p>Your bag is empty. Browse new arrivals.</p>
						<Link to="/collection" className="button" onClick={closeBag}>
							Browse new arrivals
						</Link>
					</div>
				) : (
					<>
						<ul className="bag-list">
							{items.map((item) => {
								const product = getProduct(item.slug);
								if (!product) return null;
								return (
									<li key={`${item.slug}-${item.size}-${item.colour}`}>
										<Media
											src={product.images[0].src}
											alt={product.images[0].alt}
											className="bag-item__image"
										/>
										<div className="bag-item__body">
											<div className="bag-item__top">
												<h3>{product.name}</h3>
												<p>{itemPrice(item)}</p>
											</div>
											<p className="bag-item__variant">
												{item.colour}, size {item.size}
											</p>
											<div className="bag-item__controls">
												<div className="quantity">
													<button
														type="button"
														className="quantity-button"
														onClick={() =>
															setQuantity(
																item.slug,
																item.size,
																item.colour,
																item.quantity - 1,
															)
														}
														aria-label={`Decrease quantity of ${product.name}, ${item.colour}, size ${item.size}`}
													>
														−
													</button>
													<span aria-live="polite">{item.quantity}</span>
													<button
														type="button"
														className="quantity-button"
														onClick={() =>
															setQuantity(
																item.slug,
																item.size,
																item.colour,
																item.quantity + 1,
															)
														}
														aria-label={`Increase quantity of ${product.name}, ${item.colour}, size ${item.size}`}
													>
														+
													</button>
												</div>
												<button
													type="button"
													className="text-button remove-button"
													onClick={() =>
														removeItem(item.slug, item.size, item.colour)
													}
												>
													Remove
												</button>
											</div>
										</div>
									</li>
								);
							})}
						</ul>

						<div className="bag-summary">
							<div className="bag-subtotal">
								<p>Subtotal</p>
								<p>{formatPrice(subtotal)}</p>
							</div>
							<p className="bag-note">
								Shipping and taxes are calculated at checkout.
							</p>
							<button
								type="button"
								className="button button--wide"
								onClick={() =>
									setCheckoutMessage(
										"Checkout is not connected in this demo. Your bag is saved for this visit.",
									)
								}
							>
								Checkout
							</button>
							<output className="form-status" aria-live="polite">
								{checkoutMessage}
							</output>
						</div>
					</>
				)}
			</div>
		</dialog>
	);
}
