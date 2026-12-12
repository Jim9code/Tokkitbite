<script lang="ts">
	import { onMount, tick } from 'svelte';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import Icon from './Icon.svelte';
	import WhatsAppButton from './WhatsAppButton.svelte';
	import { categories, menuItems, type Category } from '#lib/data/menu.js';
	import { order } from '#lib/stores/order.svelte.js';

	type TabKey = 'All' | Category;
	const tabs: { key: TabKey; label: string }[] = [
		{ key: 'All', label: `All (${menuItems.length})` },
		...categories.map((c) => ({ key: c.name, label: c.name }))
	];

	let selectedCategory = $state<TabKey>('All');
	let barEl: HTMLDivElement;
	let gliderEl: HTMLSpanElement;
	let stageEl: HTMLDivElement;
	const tabButtons: Partial<Record<TabKey, HTMLButtonElement>> = {};
	let switchToken = 0;

	function positionGlider(key: TabKey, animate: boolean) {
		const btn = tabButtons[key];
		if (!btn || !gliderEl) return;
		const targetX = btn.offsetLeft - 6;
		const targetW = btn.offsetWidth;
		if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
			gsap.set(gliderEl, { x: targetX, width: targetW });
		} else {
			gsap.to(gliderEl, {
				x: targetX,
				width: targetW,
				duration: 0.46,
				ease: 'power3.out',
				overwrite: 'auto'
			});
		}
	}

	onMount(() => {
		positionGlider(selectedCategory, false);
		const ro = new ResizeObserver(() => positionGlider(selectedCategory, false));
		if (barEl) ro.observe(barEl);
		return () => ro.disconnect();
	});

	async function selectCategory(cat: TabKey) {
		if (cat === selectedCategory) return;
		const token = ++switchToken;
		const prevIdx = tabs.findIndex((t) => t.key === selectedCategory);
		const nextIdx = tabs.findIndex((t) => t.key === cat);
		const dir = nextIdx > prevIdx ? 1 : -1;

		positionGlider(cat, true);
		tabButtons[cat]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

		const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!reduced && stageEl) {
			gsap.killTweensOf(stageEl);
			await gsap.to(stageEl, {
				opacity: 0,
				x: -22 * dir,
				duration: 0.16,
				ease: 'power2.in'
			});
			if (token !== switchToken) return;
		}

		selectedCategory = cat;
		await tick();
		if (token !== switchToken) return;

		ScrollTrigger.refresh();

		if (!reduced && stageEl) {
			gsap.fromTo(
				stageEl,
				{ opacity: 0, x: 24 * dir },
				{ opacity: 1, x: 0, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
			);
			const cards = stageEl.querySelectorAll('.dish-card');
			if (cards.length > 0) {
				gsap.fromTo(
					cards,
					{ y: 18, opacity: 0 },
					{
						y: 0,
						opacity: 1,
						duration: 0.42,
						ease: 'power3.out',
						stagger: 0.035,
						clearProps: 'transform,opacity'
					}
				);
			}
		}
	}

	const ribbonPlates = [
		menuItems[0],
		menuItems[1],
		menuItems[2],
		menuItems[9],
		menuItems[12],
		menuItems[13]
	];

	let visibleCategories = $derived(
		selectedCategory === 'All'
			? categories
			: categories.filter((c) => c.name === selectedCategory)
	);
</script>

<section class="section menu-section" id="menu">
	<div class="container menu-poster">
		<!-- Red torn-edge circular plate rail pinned on desktop -->
		<aside class="menu-ribbon" aria-hidden="true">
			<div class="menu-ribbon-head">
				<span class="ribbon-badge"><Icon name="food" size={18} /></span>
				<strong>Tokkits<br />Kitchen</strong>
				<small>Fresh plates daily</small>
			</div>

			<div class="ribbon-plates">
				{#each ribbonPlates as plate, i (plate.id)}
					<div class="ribbon-plate" style="--i: {i}">
						<img src={plate.image} alt="" loading="lazy" />
					</div>
				{/each}
			</div>

			<div class="ribbon-torn" aria-hidden="true">
				<svg viewBox="0 0 28 400" preserveAspectRatio="none">
					<path
						d="M0,0 L16,18 L6,38 L22,60 L10,84 L24,108 L8,132 L20,158 L9,184 L23,210 L7,236 L21,262 L10,288 L24,316 L8,342 L20,370 L10,400 L0,400 Z"
						fill="currentColor"
					/>
				</svg>
			</div>
		</aside>

		<div class="menu-board">
			<div class="section-heading menu-heading">
				<div>
					<span class="kicker">Come hungry</span>
					<h2>MENU</h2>
					<p class="menu-subtitle">
						Homestyle Nigerian favourites, fresh snacks, and chilled drinks — tap items to build
						your WhatsApp order.
					</p>
				</div>
				<div class="menu-meta-right">
					<span class="demo-note">Sample prices — confirm on WhatsApp</span>
				</div>
			</div>

			<!-- Animated circular-plate strip on mobile -->
			<div class="mobile-plate-marquee" aria-hidden="true">
				<div class="mobile-plate-track">
					{#each [...ribbonPlates, ...ribbonPlates] as plate, idx (`${plate.id}-${idx}`)}
						<div class="mobile-plate-dot">
							<img src={plate.image} alt="" loading="lazy" />
						</div>
					{/each}
				</div>
			</div>

			<!-- Frosted glass category filter bar with sliding active pill -->
			<div
				class="menu-filter-bar"
				role="tablist"
				aria-label="Filter menu by category"
				bind:this={barEl}
			>
				<span class="filter-glider" bind:this={gliderEl} aria-hidden="true"></span>
				{#each tabs as tab (tab.key)}
					<button
						type="button"
						role="tab"
						aria-selected={selectedCategory === tab.key}
						class="filter-pill"
						class:active={selectedCategory === tab.key}
						bind:this={tabButtons[tab.key]}
						onclick={() => selectCategory(tab.key)}
					>
						{tab.label}
					</button>
				{/each}
			</div>

			<div class="menu-groups-stage" bind:this={stageEl}>
				{#each visibleCategories as category (category.name)}
					<div class="menu-group">
						<div class="menu-group-title">
							<div class="menu-group-pill">
								<span>{category.index}</span>
								<h3>{category.name}</h3>
							</div>
							<div class="menu-group-line"></div>
						</div>
						<div class="menu-grid">
							{#each menuItems.filter((item) => item.category === category.name) as item (item.id)}
								{@const qty = order.qty(item.id)}
								<article class="dish-card" class:selected={qty > 0}>
									<div class="dish-image">
										<img src={item.image} alt={item.name} loading="lazy" />
										<span class="dish-tag">{item.tag}</span>
									</div>

									<div class="dish-content">
										<div class="dish-title">
											<h3>{item.name}</h3>
											<span class="dish-dots" aria-hidden="true"></span>
											<b>{item.price}</b>
										</div>
										<p>{item.description}</p>

										<div class="dish-actions">
											{#if qty > 0}
												<div class="qty-stepper" role="group" aria-label="Quantity for {item.name}">
													<button
														type="button"
														class="qty-btn"
														aria-label="Remove one {item.name}"
														onclick={() => order.decrement(item.id)}
													>
														<Icon name="minus" size={15} />
													</button>
													<span class="qty-val">{qty}</span>
													<button
														type="button"
														class="qty-btn"
														aria-label="Add one {item.name}"
														onclick={() => order.add(item.id)}
													>
														<Icon name="plus" size={15} />
													</button>
												</div>
											{:else}
												<button
													type="button"
													class="add-order-btn"
													onclick={() => order.add(item.id)}
												>
													<Icon name="plus" size={15} />
													<span>Add to order</span>
												</button>
											{/if}
										</div>
									</div>
								</article>
							{/each}
						</div>
					</div>
				{/each}
			</div>

			<div class="menu-footer">
				<div>
					<span class="kicker">
						{#if order.totalItems > 0}
							{order.totalItems} {order.totalItems === 1 ? 'item' : 'items'} selected
						{:else}
							Need help choosing?
						{/if}
					</span>
					<p>
						{#if order.totalItems > 0}
							Tap “Review order” or send your selection straight to WhatsApp.
						{:else}
							Tell us what you’re craving and we’ll sort you out.
						{/if}
					</p>
				</div>
				<div class="menu-footer-actions">
					{#if order.totalItems > 0}
						<button type="button" class="button button-glass" onclick={() => order.openDrawer()}>
							<Icon name="bag" size={18} />
							Review order
						</button>
					{/if}
					<WhatsAppButton
						label={order.totalItems > 0 ? 'Send order on WhatsApp' : 'Ask for today’s menu'}
					/>
				</div>
			</div>
		</div>
	</div>
</section>
