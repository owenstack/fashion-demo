import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";
import {
	formatPrice,
	getProduct,
	type Product,
	type Size,
} from "#/data/products";

export type BagItem = {
	slug: string;
	size: Size;
	colour: string;
	quantity: number;
};

type BagContextValue = {
	items: BagItem[];
	count: number;
	subtotal: number;
	isOpen: boolean;
	addItem: (product: Product, size: Size, colour: string) => void;
	removeItem: (slug: string, size: Size, colour: string) => void;
	setQuantity: (
		slug: string,
		size: Size,
		colour: string,
		quantity: number,
	) => void;
	openBag: () => void;
	closeBag: () => void;
};

const STORAGE_KEY = "halden-bag-v1";

const BagContext = createContext<BagContextValue | null>(null);

const readStoredBag = (): BagItem[] => {
	if (typeof window === "undefined") return [];
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (!stored) return [];
		const parsed: unknown = JSON.parse(stored);
		if (!Array.isArray(parsed)) return [];
		return parsed.filter(
			(item): item is BagItem =>
				typeof item === "object" &&
				item !== null &&
				typeof item.slug === "string" &&
				typeof item.size === "string" &&
				typeof item.colour === "string" &&
				typeof item.quantity === "number" &&
				item.quantity > 0 &&
				Boolean(getProduct(item.slug)),
		);
	} catch {
		return [];
	}
};

export function BagProvider({ children }: { children: ReactNode }) {
	const [items, setItems] = useState<BagItem[]>(readStoredBag);
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		try {
			window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
		} catch {
			// The bag still works for this visit when storage is unavailable.
		}
	}, [items]);

	const addItem = useCallback(
		(product: Product, size: Size, colour: string) => {
			setItems((current) => {
				const existing = current.find(
					(item) =>
						item.slug === product.slug &&
						item.size === size &&
						item.colour === colour,
				);
				if (existing) {
					return current.map((item) =>
						item === existing
							? { ...item, quantity: Math.min(item.quantity + 1, 9) }
							: item,
					);
				}
				return [...current, { slug: product.slug, size, colour, quantity: 1 }];
			});
		},
		[],
	);

	const removeItem = useCallback((slug: string, size: Size, colour: string) => {
		setItems((current) =>
			current.filter(
				(item) =>
					!(item.slug === slug && item.size === size && item.colour === colour),
			),
		);
	}, []);

	const setQuantity = useCallback(
		(slug: string, size: Size, colour: string, quantity: number) => {
			if (quantity < 1) {
				removeItem(slug, size, colour);
				return;
			}
			setItems((current) =>
				current.map((item) =>
					item.slug === slug && item.size === size && item.colour === colour
						? { ...item, quantity: Math.min(quantity, 9) }
						: item,
				),
			);
		},
		[removeItem],
	);

	const openBag = useCallback(() => setIsOpen(true), []);
	const closeBag = useCallback(() => setIsOpen(false), []);

	const value = useMemo(() => {
		const count = items.reduce((total, item) => total + item.quantity, 0);
		const subtotal = items.reduce((total, item) => {
			const product = getProduct(item.slug);
			return total + (product ? product.price * item.quantity : 0);
		}, 0);
		return {
			items,
			count,
			subtotal,
			isOpen,
			addItem,
			removeItem,
			setQuantity,
			openBag,
			closeBag,
		};
	}, [items, isOpen, addItem, removeItem, setQuantity, openBag, closeBag]);

	return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
	const bag = useContext(BagContext);
	if (!bag) throw new Error("useBag must be used inside BagProvider");
	return bag;
}

export function itemProduct(item: BagItem) {
	return getProduct(item.slug);
}

export function itemPrice(item: BagItem) {
	const product = itemProduct(item);
	return product ? formatPrice(product.price * item.quantity) : "";
}
