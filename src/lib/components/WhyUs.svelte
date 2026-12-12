<script lang="ts">
	import Icon from './Icon.svelte';
	import flyer from '#lib/assets/images/tokkits-flyer.webp';
</script>

<section class="section why-section" id="about">
	<div class="container why-grid">
		<div class="why-image">
			<img src={flyer} alt="Tokkits Bites food, snack and drink selection" loading="lazy" />
			<div class="quality-stamp">
				<Icon name="spark" size={22} /><b>Made fresh</b><span>Every order</span>
			</div>
		</div>
		<div class="why-copy">
			<span class="kicker">Good food starts with care</span>
			<h2>More than a meal—<em>it’s a feeling.</em></h2>
			<p>
				At Tokkits Bites, we believe the best food feels like home. That is why every dish, snack,
				and drink is made with flavour, warmth, and your satisfaction in mind.
			</p>
			<div class="feature-list">
				<div>
					<span><Icon name="food" /></span>
					<div><b>Homemade taste</b><p>Rich flavours you know and love.</p></div>
				</div>
				<div>
					<span><Icon name="clock" /></span>
					<div><b>Prepared fresh</b><p>Made to order for the best experience.</p></div>
				</div>
				<div>
					<span><Icon name="location" /></span>
					<div><b>Local delivery</b><p>Available within Bokkos and Jos.</p></div>
				</div>
			</div>
		</div>
	</div>
</section>
