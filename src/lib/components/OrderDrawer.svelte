<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import { formatNaira } from '#lib/data/menu.js';
	import { order } from '#lib/stores/order.svelte.js';
	import { scrollToTarget } from '#lib/utils/scroll.js';

	const areas = ['Bokkos (PLASU)', 'Bokkos Town', 'Jos'];

	onMount(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && order.drawerOpen) order.closeDrawer();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

<!-- Floating glass dock: always available on mobile, and visible on desktop when items are selected -->
<div class="glass-dock-wrap" class:has-items={order.totalItems > 0}>
	<div class="glass-dock">
		{#if order.totalItems > 0}
			<button type="button" class="dock-summary" onclick={() => order.openDrawer()}>
				<span class="dock-count">{order.totalItems}</span>
				<span class="dock-meta">
					<strong>{formatNaira(order.totalAmount)}</strong>
					<small>Tap to review order</small>
				</span>
			</button>
			<a
				class="dock-send"
				href={order.whatsappUrl}
				target="_blank"
				rel="noreferrer"
			>
				<Icon name="whatsapp" size={19} />
				<span>Send Order</span>
			</a>
		{:else}
			<a class="dock-empty-link" href="#menu" onclick={(e) => { e.preventDefault(); scrollToTarget('#menu'); }}>
				<Icon name="food" size={17} />
				<span>Pick dishes</span>
			</a>
			<a
				class="dock-send"
				href={order.whatsappUrl}
				target="_blank"
				rel="noreferrer"
			>
				<Icon name="whatsapp" size={19} />
				<span>Order on WhatsApp</span>
			</a>
		{/if}
	</div>
</div>

<!-- Glass Order Review Drawer / Sheet -->
{#if order.drawerOpen}
	<div class="order-backdrop" role="presentation" onclick={() => order.closeDrawer()}>
		<div
			class="order-sheet"
			role="dialog"
			aria-modal="true"
			aria-label="Review your Tokkits order"
			tabindex="-1"
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => {
				if (e.key === 'Escape') order.closeDrawer();
			}}
		>
			<div class="order-sheet-head">
				<div>
					<span class="kicker">Multi-item order</span>
					<h3>Your Tokkits Tray</h3>
				</div>
				<button
					type="button"
					class="order-close-btn"
					aria-label="Close order drawer"
					onclick={() => order.closeDrawer()}
				>
					<Icon name="close" size={20} />
				</button>
			</div>

			{#if order.lines.length === 0}
				<div class="order-empty">
					<p>No dishes added yet. Tap <strong>+ Add</strong> on any meal, snack, or drink to build your order.</p>
					<a
						class="button button-primary"
						href="#menu"
						onclick={(e) => {
							e.preventDefault();
							order.closeDrawer();
							scrollToTarget('#menu');
						}}
					>
						Browse menu
					</a>
				</div>
			{:else}
				<div class="order-items" data-lenis-prevent>
					{#each order.lines as { item, quantity } (item.id)}
						<div class="order-row">
							<img src={item.image} alt={item.name} />
							<div class="order-row-info">
								<b>{item.name}</b>
								<span>{item.price} each</span>
							</div>
							<div class="order-row-controls">
								<button
									type="button"
									aria-label="Decrease {item.name}"
									onclick={() => order.decrement(item.id)}
								>
									<Icon name="minus" size={14} />
								</button>
								<span>{quantity}</span>
								<button
									type="button"
									aria-label="Increase {item.name}"
									onclick={() => order.add(item.id)}
								>
									<Icon name="plus" size={14} />
								</button>
							</div>
							<strong class="order-row-total">
								{formatNaira(item.priceValue * quantity)}
							</strong>
						</div>
					{/each}
				</div>

				<div class="order-delivery">
					<span class="order-label">Delivery area</span>
					<div class="area-pills">
						{#each areas as area (area)}
							<button
								type="button"
								class="area-pill"
								class:active={order.deliveryArea === area}
								onclick={() => (order.deliveryArea = area)}
							>
								{area}
							</button>
						{/each}
					</div>
					<label class="order-note-label" for="order-note-input">
						Delivery note (optional)
					</label>
					<input
						id="order-note-input"
						type="text"
						class="order-note-input"
						placeholder="e.g. Hostel / street, preferred soup or protein..."
						bind:value={order.note}
					/>
				</div>

				<div class="order-sheet-foot">
					<div class="order-total-line">
						<span>Estimated total ({order.totalItems} items)</span>
						<strong>{formatNaira(order.totalAmount)}</strong>
					</div>
					<div class="order-foot-actions">
						<button type="button" class="order-clear-btn" onclick={() => order.clear()}>
							<Icon name="trash" size={16} />
							Clear
						</button>
						<a
							class="button button-primary order-whatsapp-submit"
							href={order.whatsappUrl}
							target="_blank"
							rel="noreferrer"
						>
							<Icon name="whatsapp" size={20} />
							<span>Send Order on WhatsApp</span>
							<Icon name="arrow" size={18} />
						</a>
					</div>
				</div>
			{/if}
		</div>
	</div>
{/if}
