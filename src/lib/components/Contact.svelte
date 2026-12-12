<script lang="ts">
	import Icon from './Icon.svelte';
	import WhatsAppButton from './WhatsAppButton.svelte';
	import { PHONE_DISPLAY, PHONE_HREF } from '#lib/data/menu.js';
</script>

<section class="section cta-section" id="contact">
	<div class="container">
		<div class="cta-card">
			<div class="cta-doodle">✦</div>
			<div>
				<span class="kicker">Hungry already?</span>
				<h2>Your next delicious meal is one message away.</h2>
				<p>Send your order or enquiry on WhatsApp and we’ll take it from there.</p>
			</div>
			<div class="cta-actions">
				<WhatsAppButton label="Chat with us" />
				<a class="phone-link" href={PHONE_HREF}><Icon name="phone" size={19} /> {PHONE_DISPLAY}</a>
			</div>
		</div>
	</div>
</section>
