import dishDoughnuts from '#lib/assets/images/dish-doughnuts.webp';
import dishEfo from '#lib/assets/images/dish-efo.webp';
import dishFruit from '#lib/assets/images/dish-fruit.webp';
import dishJollof from '#lib/assets/images/dish-jollof.webp';
import dishKunun from '#lib/assets/images/dish-kunun.webp';
import dishMasa from '#lib/assets/images/dish-masa.webp';
import dishMeatpie from '#lib/assets/images/dish-meatpie.webp';
import dishMoimoi from '#lib/assets/images/dish-moimoi.webp';
import dishPorridge from '#lib/assets/images/dish-porridge.webp';
import dishPuffpuff from '#lib/assets/images/dish-puffpuff.webp';
import dishRizga from '#lib/assets/images/dish-rizga.webp';
import dishSamosa from '#lib/assets/images/dish-samosa.webp';
import dishSnacks from '#lib/assets/images/dish-snacks.webp';
import dishSoup from '#lib/assets/images/dish-soup.webp';
import dishSpaghetti from '#lib/assets/images/dish-spaghetti.webp';
import dishSpringrolls from '#lib/assets/images/dish-springrolls.webp';
import dishSwallow from '#lib/assets/images/dish-swallow.webp';
import dishZobo from '#lib/assets/images/dish-zobo.webp';

export const WHATSAPP_NUMBER = '2349029104392';
export const DEFAULT_WHATSAPP_MESSAGE =
	"Hello Tokkits Bites! I'd like to place an order.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`;

export const PHONE_DISPLAY = '0702 520 4530';
export const PHONE_HREF = 'tel:+2347025204530';
export const WHATSAPP_DISPLAY = '0902 910 4392';

export type Category = 'Meals' | 'Snacks' | 'Drinks';

export interface MenuItem {
	id: string;
	category: Category;
	name: string;
	description: string;
	price: string;
	priceValue: number;
	tag: string;
	image: string;
}

export function formatNaira(amount: number): string {
	return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppUrl(message: string): string {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const dishPhotos = {
	efo: dishEfo,
	jollof: dishJollof,
	masa: dishMasa,
	snacks: dishSnacks,
	swallow: dishSwallow,
	zobo: dishZobo
};

export const categories: { name: Category; index: string }[] = [
	{ name: 'Meals', index: '01' },
	{ name: 'Snacks', index: '02' },
	{ name: 'Drinks', index: '03' }
];

export const menuItems: MenuItem[] = [
	{
		id: 'assorted-rice',
		category: 'Meals',
		name: 'Assorted Rice',
		description: 'Your choice of richly seasoned rice, served with plantain and protein.',
		price: '₦3,500',
		priceValue: 3500,
		tag: 'House favourite',
		image: dishJollof
	},
	{
		id: 'spaghetti-special',
		category: 'Meals',
		name: 'Spaghetti Special',
		description: 'Richly seasoned spaghetti tossed with vegetables and served with plantain.',
		price: '₦3,000',
		priceValue: 3000,
		tag: 'Full plate',
		image: dishSpaghetti
	},
	{
		id: 'swallow-soup',
		category: 'Meals',
		name: 'Swallow & Soup',
		description: 'Your choice of swallow paired with a warm, deeply flavoured homemade soup.',
		price: '₦3,800',
		priceValue: 3800,
		tag: 'Soul food',
		image: dishSoup
	},
	{
		id: 'pounded-yam',
		category: 'Meals',
		name: 'Pounded Yam',
		description: 'Smooth, stretchy pounded yam with a generous bowl of your chosen soup.',
		price: '₦4,000',
		priceValue: 4000,
		tag: 'Very filling',
		image: dishSwallow
	},
	{
		id: 'masa',
		category: 'Meals',
		name: 'Masa',
		description: 'Soft, lightly crisp rice cakes served warm with our signature spice blend.',
		price: '₦1,800',
		priceValue: 1800,
		tag: 'Northern classic',
		image: dishMasa
	},
	{
		id: 'warm-porridge',
		category: 'Meals',
		name: 'Warm Porridge',
		description: 'A comforting, hearty bowl cooked slowly with bold homestyle flavour.',
		price: '₦2,500',
		priceValue: 2500,
		tag: 'Comfort bowl',
		image: dishPorridge
	},
	{
		id: 'rizga',
		category: 'Meals',
		name: 'Rizga',
		description: 'A satisfying local favourite, lovingly prepared and served fresh.',
		price: '₦2,500',
		priceValue: 2500,
		tag: 'Local favourite',
		image: dishRizga
	},
	{
		id: 'moi-moi',
		category: 'Meals',
		name: 'Moi Moi',
		description: 'Steamed bean pudding, soft and savoury with a rich peppery finish.',
		price: '₦1,200',
		priceValue: 1200,
		tag: 'Freshly steamed',
		image: dishMoimoi
	},
	{
		id: 'doughnuts',
		category: 'Snacks',
		name: 'Doughnuts',
		description: 'Soft, golden and freshly fried. Perfect for sharing—or keeping to yourself.',
		price: '₦1,500',
		priceValue: 1500,
		tag: '6 pieces',
		image: dishDoughnuts
	},
	{
		id: 'puff-puff',
		category: 'Snacks',
		name: 'Puff Puff',
		description: 'Little golden bites with a soft, fluffy middle and just the right sweetness.',
		price: '₦1,000',
		priceValue: 1000,
		tag: '10 pieces',
		image: dishPuffpuff
	},
	{
		id: 'meat-pies',
		category: 'Snacks',
		name: 'Meat Pies',
		description: 'Buttery pastry packed with a warm, savoury meat and vegetable filling.',
		price: '₦1,200',
		priceValue: 1200,
		tag: 'Per piece',
		image: dishMeatpie
	},
	{
		id: 'spring-rolls',
		category: 'Snacks',
		name: 'Spring Rolls',
		description: 'Thin, shatteringly crisp rolls filled with a colourful savoury mix.',
		price: '₦1,500',
		priceValue: 1500,
		tag: '6 pieces',
		image: dishSpringrolls
	},
	{
		id: 'samosa',
		category: 'Snacks',
		name: 'Samosa',
		description: 'Crisp golden parcels, generously filled and served piping hot.',
		price: '₦1,500',
		priceValue: 1500,
		tag: '6 pieces',
		image: dishSamosa
	},
	{
		id: 'chilled-zobo',
		category: 'Drinks',
		name: 'Chilled Zobo',
		description: 'A bold, refreshing hibiscus drink brewed with our own blend of spices.',
		price: '₦1,000',
		priceValue: 1000,
		tag: '50cl bottle',
		image: dishZobo
	},
	{
		id: 'fruit-drinks',
		category: 'Drinks',
		name: 'Fruit Drinks',
		description: 'Bright, fruity and served ice cold for the perfect refreshing sip.',
		price: '₦1,200',
		priceValue: 1200,
		tag: 'Fresh & chilled',
		image: dishFruit
	},
	{
		id: 'kunun-zaki',
		category: 'Drinks',
		name: 'Kunun Zaki',
		description: 'Creamy traditional millet drink, gently spiced and deeply refreshing.',
		price: '₦1,000',
		priceValue: 1000,
		tag: '50cl bottle',
		image: dishKunun
	}
];

export const menuById = new Map(menuItems.map((item) => [item.id, item]));
