<script lang="ts">
	import Icon from './Icon.svelte';
	import { order } from '#lib/stores/order.svelte.js';

	let { class: className = '', label = 'Order on WhatsApp' }: { class?: string; label?: string } =
		$props();

	let resolvedLabel = $derived(
		order.totalItems > 0 ? `${label} (${order.totalItems})` : label
	);
</script>

<a
	class="button button-primary {className}"
	href={order.whatsappUrl}
	target="_blank"
	rel="noreferrer"
>
	<Icon name="whatsapp" size={21} />
	<span>{resolvedLabel}</span>
	<Icon name="arrow" size={18} />
</a>
