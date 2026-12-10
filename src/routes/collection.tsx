import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProductCard } from "#/components/ProductCard";
import {
	type Category,
	categories,
	type Fabric,
	fabrics,
	products,
	SIZE_ORDER,
	type Size,
} from "#/data/products";

export type CollectionSearch = {
	category?: Category;
};

export const Route = createFileRoute("/collection")({
	validateSearch: (search: Record<string, unknown>): CollectionSearch => {
		const value = search.category;
		if (typeof value === "string" && categories.includes(value as Category)) {
			return { category: value as Category };
		}
		return {};
	},
	component: Collection,
});

type SortOption = "newest" | "price-asc" | "price-desc";

function Collection() {
	const { category } = Route.useSearch();
	const navigate = useNavigate();
	const [selectedSizes, setSelectedSizes] = useState<Size[]>([]);
	const [selectedFabrics, setSelectedFabrics] = useState<Fabric[]>([]);
	const [selectedColours, setSelectedColours] = useState<string[]>([]);
	const [sort, setSort] = useState<SortOption>("newest");

	const colourOptions = useMemo(() => {
		const names = new Map<string, string>();
		for (const product of products) {
			for (const colour of product.colours) {
				if (!names.has(colour.name)) names.set(colour.name, colour.token);
			}
		}
		return Array.from(names, ([name, token]) => ({ name, token }));
	}, []);

	const inCategory = (product: (typeof products)[number]) =>
		!category || product.category === category;

	const countFor = (dimension: "size" | "fabric" | "colour", value: string) => {
		return products.filter((product) => {
			if (!inCategory(product)) return false;
			if (
				dimension !== "size" &&
				selectedSizes.length > 0 &&
				!product.sizes.some((size) => selectedSizes.includes(size))
			) {
				return false;
			}
			if (
				dimension !== "fabric" &&
				selectedFabrics.length > 0 &&
				!selectedFabrics.includes(product.fabric)
			) {
				return false;
			}
			if (
				dimension !== "colour" &&
				selectedColours.length > 0 &&
				!product.colours.some((colour) => selectedColours.includes(colour.name))
			) {
				return false;
			}
			if (dimension === "size") return product.sizes.includes(value as Size);
			if (dimension === "fabric") return product.fabric === value;
			return product.colours.some((colour) => colour.name === value);
		}).length;
	};

	const allFilteredProducts = products.filter((product) => {
		if (!inCategory(product)) return false;
		if (
			selectedSizes.length > 0 &&
			!product.sizes.some((size) => selectedSizes.includes(size))
		) {
			return false;
		}
		if (
			selectedFabrics.length > 0 &&
			!selectedFabrics.includes(product.fabric)
		) {
			return false;
		}
		if (
			selectedColours.length > 0 &&
			!product.colours.some((colour) => selectedColours.includes(colour.name))
		) {
			return false;
		}
		return true;
	});

	const filteredProducts =
		sort === "price-asc"
			? [...allFilteredProducts].sort((a, b) => a.price - b.price)
			: sort === "price-desc"
				? [...allFilteredProducts].sort((a, b) => b.price - a.price)
				: allFilteredProducts;

	const hasFilters =
		Boolean(category) ||
		selectedSizes.length > 0 ||
		selectedFabrics.length > 0 ||
		selectedColours.length > 0;

	const toggle = <T extends string>(
		value: T,
		selected: T[],
		setSelected: (next: T[]) => void,
	) => {
		setSelected(
			selected.includes(value)
				? selected.filter((item) => item !== value)
				: [...selected, value],
		);
	};

	const clearCategory = () => {
		void navigate({ to: "/collection", search: {} });
	};

	const clearAll = () => {
		setSelectedSizes([]);
		setSelectedFabrics([]);
		setSelectedColours([]);
		if (category) clearCategory();
	};

	return (
		<div className="collection-page">
			<section className="page-intro">
				<div className="container page-intro__grid">
					<h1>The collection</h1>
					<p>
						Twenty-four pieces in wool, linen, cotton and lambswool. Cut for
						everyday wear in small runs.
					</p>
				</div>
			</section>

			<section className="collection-body" aria-labelledby="collection-title">
				<h2 id="collection-title" className="visually-hidden">
					Filter and shop the collection
				</h2>
				<div className="container collection-layout">
					<aside className="filters" aria-label="Filters">
						<div className="filters-head">
							<h2>Filter</h2>
							{hasFilters ? (
								<button
									type="button"
									className="text-button"
									onClick={clearAll}
								>
									Clear all
								</button>
							) : null}
						</div>

						<fieldset>
							<legend>Size</legend>
							<div className="filter-options">
								{SIZE_ORDER.map((size) => (
									<button
										key={size}
										type="button"
										className="filter-option"
										aria-pressed={selectedSizes.includes(size)}
										onClick={() =>
											toggle<Size>(size, selectedSizes, setSelectedSizes)
										}
									>
										<span>{size}</span>
										<span className="filter-count">
											{countFor("size", size)}
										</span>
									</button>
								))}
							</div>
						</fieldset>

						<fieldset>
							<legend>Fabric</legend>
							<div className="filter-options">
								{fabrics.map((fabric) => (
									<button
										key={fabric}
										type="button"
										className="filter-option"
										aria-pressed={selectedFabrics.includes(fabric)}
										onClick={() =>
											toggle<Fabric>(
												fabric,
												selectedFabrics,
												setSelectedFabrics,
											)
										}
									>
										<span>{fabric}</span>
										<span className="filter-count">
											{countFor("fabric", fabric)}
										</span>
									</button>
								))}
							</div>
						</fieldset>

						<fieldset>
							<legend>Colour</legend>
							<div className="filter-options">
								{colourOptions.map((colour) => (
									<button
										key={colour.name}
										type="button"
										className="filter-option"
										aria-pressed={selectedColours.includes(colour.name)}
										onClick={() =>
											toggle(colour.name, selectedColours, setSelectedColours)
										}
									>
										<span className="filter-colour">
											<span
												className="swatch swatch--small"
												style={{ background: `var(${colour.token})` }}
												aria-hidden="true"
											/>
											{colour.name}
										</span>
										<span className="filter-count">
											{countFor("colour", colour.name)}
										</span>
									</button>
								))}
							</div>
						</fieldset>
					</aside>

					<div className="collection-results">
						<div className="results-bar">
							<div className="results-count">
								<p>
									{filteredProducts.length}{" "}
									{filteredProducts.length === 1 ? "piece" : "pieces"}
								</p>
								{category ? (
									<p className="active-category">
										{category}
										<button
											type="button"
											className="text-button"
											onClick={clearCategory}
										>
											Clear
										</button>
									</p>
								) : null}
							</div>
							<label className="sort-control">
								<span>Sort</span>
								<select
									value={sort}
									onChange={(event) =>
										setSort(event.target.value as SortOption)
									}
								>
									<option value="newest">Newest</option>
									<option value="price-asc">Price, low to high</option>
									<option value="price-desc">Price, high to low</option>
								</select>
							</label>
						</div>

						{filteredProducts.length > 0 ? (
							<div className="product-grid">
								{filteredProducts.map((product) => (
									<ProductCard key={product.slug} product={product} />
								))}
							</div>
						) : (
							<div className="no-results">
								<p>
									No pieces match these filters. Clear one filter to see more.
								</p>
								<button type="button" className="button" onClick={clearAll}>
									Clear all filters
								</button>
							</div>
						)}
					</div>
				</div>
			</section>
		</div>
	);
}
