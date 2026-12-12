<script lang="ts">
	import AfricaHero from './AfricaHero.svelte';
	import Icon from './Icon.svelte';
	import WhatsAppButton from './WhatsAppButton.svelte';
	import { scrollToTarget } from '#lib/utils/scroll.js';
</script>

<section class="hero">
	<div class="hero-glow hero-glow-one"></div>
	<div class="hero-glow hero-glow-two"></div>

	<div class="hero-africa-layer">
		<AfricaHero />
	</div>

	<div class="container hero-stage">
		<div class="hero-copy">
			<div class="eyebrow"><Icon name="spark" size={15} /> Bokkos born • Jos loved</div>
			<h1>Come hungry. <em>Leave happy.</em></h1>
			<p>
				Proper food. Generous plates. That first-bite smile. Homemade Nigerian goodness with
				nothing held back.
			</p>
			<div class="hero-actions">
				<WhatsAppButton />
				<a
					class="button button-secondary"
					href="#menu"
					onclick={(e) => {
						e.preventDefault();
						scrollToTarget('#menu');
					}}
				>
					Explore our menu
				</a>
			</div>
			<div class="hero-note">
				<span>made with heart,</span>
				<b>served with joy.</b>
			</div>
		</div>
	</div>

	<div class="service-strip">
		<div class="container service-strip-inner">
			<span><Icon name="check" size={17} /> Freshly prepared</span>
			<span><Icon name="check" size={17} /> Quality ingredients</span>
			<span><Icon name="check" size={17} /> Delivery in Bokkos &amp; Jos</span>
		</div>
	</div>
</section>
