import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Media } from "#/components/Media";
import { Newsletter } from "#/components/Newsletter";
import { ProductCard } from "#/components/ProductCard";
import {
	type Category,
	featuredProducts,
	heroImage,
	homeCategories,
} from "#/data/products";

export const Route = createFileRoute("/")({
	component: Home,
});

type CategoryEntry = (typeof homeCategories)[number];

const journalEntries = [
	{
		date: "12 November 2026",
		dateTime: "2026-11-12",
		title: "A week at the mill",
		summary:
			"Notes from Steiner's finishing floor, where the loden is felted with hot water and pressure.",
	},
	{
		date: "28 October 2026",
		dateTime: "2026-10-28",
		title: "Why we keep a single pleat",
		summary:
			"On line and movement, and the trouser shape we return to every season.",
	},
	{
		date: "9 October 2026",
		dateTime: "2026-10-09",
		title: "The undyed lot",
		summary:
			"A small run of lambswool left the colour of the fleece, with all of its variation.",
	},
];

const fabricNotes = [
	{
		name: "Loden wool",
		composition: "100% Austrian loden wool",
		weight: "620 gsm",
		mill: "Steiner Mill, Tyrol",
		ageing:
			"Softens at the elbow and cuff. The felted surface stays dry in light rain.",
	},
	{
		name: "Dry cotton",
		composition: "100% long-staple cotton",
		weight: "240 gsm",
		mill: "Kuroki Mill, Okayama",
		ageing:
			"Starts crisp, then relaxes at the placket and seams after a few washes.",
	},
	{
		name: "Lambswool",
		composition: "100% British lambswool",
		weight: "280 gsm",
		mill: "Hawick Knitwear, Scotland",
		ageing:
			"Develops a fine halo at the cuffs. The rib springs back after washing.",
	},
];

function Home() {
	const [activeCategory, setActiveCategory] = useState<CategoryEntry>(
		homeCategories[0],
	);
	const [previousCategory, setPreviousCategory] =
		useState<CategoryEntry | null>(null);
	const fadeTimer = useRef<number | undefined>(undefined);

	const swapCategory = (next: CategoryEntry) => {
		if (next.name === activeCategory.name) return;
		setPreviousCategory(activeCategory);
		setActiveCategory(next);
		window.clearTimeout(fadeTimer.current);
		fadeTimer.current = window.setTimeout(() => {
			setPreviousCategory(null);
		}, 240);
	};

	useEffect(() => {
		return () => window.clearTimeout(fadeTimer.current);
	}, []);

	return (
		<div className="home">
			<section className="hero" aria-labelledby="hero-title">
				<div className="container">
					<div className="hero-grid">
						<div className="hero-copy">
							<p className="hero-sub">
								Tailored essentials in wool, linen and cotton, cut in small
								runs.
							</p>
							<h1 id="hero-title" className="hero-title">
								Clothes made to be worn for years.
							</h1>
							<Link to="/collection" className="button">
								Shop new arrivals
							</Link>
						</div>
						<Media
							src={heroImage.src}
							alt={heroImage.alt}
							className="hero-media"
							priority
						/>
					</div>
				</div>
				<div className="hero-wordmark-wrap" aria-hidden="true">
					<div className="hero-wordmark">Halden</div>
				</div>
			</section>

			<section
				id="collections"
				className="section category-index"
				aria-labelledby="collections-title"
			>
				<div className="container">
					<h2 id="collections-title" className="visually-hidden">
						Collections
					</h2>
					<div className="category-grid">
						<ul className="category-list">
							{homeCategories.map((category) => (
								<li key={category.name}>
									<Link
										to="/collection"
										search={{ category: category.name as Category }}
										className="category-row"
										onMouseEnter={() => swapCategory(category)}
										onFocus={() => swapCategory(category)}
									>
										<span className="category-row__name">{category.name}</span>
										<Media
											src={category.image}
											alt={category.alt}
											width={1500}
											height={1000}
											className="category-row__thumb"
										/>
									</Link>
								</li>
							))}
						</ul>
						<div className="category-panel">
							{previousCategory ? (
								<Media
									src={previousCategory.image}
									alt=""
									width={1500}
									height={1000}
									className="category-panel__image is-outgoing"
								/>
							) : null}
							<Media
								key={activeCategory.name}
								src={activeCategory.image}
								alt={activeCategory.alt}
								width={1500}
								height={1000}
								className={`category-panel__image is-incoming${
									previousCategory ? " is-animated" : ""
								}`}
							/>
						</div>
					</div>
				</div>
			</section>

			<section className="section featured" aria-labelledby="featured-title">
				<div className="container">
					<div className="section-head">
						<h2 id="featured-title" className="section-title">
							Five pieces from the current run
						</h2>
						<Link to="/collection" className="text-link">
							Shop all pieces
						</Link>
					</div>
					<div className="featured-grid">
						{featuredProducts.map((product, index) => (
							<ProductCard
								key={product.slug}
								product={product}
								className={index === 0 ? "product-card--large" : ""}
							/>
						))}
					</div>
				</div>
			</section>

			<section
				id="cloth"
				className="cloth-section"
				aria-labelledby="cloth-title"
			>
				<div className="container cloth-grid">
					<div className="cloth-heading">
						<h2 id="cloth-title" className="section-title section-title--light">
							The cloth
						</h2>
						<p>
							We work with a short list of mills and a narrow range of natural
							fibres. These are the three we return to most.
						</p>
					</div>
					<div className="fabric-grid">
						{fabricNotes.map((fabric) => (
							<article key={fabric.name} className="fabric">
								<h3>{fabric.name}</h3>
								<dl>
									<div>
										<dt>Composition</dt>
										<dd>{fabric.composition}</dd>
									</div>
									<div>
										<dt>Weight</dt>
										<dd>{fabric.weight}</dd>
									</div>
									<div>
										<dt>Woven at</dt>
										<dd>{fabric.mill}</dd>
									</div>
									<div>
										<dt>How it ages</dt>
										<dd>{fabric.ageing}</dd>
									</div>
								</dl>
							</article>
						))}
					</div>
				</div>
			</section>

			<section
				id="notes"
				className="section notes"
				aria-labelledby="notes-title"
			>
				<div className="container">
					<h2 id="notes-title" className="section-title">
						Notes from the workroom
					</h2>
					<ul className="notes-list">
						{journalEntries.map((entry) => (
							<li key={entry.title} className="note">
								<time dateTime={entry.dateTime}>{entry.date}</time>
								<h3>{entry.title}</h3>
								<p>{entry.summary}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<Newsletter />
		</div>
	);
}
