export type Category =
	| "Outerwear"
	| "Shirting"
	| "Knitwear"
	| "Trousers"
	| "Accessories";

export type Fabric =
	| "Wool"
	| "Cotton"
	| "Linen"
	| "Lambswool"
	| "Flannel"
	| "Leather";

export type Size = "XS" | "S" | "M" | "L" | "XL" | "One size";

export type ClothColour = {
	name: string;
	token: string;
};

export type ProductImage = {
	src: string;
	alt: string;
};

export type Product = {
	slug: string;
	name: string;
	price: number;
	category: Category;
	fabric: Fabric;
	colours: ClothColour[];
	sizes: Size[];
	stock?: "Last few";
	description: string;
	composition: string;
	weight: string;
	mill: string;
	care: string;
	ageing: string;
	fit: string;
	images: ProductImage[];
};

export const SIZE_ORDER: Size[] = ["XS", "S", "M", "L", "XL", "One size"];

export const categories: Category[] = [
	"Outerwear",
	"Shirting",
	"Knitwear",
	"Trousers",
	"Accessories",
];

export const fabrics: Fabric[] = [
	"Wool",
	"Cotton",
	"Linen",
	"Lambswool",
	"Flannel",
	"Leather",
];

const unsplash = (id: string, width: number, height: number) =>
	`https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&fit=crop&q=80&auto=format`;

const PHOTOS = {
	fieldCoat: {
		id: "1544022613-e87ca75a784a",
		alt: "Woman in an olive field jacket, cream beanie and light jeans standing against a plain pale wall.",
	},
	leatherJacket: {
		id: "1487222477894-8943e31ef7b2",
		alt: "Man in a brown leather biker jacket and dark sunglasses on a city street.",
	},
	bomber: {
		id: "1591047139829-d91aecb6caea",
		alt: "Rust cotton bomber jacket hanging from a metal hanger against a pale blue wall.",
	},
	blueCoat: {
		id: "1539109136881-3be0616acf4b",
		alt: "Woman in a long blue coat and sunglasses standing in front of Milan Cathedral.",
	},
	shearling: {
		id: "1532332248682-206cc786359f",
		alt: "Man in a dark shearling jacket with a cream collar and sunglasses on a city street.",
	},
	blackCoat: {
		id: "1603189343302-e603f7add05a",
		alt: "Long black coat photographed against a plain white background, sleeves held open.",
	},
	whiteShirt: {
		id: "1603252109303-2751441dd157",
		alt: "White cotton shirt on a wooden hanger against a warm ochre wall.",
	},
	blueShirt: {
		id: "1596755094514-f87e34085b2c",
		alt: "Blue denim shirt with two chest pockets hanging on a hanger against a pale grey wall.",
	},
	whiteBlouse: {
		id: "1608234807905-4466023792f5",
		alt: "Woman in a white silk blouse with a black neck tie and black trousers.",
	},
	greyShirt: {
		id: "1601762603339-fd61e28b698a",
		alt: "Woman in a grey organic-cotton shirt with a soft collar, one hand at her brow.",
	},
	blackTee: {
		id: "1583743814966-8936f5b7be1a",
		alt: "Black cotton T-shirt with small white lettering hanging on a wooden hanger.",
	},
	blackTurtleneck: {
		id: "1564485377539-4af72d1f6a2f",
		alt: "Woman in a black turtleneck and dark coat standing against a brick wall.",
	},
	knitFlat: {
		id: "1556905055-8f358a7a47b2",
		alt: "Rust knit sweater, grey ribbed knit and blue jeans arranged flat with yellow tulips.",
	},
	knitRail: {
		id: "1558769132-cb1aea458c5e",
		alt: "Cream and oatmeal knitwear hanging in a row on a wooden rail.",
	},
	colourKnitRail: {
		id: "1578932750294-f5075e85f44a",
		alt: "Knitwear in rust, navy, cream and pink hanging closely on a rail.",
	},
	creamKnit: {
		id: "1574201635302-388dd92a4c3f",
		alt: "Woman in a cream cable-knit sweater holding the collar up, photographed against a white wall.",
	},
	orangeKnit: {
		id: "1609793784637-11fe1487937c",
		alt: "Woman in an orange lambswool sweater leaning against a wooden wall in warm light.",
	},
	manTrousers: {
		id: "1611619668988-9dd258b42ed3",
		alt: "Man in a white shirt and dark tailored trousers leaning against a stone wall.",
	},
	khakiTrousers: {
		id: "1473966968600-fa801b869a1a",
		alt: "Man in khaki trousers, a denim jacket and white trainers walking on a city street.",
	},
	rippedJeans: {
		id: "1541099649105-f69ad21f3246",
		alt: "Woman in ripped blue jeans and a black top walking outdoors.",
	},
	pinkJoggers: {
		id: "1594633312681-425c7b97ccd1",
		alt: "Pink cotton joggers photographed against a plain white background.",
	},
	bwTrousers: {
		id: "1595948465034-25c6e9ccbf9e",
		alt: "Black-and-white portrait of a woman in a fitted black top and dark jeans.",
	},
	greyShawl: {
		id: "1575897368738-aa5401c4af7d",
		alt: "Woman wrapped in a grey wool shawl against a dark background.",
	},
	greyCoatScarf: {
		id: "1587860815479-3f815fc74e58",
		alt: "Woman in a grey wool coat and soft grey scarf, looking toward the camera.",
	},
	flatLay: {
		id: "1479064555552-3ef4979f8908",
		alt: "Brown leather boots, a leather belt, watch, grey trousers and a white T-shirt arranged on a pale surface.",
	},
	denimShorts: {
		id: "1609361604309-e3d8260656e8",
		alt: "Woman in a black top and denim shorts sitting on a concrete ledge.",
	},
	beaniePile: {
		id: "1576871337632-b9aef4c17ab9",
		alt: "Pile of ribbed knit beanies in mustard, pink and olive on a stone surface.",
	},
	socksFlat: {
		id: "1505059152565-42971f574ade",
		alt: "Grey wool socks, a guitar and a notebook arranged on a white textured blanket.",
	},
	capTrail: {
		id: "1541514461-b53db968bd1e",
		alt: "Olive cotton cap resting on a woodland trail beside a pair of boots.",
	},
	knitTexture: {
		id: "1491245257527-395e9c480145",
		alt: "Close-up of a cream knitted fabric with a soft ribbed texture.",
	},
	yarnSpools: {
		id: "1574883140236-2e2cb0835792",
		alt: "Spools of cotton and wool thread in rust, brown and cream.",
	},
	sweaterFlat: {
		id: "1509201433847-56a1ced3a91f",
		alt: "Cream cable-knit sweater folded beside a mug, dried flowers and sewing tools.",
	},
	leatherDetail: {
		id: "1519120433933-22bc753101f3",
		alt: "Close-up of black leather with a single row of stitching.",
	},
	wideTrousers: {
		id: "1517445312882-bc9910d016b7",
		alt: "Woman in a pale blue shirt and cream wide-leg trousers standing in front of a hedge.",
	},
	greenTrousers: {
		id: "1620059705618-4fd799249c35",
		alt: "Woman in olive-green trousers and a grey top standing in a pale green room.",
	},
	shearlingWoman: {
		id: "1708972840848-9ee6e417bef3",
		alt: "Woman in a brown shearling jacket standing in front of green foliage.",
	},
	streetStyle: {
		id: "1629738643081-417fdbbd978d",
		alt: "Woman in a dark coat and black trousers walking on a city street.",
	},
	patternedSocks: {
		id: "1582966772680-860e372bb558",
		alt: "Pair of patterned wool socks in rust, cream and navy on a dark teal surface.",
	},
} as const;

type PhotoKey = keyof typeof PHOTOS;

const colour = (name: string, token: string): ClothColour => ({ name, token });

const apparelSizes: Size[] = ["XS", "S", "M", "L", "XL"];

type ProductInput = Omit<Product, "images">;

const productPhoto: Record<string, PhotoKey> = {
	"field-coat-in-loden-wool": "fieldCoat",
	"car-coat-in-charcoal-wool": "blackCoat",
	"chore-jacket-in-dry-cotton": "bomber",
	"quilted-overshirt-in-navy-wool": "shearling",
	"overshirt-in-loden-wool": "fieldCoat",
	"shirt-in-white-cotton-poplin": "whiteShirt",
	"shirt-in-faded-indigo-linen": "blueShirt",
	"shirt-in-ecru-cotton-twill": "whiteBlouse",
	"overshirt-in-grey-flannel": "greyShirt",
	"crew-knit-in-lambswool": "creamKnit",
	"cardigan-in-loden-lambswool": "knitRail",
	"roll-neck-in-charcoal-merino": "blackTurtleneck",
	"ribbed-crew-in-navy-wool": "colourKnitRail",
	"crew-knit-in-undyed-lambswool": "sweaterFlat",
	"straight-trouser-in-grey-flannel": "manTrousers",
	"pleated-trouser-in-charcoal-wool": "streetStyle",
	"wide-trouser-in-dry-cotton": "wideTrousers",
	"drawstring-trouser-in-olive-linen": "greenTrousers",
	"tailored-short-in-navy-cotton": "denimShorts",
	"wool-scarf-in-loden": "greyCoatScarf",
	"ribbed-beanie-in-charcoal-lambswool": "beaniePile",
	"leather-belt-in-tobacco": "flatLay",
	"canvas-cap-in-ecru-cotton": "capTrail",
	"wool-socks-in-grey": "socksFlat",
};

const galleryPool: Record<Category, PhotoKey[]> = {
	Outerwear: [
		"fieldCoat",
		"leatherJacket",
		"blackCoat",
		"shearling",
		"leatherDetail",
		"bomber",
	],
	Shirting: ["whiteShirt", "blueShirt", "whiteBlouse", "greyShirt", "blackTee"],
	Knitwear: [
		"creamKnit",
		"knitRail",
		"colourKnitRail",
		"blackTurtleneck",
		"sweaterFlat",
		"knitTexture",
		"knitFlat",
	],
	Trousers: [
		"manTrousers",
		"streetStyle",
		"wideTrousers",
		"greenTrousers",
		"denimShorts",
		"rippedJeans",
		"pinkJoggers",
		"khakiTrousers",
	],
	Accessories: [
		"greyCoatScarf",
		"beaniePile",
		"flatLay",
		"capTrail",
		"socksFlat",
		"greyShawl",
		"leatherDetail",
		"patternedSocks",
	],
};

const productImage = (key: PhotoKey): ProductImage => ({
	src: unsplash(PHOTOS[key].id, 1000, 1250),
	alt: PHOTOS[key].alt,
});

const withImages = (input: ProductInput): Product => {
	const main = productPhoto[input.slug];
	const keys = [
		main,
		...galleryPool[input.category].filter((key) => key !== main),
	].slice(0, 4);
	return {
		...input,
		images: keys.map(productImage),
	};
};

const categoryImage: Record<Category, PhotoKey> = {
	Outerwear: "leatherJacket",
	Shirting: "whiteShirt",
	Knitwear: "knitFlat",
	Trousers: "khakiTrousers",
	Accessories: "flatLay",
};

export const heroImage: ProductImage = {
	src: unsplash(PHOTOS.blueCoat.id, 1000, 1250),
	alt: PHOTOS.blueCoat.alt,
};

export const products: Product[] = [
	withImages({
		slug: "field-coat-in-loden-wool",
		name: "Field coat in loden wool",
		price: 395,
		category: "Outerwear",
		fabric: "Wool",
		colours: [
			colour("Loden", "--cloth-loden"),
			colour("Charcoal", "--cloth-charcoal"),
		],
		sizes: apparelSizes,
		description:
			"A weather-ready coat cut with room for a knit beneath. Four patch pockets, a two-way zip, and a storm placket that stays flat when closed.",
		composition: "100% loden wool",
		weight: "620 gsm",
		mill: "Steiner Mill, Tyrol",
		care: "Dry clean sparingly. Brush after wear and steam out creases.",
		ageing:
			"The dense felting softens at the elbows and cuffs. The surface stays dry in light rain.",
		fit: "Relaxed through the body. Model is 6'1\" and wears a size M.",
	}),
	withImages({
		slug: "car-coat-in-charcoal-wool",
		name: "Car coat in charcoal wool",
		price: 465,
		category: "Outerwear",
		fabric: "Wool",
		colours: [
			colour("Charcoal", "--cloth-charcoal"),
			colour("Navy", "--cloth-navy"),
		],
		sizes: apparelSizes,
		stock: "Last few",
		description:
			"A clean single-breasted coat in a double-faced cloth. The collar sits close, the shoulders stay soft, and the pockets are set into the seam.",
		composition: "100% double-faced wool",
		weight: "540 gsm",
		mill: "Lanificio Paoletti, Veneto",
		care: "Dry clean only. Air between wears.",
		ageing:
			"The face lifts slightly at the lapel roll. The body keeps its line; the cloth does not bag at the pockets.",
		fit: "Straight through the body. Model is 5'11\" and wears a size M.",
	}),
	withImages({
		slug: "chore-jacket-in-dry-cotton",
		name: "Chore jacket in dry cotton",
		price: 245,
		category: "Outerwear",
		fabric: "Cotton",
		colours: [colour("Ecru", "--cloth-ecru"), colour("Olive", "--cloth-olive")],
		sizes: apparelSizes,
		description:
			"A three-pocket work jacket with a straight hem. Cut from a dry canvas that starts with some body and settles after a few wears.",
		composition: "100% dry cotton canvas",
		weight: "310 gsm",
		mill: "Kuroki Mill, Okayama",
		care: "Machine wash cold. Line dry. Warm iron if needed.",
		ageing:
			"Softens at the elbows and fades a shade at the seams with each wash.",
		fit: "Easy through the chest. Model is 6'0\" and wears a size L.",
	}),
	withImages({
		slug: "quilted-overshirt-in-navy-wool",
		name: "Quilted overshirt in navy wool",
		price: 285,
		category: "Outerwear",
		fabric: "Wool",
		colours: [colour("Navy", "--cloth-navy"), colour("Loden", "--cloth-loden")],
		sizes: apparelSizes,
		description:
			"A light layer for the space between seasons. Quilted in a fine diamond, with a wool face and a cotton lining that slides over a shirt.",
		composition: "100% wool shell, cotton lining",
		weight: "410 gsm",
		mill: "Steiner Mill, Tyrol",
		care: "Dry clean only. Store on a wide hanger.",
		ageing:
			"The quilt settles around the shoulders and the wool face blooms slightly.",
		fit: "Slim through the body, made to layer. Model is 5'10\" and wears a size S.",
	}),
	withImages({
		slug: "overshirt-in-loden-wool",
		name: "Overshirt in loden wool",
		price: 185,
		category: "Shirting",
		fabric: "Wool",
		colours: [
			colour("Loden", "--cloth-loden"),
			colour("Charcoal", "--cloth-charcoal"),
			colour("Ecru", "--cloth-ecru"),
		],
		sizes: apparelSizes,
		stock: "Last few",
		description:
			"Our house overshirt: a flat collar, two chest pockets, and a straight hem. Warm enough for a shirt, light enough to wear under a coat.",
		composition: "100% loden wool",
		weight: "430 gsm",
		mill: "Steiner Mill, Tyrol",
		care: "Dry clean sparingly. Brush and air between wears.",
		ageing:
			"The collar and cuffs soften first. The loden lightens faintly where the elbows bend.",
		fit: "Regular through the body. Model is 6'0\" and wears a size M.",
	}),
	withImages({
		slug: "shirt-in-white-cotton-poplin",
		name: "Shirt in white cotton poplin",
		price: 145,
		category: "Shirting",
		fabric: "Cotton",
		colours: [colour("Chalk", "--cloth-chalk"), colour("Ecru", "--cloth-ecru")],
		sizes: apparelSizes,
		description:
			"A shirt with a low collar and a clean placket. The poplin is crisp enough to hold a line, but not stiff against the neck.",
		composition: "100% long-staple cotton",
		weight: "120 gsm",
		mill: "Toyoshima Mill, Japan",
		care: "Machine wash cold. Line dry. Press while slightly damp.",
		ageing:
			"The poplin loses its surface crispness after a few washes and becomes more comfortable at the collar.",
		fit: "Regular through the chest. Model is 5'9\" and wears a size S.",
	}),
	withImages({
		slug: "shirt-in-faded-indigo-linen",
		name: "Shirt in faded indigo linen",
		price: 165,
		category: "Shirting",
		fabric: "Linen",
		colours: [
			colour("Indigo", "--cloth-indigo"),
			colour("Chalk", "--cloth-chalk"),
		],
		sizes: apparelSizes,
		description:
			"A soft-collared linen shirt with a single patch pocket. The weave is open enough for warm rooms and still holds its shape after washing.",
		composition: "100% European flax linen",
		weight: "165 gsm",
		mill: "Libeco, Belgium",
		care: "Machine wash cold. Line dry. Do not bleach.",
		ageing:
			"Softens quickly and loses a little indigo at the fold. The weave becomes visible with wear.",
		fit: "Relaxed through the body. Model is 5'11\" and wears a size M.",
	}),
	withImages({
		slug: "shirt-in-ecru-cotton-twill",
		name: "Shirt in ecru cotton twill",
		price: 150,
		category: "Shirting",
		fabric: "Cotton",
		colours: [colour("Ecru", "--cloth-ecru"), colour("Olive", "--cloth-olive")],
		sizes: apparelSizes,
		description:
			"A quiet twill shirt with a slightly longer point collar. The cloth has a dry hand and enough weight to sit well under an overshirt.",
		composition: "100% cotton twill",
		weight: "185 gsm",
		mill: "Kuroki Mill, Okayama",
		care: "Machine wash cold with like colours. Line dry.",
		ageing:
			"The twill softens at the placket and cuffs, keeping its structure through the body.",
		fit: "Regular through the body. Model is 6'1\" and wears a size M.",
	}),
	withImages({
		slug: "overshirt-in-grey-flannel",
		name: "Overshirt in grey flannel",
		price: 195,
		category: "Shirting",
		fabric: "Flannel",
		colours: [
			colour("Grey flannel", "--cloth-flannel"),
			colour("Charcoal", "--cloth-charcoal"),
		],
		sizes: apparelSizes,
		description:
			"An overshirt with a brushed face and a soft construction. The hem is straight, the pockets are large enough for a phone, and the buttons are corozo.",
		composition: "100% brushed wool flannel",
		weight: "360 gsm",
		mill: "Vitale Barberis Canonico, Biella",
		care: "Dry clean only. Brush with the nap.",
		ageing: "The nap presses flat at the forearms and re-lofts after brushing.",
		fit: "Relaxed through the chest. Model is 5'10\" and wears a size M.",
	}),
	withImages({
		slug: "crew-knit-in-lambswool",
		name: "Crew knit in lambswool",
		price: 175,
		category: "Knitwear",
		fabric: "Lambswool",
		colours: [
			colour("Oatmeal", "--cloth-oatmeal"),
			colour("Ecru", "--cloth-ecru"),
			colour("Loden", "--cloth-loden"),
		],
		sizes: apparelSizes,
		description:
			"A crew neck with a neat shoulder and a ribbed hem that holds. Knitted in a mid-weight lambswool that works alone or under a coat.",
		composition: "100% British lambswool",
		weight: "280 gsm",
		mill: "Hawick Knitwear, Scotland",
		care: "Hand wash cold. Dry flat. Do not tumble dry.",
		ageing: "The surface develops a soft halo at the cuffs and under the arms.",
		fit: "Regular through the body. Model is 6'0\" and wears a size M.",
	}),
	withImages({
		slug: "cardigan-in-loden-lambswool",
		name: "Cardigan in loden lambswool",
		price: 195,
		category: "Knitwear",
		fabric: "Lambswool",
		colours: [
			colour("Loden", "--cloth-loden"),
			colour("Oatmeal", "--cloth-oatmeal"),
		],
		sizes: apparelSizes,
		stock: "Last few",
		description:
			"A five-button cardigan with a straight body and ribbed edges. Wear it closed as a layer or open over a shirt.",
		composition: "100% lambswool",
		weight: "320 gsm",
		mill: "Hawick Knitwear, Scotland",
		care: "Hand wash cold. Dry flat.",
		ageing:
			"The button placket softens and the rib at the hem relaxes a little with wear.",
		fit: "Easy through the body. Model is 5'11\" and wears a size M.",
	}),
	withImages({
		slug: "roll-neck-in-charcoal-merino",
		name: "Roll neck in charcoal merino",
		price: 165,
		category: "Knitwear",
		fabric: "Wool",
		colours: [
			colour("Charcoal", "--cloth-charcoal"),
			colour("Navy", "--cloth-navy"),
			colour("Black", "--cloth-black"),
		],
		sizes: apparelSizes,
		description:
			"A fine-gauge roll neck with a collar that stands without gripping. The merino is soft enough to wear against skin.",
		composition: "100% extra-fine merino",
		weight: "250 gsm",
		mill: "Zegna Baruffa, Biella",
		care: "Hand wash cold. Dry flat.",
		ageing:
			"Holds its shape through the collar; light pilling appears under the arms and can be combed away.",
		fit: "Slim through the body. Model is 5'9\" and wears a size S.",
	}),
	withImages({
		slug: "ribbed-crew-in-navy-wool",
		name: "Ribbed crew in navy wool",
		price: 185,
		category: "Knitwear",
		fabric: "Wool",
		colours: [
			colour("Navy", "--cloth-navy"),
			colour("Charcoal", "--cloth-charcoal"),
		],
		sizes: apparelSizes,
		description:
			"A ribbed crew with a slightly heavier hand and a clean neckline. The rib runs through the body and sleeves to keep the line close.",
		composition: "100% merino wool",
		weight: "300 gsm",
		mill: "Zegna Baruffa, Biella",
		care: "Hand wash cold. Dry flat.",
		ageing:
			"The rib springs back after washing. The navy gains a slight bloom at the surface.",
		fit: "Regular through the body. Model is 6'0\" and wears a size M.",
	}),
	withImages({
		slug: "crew-knit-in-undyed-lambswool",
		name: "Crew knit in undyed lambswool",
		price: 175,
		category: "Knitwear",
		fabric: "Lambswool",
		colours: [
			colour("Ecru", "--cloth-ecru"),
			colour("Oatmeal", "--cloth-oatmeal"),
		],
		sizes: apparelSizes,
		description:
			"A crew neck in undyed yarn, with the natural variation of the fleece left visible. No two pieces sit quite the same.",
		composition: "100% undyed lambswool",
		weight: "300 gsm",
		mill: "Hawick Knitwear, Scotland",
		care: "Hand wash cold. Dry flat, away from direct sun.",
		ageing:
			"Deepens slightly in colour with wear and develops a soft halo at the edges.",
		fit: "Regular through the body. Model is 5'10\" and wears a size M.",
	}),
	withImages({
		slug: "straight-trouser-in-grey-flannel",
		name: "Straight trouser in grey flannel",
		price: 185,
		category: "Trousers",
		fabric: "Flannel",
		colours: [
			colour("Grey flannel", "--cloth-flannel"),
			colour("Charcoal", "--cloth-charcoal"),
		],
		sizes: apparelSizes,
		stock: "Last few",
		description:
			"A straight-leg trouser with a clean waistband and a single forward pleat. Cut to break once over a shoe and hold its crease.",
		composition: "100% wool flannel",
		weight: "380 gsm",
		mill: "Vitale Barberis Canonico, Biella",
		care: "Dry clean. Press with a cloth between the iron and the nap.",
		ageing:
			"The crease sharpens with pressing; the flannel softens at the seat and knees.",
		fit: "Straight through the leg. Model is 6'0\" and wears a size M.",
	}),
	withImages({
		slug: "pleated-trouser-in-charcoal-wool",
		name: "Pleated trouser in charcoal wool",
		price: 195,
		category: "Trousers",
		fabric: "Wool",
		colours: [
			colour("Charcoal", "--cloth-charcoal"),
			colour("Navy", "--cloth-navy"),
		],
		sizes: apparelSizes,
		description:
			"A single-pleat trouser with a wide leg and a mid rise. The cloth is a light tropical wool that keeps a clean line in warm rooms.",
		composition: "100% tropical wool",
		weight: "260 gsm",
		mill: "Marzotto, Valdagno",
		care: "Dry clean. Hang on the crease between wears.",
		ageing: "The pleat holds, while the waistband softens against the body.",
		fit: "Wide through the leg. Model is 5'11\" and wears a size M.",
	}),
	withImages({
		slug: "wide-trouser-in-dry-cotton",
		name: "Wide trouser in dry cotton",
		price: 165,
		category: "Trousers",
		fabric: "Cotton",
		colours: [colour("Ecru", "--cloth-ecru"), colour("Olive", "--cloth-olive")],
		sizes: apparelSizes,
		description:
			"A wide-leg trouser with an elastic back waist and a flat front. The cotton has enough weight to fall straight without pressing.",
		composition: "100% dry cotton",
		weight: "290 gsm",
		mill: "Kuroki Mill, Okayama",
		care: "Machine wash cold. Line dry.",
		ageing: "Softens through the seat and fades a little at the hem.",
		fit: "Wide through the leg. Model is 5'10\" and wears a size S.",
	}),
	withImages({
		slug: "drawstring-trouser-in-olive-linen",
		name: "Drawstring trouser in olive linen",
		price: 155,
		category: "Trousers",
		fabric: "Linen",
		colours: [colour("Olive", "--cloth-olive"), colour("Ecru", "--cloth-ecru")],
		sizes: apparelSizes,
		description:
			"A relaxed linen trouser with a drawstring waist and two side pockets. Meant for warm days and long walks home.",
		composition: "100% linen",
		weight: "230 gsm",
		mill: "Libeco, Belgium",
		care: "Machine wash cold. Line dry. Creases are part of the cloth.",
		ageing:
			"The linen breaks in at the knees and becomes softer with every wash.",
		fit: "Relaxed through the leg. Model is 6'1\" and wears a size L.",
	}),
	withImages({
		slug: "tailored-short-in-navy-cotton",
		name: "Tailored short in navy cotton",
		price: 135,
		category: "Trousers",
		fabric: "Cotton",
		colours: [colour("Navy", "--cloth-navy"), colour("Ecru", "--cloth-ecru")],
		sizes: apparelSizes,
		description:
			"A clean short with a tailored waist and a hem that sits just above the knee. Cut from the same cotton twill as our overshirts.",
		composition: "100% cotton twill",
		weight: "210 gsm",
		mill: "Kuroki Mill, Okayama",
		care: "Machine wash cold. Line dry.",
		ageing:
			"The twill softens at the seat and creases lightly behind the knee.",
		fit: "Regular through the leg. Model is 5'11\" and wears a size M.",
	}),
	withImages({
		slug: "wool-scarf-in-loden",
		name: "Wool scarf in loden",
		price: 95,
		category: "Accessories",
		fabric: "Lambswool",
		colours: [
			colour("Loden", "--cloth-loden"),
			colour("Charcoal", "--cloth-charcoal"),
		],
		sizes: ["One size"],
		description:
			"A wide scarf woven in a soft lambswool twill. Long enough to wrap once, narrow enough to sit inside a coat collar.",
		composition: "100% lambswool",
		weight: "340 gsm",
		mill: "Hawick Knitwear, Scotland",
		care: "Hand wash cold. Dry flat.",
		ageing: "The cut ends soften and the surface develops a light halo.",
		fit: "One size. Measures 200 × 32 cm.",
	}),
	withImages({
		slug: "ribbed-beanie-in-charcoal-lambswool",
		name: "Ribbed beanie in charcoal lambswool",
		price: 65,
		category: "Accessories",
		fabric: "Lambswool",
		colours: [
			colour("Charcoal", "--cloth-charcoal"),
			colour("Loden", "--cloth-loden"),
		],
		sizes: ["One size"],
		description:
			"A close-fitting beanie with a deep rib and a folded cuff. Knitted in the same lambswool as our crew necks.",
		composition: "100% lambswool",
		weight: "300 gsm",
		mill: "Hawick Knitwear, Scotland",
		care: "Hand wash cold. Dry flat.",
		ageing:
			"The rib relaxes slightly after the first wear and returns after washing.",
		fit: "One size. Fits 54–60 cm.",
	}),
	withImages({
		slug: "leather-belt-in-tobacco",
		name: "Leather belt in tobacco",
		price: 110,
		category: "Accessories",
		fabric: "Leather",
		colours: [
			colour("Tobacco", "--cloth-tobacco"),
			colour("Black", "--cloth-black"),
		],
		sizes: ["One size"],
		description:
			"A narrow belt with a solid brass buckle and five holes. Cut from vegetable-tanned leather that takes on the shape of the wearer.",
		composition: "Vegetable-tanned calf leather",
		weight: "3.5 mm",
		mill: "Tärnsjö Garveri, Sweden",
		care: "Wipe with a damp cloth. Condition lightly once a year.",
		ageing:
			"Darkens at the buckle and the fold, and takes a clean curve around the waist.",
		fit: "One size, cut to fit. Measures 95 cm to the middle hole.",
	}),
	withImages({
		slug: "canvas-cap-in-ecru-cotton",
		name: "Canvas cap in ecru cotton",
		price: 55,
		category: "Accessories",
		fabric: "Cotton",
		colours: [colour("Ecru", "--cloth-ecru"), colour("Olive", "--cloth-olive")],
		sizes: ["One size"],
		description:
			"A six-panel cap with a soft brim and a brass adjuster. The canvas is the same dry cotton used for our chore jackets.",
		composition: "100% organic cotton canvas",
		weight: "280 gsm",
		mill: "Kuroki Mill, Okayama",
		care: "Spot clean. Air dry.",
		ageing:
			"The brim takes the shape of the brow and the crown fades along the seams.",
		fit: "One size. Adjustable 55–61 cm.",
	}),
	withImages({
		slug: "wool-socks-in-grey",
		name: "Wool socks in grey",
		price: 28,
		category: "Accessories",
		fabric: "Wool",
		colours: [
			colour("Grey flannel", "--cloth-flannel"),
			colour("Charcoal", "--cloth-charcoal"),
		],
		sizes: ["One size"],
		description:
			"A plain ribbed sock in a wool blend, with a reinforced heel and a soft toe seam. Sold as a pair.",
		composition: "80% wool, 20% recycled nylon",
		weight: "220 gsm",
		mill: "Hawick Knitwear, Scotland",
		care: "Machine wash cool. Line dry.",
		ageing: "The sole felts slightly and becomes warmer with wear.",
		fit: "One size. Fits 39–45.",
	}),
];

export const getProduct = (slug: string) =>
	products.find((product) => product.slug === slug);

export const formatPrice = (price: number) => `$${price}`;

export const homeCategories = categories.map((category) => ({
	name: category,
	count: products.filter((product) => product.category === category).length,
	image: unsplash(PHOTOS[categoryImage[category]].id, 1500, 1000),
	alt: PHOTOS[categoryImage[category]].alt,
}));

export const featuredSlugs = [
	"overshirt-in-loden-wool",
	"straight-trouser-in-grey-flannel",
	"crew-knit-in-lambswool",
	"car-coat-in-charcoal-wool",
	"shirt-in-faded-indigo-linen",
];

export const featuredProducts = featuredSlugs
	.map((slug) => getProduct(slug))
	.filter((product): product is Product => Boolean(product));
