import {
	DEFAULT_WHATSAPP_MESSAGE,
	buildWhatsAppUrl,
	formatNaira,
	menuById,
	type MenuItem
} from '#lib/data/menu.js';

export interface OrderLine {
	item: MenuItem;
	quantity: number;
}

class OrderState {
	quantities = $state<Record<string, number>>({});
	deliveryArea = $state('Bokkos (PLASU)');
	note = $state('');
	drawerOpen = $state(false);

	lines = $derived.by<OrderLine[]>(() => {
		const list: OrderLine[] = [];
		for (const [id, quantity] of Object.entries(this.quantities)) {
			if (quantity <= 0) continue;
			const item = menuById.get(id);
			if (item) list.push({ item, quantity });
		}
		return list;
	});

	totalItems = $derived(this.lines.reduce((sum, l) => sum + l.quantity, 0));

	totalAmount = $derived(
		this.lines.reduce((sum, l) => sum + l.item.priceValue * l.quantity, 0)
	);

	whatsappMessage = $derived.by(() => {
		if (this.lines.length === 0) return DEFAULT_WHATSAPP_MESSAGE;

		const itemLines = this.lines
			.map(
				({ item, quantity }) =>
					`• ${quantity}x ${item.name} (${item.price}) — ${formatNaira(item.priceValue * quantity)}`
			)
			.join('\n');

		const parts = [
			"Hello Tokkits Bites! I'd like to place an order:",
			'',
			itemLines,
			'',
			`Estimated total: ${formatNaira(this.totalAmount)}`,
			`Delivery area: ${this.deliveryArea}`
		];

		const trimmedNote = this.note.trim();
		if (trimmedNote) parts.push(`Note: ${trimmedNote}`);

		return parts.join('\n');
	});

	whatsappUrl = $derived(buildWhatsAppUrl(this.whatsappMessage));

	qty(id: string): number {
		return this.quantities[id] ?? 0;
	}

	add(id: string) {
		this.quantities = { ...this.quantities, [id]: (this.quantities[id] ?? 0) + 1 };
	}

	decrement(id: string) {
		const next = (this.quantities[id] ?? 0) - 1;
		if (next <= 0) {
			const copy = { ...this.quantities };
			delete copy[id];
			this.quantities = copy;
		} else {
			this.quantities = { ...this.quantities, [id]: next };
		}
	}

	clear() {
		this.quantities = {};
		this.note = '';
	}

	openDrawer() {
		this.drawerOpen = true;
	}

	closeDrawer() {
		this.drawerOpen = false;
	}
}

export const order = new OrderState();
