<script lang="ts">
	import Brand from './Brand.svelte';
	import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_DISPLAY } from '#lib/data/menu.js';
	import { order } from '#lib/stores/order.svelte.js';

	const year = new Date().getFullYear();
</script>

<footer>
	<div class="container footer-grid">
		<div>
			<Brand />
			<p>Delicious meals. Tasty snacks.<br />Refreshing drinks.</p>
		</div>
		<div>
			<h3>Visit &amp; delivery</h3>
			<p>Plateau State University, Bokkos<br />Delivery within Bokkos and Jos</p>
		</div>
		<div>
			<h3>Get in touch</h3>
			<a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
			<a href={order.whatsappUrl} target="_blank" rel="noreferrer">
				WhatsApp: {WHATSAPP_DISPLAY}
			</a>
		</div>
	</div>
	<div class="container footer-bottom">
		<span>© {year} Tokkits Bites and More</span>
		<span>Your satisfaction, our priority.</span>
	</div>
</footer>
