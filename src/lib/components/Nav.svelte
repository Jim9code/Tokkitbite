<script lang="ts">
	import { onMount } from 'svelte';
	import Brand from './Brand.svelte';
	import Icon from './Icon.svelte';
	import WhatsAppButton from './WhatsAppButton.svelte';
	import { formatNaira } from '#lib/data/menu.js';
	import { order } from '#lib/stores/order.svelte.js';
	import { scrollToTarget, setScrollLocked } from '#lib/utils/scroll.js';

	let menuOpen = $state(false);
	let scrolled = $state(false);

	$effect(() => {
		setScrollLocked(menuOpen || order.drawerOpen);
	});

	onMount(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') menuOpen = false;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('keydown', onKey);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('keydown', onKey);
		};
	});

	function navigateTo(hash: string) {
		menuOpen = false;
		scrollToTarget(hash);
	}
</script>

<header class="nav-shell" class:scrolled>
	<nav class="nav container" aria-label="Main navigation">
		<Brand />

		<div class="nav-links">
			<a href="#menu" onclick={(e) => { e.preventDefault(); navigateTo('#menu'); }}>Our menu</a>
			<a href="#about" onclick={(e) => { e.preventDefault(); navigateTo('#about'); }}>Why us</a>
			<a href="#contact" onclick={(e) => { e.preventDefault(); navigateTo('#contact'); }}>Contact</a>
		</div>

		<div class="nav-right">
			{#if order.totalItems > 0}
				<button
					type="button"
					class="nav-bag-pill"
					onclick={() => order.openDrawer()}
					aria-label="Open your order ({order.totalItems} items)"
				>
					<Icon name="bag" size={17} />
					<span>{order.totalItems}</span>
					<strong>{formatNaira(order.totalAmount)}</strong>
				</button>
			{/if}
			<WhatsAppButton class="nav-order" label="Order now" />
			<button
				type="button"
				class="mobile-menu"
				aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
				aria-expanded={menuOpen}
				onclick={() => (menuOpen = !menuOpen)}
			>
				<Icon name={menuOpen ? 'close' : 'menu'} size={21} />
			</button>
		</div>
	</nav>
</header>

{#if menuOpen}
	<div
		class="mobile-glass-backdrop"
		role="presentation"
		onclick={() => (menuOpen = false)}
	>
		<div
			class="mobile-glass-sheet"
			role="dialog"
			aria-modal="true"
			aria-label="Navigation menu"
			tabindex="-1"
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => {
				if (e.key === 'Escape') menuOpen = false;
			}}
		>
			<div class="mobile-sheet-links">
				<a href="#menu" onclick={(e) => { e.preventDefault(); navigateTo('#menu'); }}>
					<span>01</span> Our menu
				</a>
				<a href="#about" onclick={(e) => { e.preventDefault(); navigateTo('#about'); }}>
					<span>02</span> Why us
				</a>
				<a href="#contact" onclick={(e) => { e.preventDefault(); navigateTo('#contact'); }}>
					<span>03</span> Contact
				</a>
			</div>

			<div class="mobile-sheet-actions">
				{#if order.totalItems > 0}
					<button
						type="button"
						class="button button-glass"
						onclick={() => {
							menuOpen = false;
							order.openDrawer();
						}}
					>
						<Icon name="bag" size={18} />
						Review order ({order.totalItems} • {formatNaira(order.totalAmount)})
					</button>
				{/if}
				<WhatsAppButton label="Order on WhatsApp" />
			</div>
		</div>
	</div>
{/if}
