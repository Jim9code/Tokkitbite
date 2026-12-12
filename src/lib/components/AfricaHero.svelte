<script lang="ts">
	import { onMount } from 'svelte';
	import garnishBeans from '#lib/assets/images/garnish-beans.webp';
	import garnishChili from '#lib/assets/images/garnish-chili.webp';
	import garnishHerbPepper from '#lib/assets/images/garnish-herb-pepper.webp';
	import garnishOnion from '#lib/assets/images/garnish-onion.webp';
	import garnishPepperRing from '#lib/assets/images/garnish-pepper-ring.webp';
	import mintLeaf from '#lib/assets/images/mint-leaf.webp';
	import { dishPhotos, menuById, type MenuItem } from '#lib/data/menu.js';

	interface PlateSpot {
		id: string;
		menuId: string;
		image?: string;
		cx: number;
		cy: number;
		r: number;
		ring: string;
		delay: string;
	}

	let isCompact = $state(false);

	onMount(() => {
		const mq = matchMedia('(max-width: 900px)');
		const update = () => {
			isCompact = mq.matches;
		};
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	});

	/*
	 * Decorative hero dish collage inside the Africa silhouette (never modifies cart).
	 * Compact mobile mode packs island plates tightly beneath East/Southern Africa so
	 * the SVG stays tall (narrower viewBox) and Africa fills the upper mobile viewport.
	 */
	const continentSpots: PlateSpot[] = [
		{ id: 'c-jollof', menuId: 'assorted-rice', cx: 196, cy: 118, r: 112, ring: '#ffffff', delay: '0s' },
		{ id: 'c-swallow', menuId: 'pounded-yam', cx: 384, cy: 122, r: 106, ring: '#f5821f', delay: '0.5s' },
		{ id: 'c-spaghetti', menuId: 'spaghetti-special', cx: 106, cy: 204, r: 88, ring: '#ffffff', delay: '1.1s' },
		{ id: 'c-efo', menuId: 'warm-porridge', cx: 284, cy: 238, r: 92, ring: '#1f9d55', delay: '0.3s' },
		{ id: 'c-masa', menuId: 'masa', cx: 476, cy: 214, r: 96, ring: '#ffffff', delay: '0.9s' },
		{ id: 'c-soup', menuId: 'swallow-soup', cx: 568, cy: 286, r: 78, ring: '#f3b61f', delay: '1.4s' },
		{ id: 'c-pounded', menuId: 'pounded-yam', image: dishPhotos.swallow, cx: 370, cy: 364, r: 98, ring: '#f5821f', delay: '0.7s' },
		{ id: 'c-rizga', menuId: 'rizga', cx: 494, cy: 406, r: 74, ring: '#1f9d55', delay: '1.2s' },
		{ id: 'c-snacks', menuId: 'samosa', cx: 406, cy: 526, r: 102, ring: '#ffffff', delay: '0.4s' }
	];

	const desktopIslandSpots: PlateSpot[] = [
		{ id: 'i-zobo', menuId: 'chilled-zobo', cx: 584, cy: 472, r: 54, ring: '#f3b61f', delay: '0.8s' },
		{ id: 'i-jollof', menuId: 'assorted-rice', cx: 696, cy: 490, r: 62, ring: '#ffffff', delay: '0.2s' },
		{ id: 'i-efo', menuId: 'warm-porridge', cx: 654, cy: 596, r: 58, ring: '#f5821f', delay: '1.0s' },
		{ id: 'i-masa', menuId: 'masa', cx: 530, cy: 604, r: 54, ring: '#1f9d55', delay: '1.5s' },
		{ id: 'i-snacks-right', menuId: 'samosa', cx: 766, cy: 356, r: 70, ring: '#f3b61f', delay: '0.6s' },
		{ id: 'i-swallow-right', menuId: 'swallow-soup', cx: 836, cy: 500, r: 74, ring: '#1f9d55', delay: '1.3s' },
		{ id: 'i-zobo-right', menuId: 'chilled-zobo', cx: 804, cy: 606, r: 54, ring: '#ffffff', delay: '0.9s' }
	];

	const mobileIslandSpots: PlateSpot[] = [
		{ id: 'm-zobo', menuId: 'chilled-zobo', cx: 584, cy: 474, r: 54, ring: '#f3b61f', delay: '0.8s' },
		{ id: 'm-jollof', menuId: 'assorted-rice', cx: 596, cy: 592, r: 58, ring: '#ffffff', delay: '0.2s' },
		{ id: 'm-masa', menuId: 'masa', cx: 478, cy: 642, r: 52, ring: '#1f9d55', delay: '1.2s' }
	];

	const toResolved = (spots: PlateSpot[]) =>
		spots
			.map((spot) => {
				const item = menuById.get(spot.menuId);
				if (!item) return null;
				return { ...spot, image: spot.image ?? item.image, item };
			})
			.filter((entry): entry is PlateSpot & { image: string; item: MenuItem } => entry !== null);

	const continentPlates = toResolved(continentSpots);
	const desktopIslands = toResolved(desktopIslandSpots);
	const mobileIslands = toResolved(mobileIslandSpots);
	let visibleIslands = $derived(isCompact ? mobileIslands : desktopIslands);

	const AFRICA_PATH =
		'M 142 32 Q 214 18 292 22 L 310 56 Q 338 78 368 64 L 462 72 L 478 86 L 516 172 L 538 206 L 570 238 Q 612 232 638 238 Q 624 286 586 322 L 540 374 L 536 398 L 548 430 L 548 468 Q 526 494 498 510 L 480 564 L 466 598 Q 420 632 372 642 L 356 634 Q 338 586 326 538 L 314 416 L 282 336 L 280 306 Q 266 298 254 302 Q 222 284 200 292 L 166 294 L 134 302 L 84 266 Q 48 238 44 210 L 56 180 L 48 156 Q 78 92 130 50 Z';

	const MADAGASCAR_PATH =
		'M 596 420 Q 614 440 604 466 L 580 532 Q 570 542 562 534 L 550 512 L 556 454 Z';
</script>

<div class="africa-backdrop">
	<div class="africa-aura" aria-hidden="true"></div>

	<svg
		class="africa-svg"
		viewBox={isCompact ? '26 0 644 708' : '16 0 906 672'}
		preserveAspectRatio={isCompact ? 'xMidYMin meet' : 'xMaxYMid meet'}
		role="img"
		aria-label="Africa map collage of Tokkits Bites Nigerian dishes"
	>
		<defs>
			<clipPath id="africa-continent-clip">
				<path d={AFRICA_PATH} />
			</clipPath>

			<linearGradient id="africa-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stop-color="#ffd55a" />
				<stop offset="50%" stop-color="#f3b61f" />
				<stop offset="100%" stop-color="#f5821f" />
			</linearGradient>

			<filter id="africa-shadow" x="-12%" y="-12%" width="124%" height="124%">
				<feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#2b0309" flood-opacity="0.55" />
			</filter>

			<filter id="garnish-shadow" x="-20%" y="-20%" width="140%" height="140%">
				<feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#220307" flood-opacity="0.45" />
			</filter>

			{#each [...continentPlates, ...desktopIslands, ...mobileIslands] as plate (plate.id)}
				<clipPath id="plate-clip-{plate.id}">
					<circle cx={plate.cx} cy={plate.cy} r={plate.r - 4} />
				</clipPath>
			{/each}
		</defs>

		<!-- Base continent backdrop -->
		<g filter="url(#africa-shadow)">
			<path d={AFRICA_PATH} fill="#460913" />
			<path d={MADAGASCAR_PATH} fill="#460913" />
		</g>

		<!-- Tightly packed circular food plates inside Africa -->
		<g clip-path="url(#africa-continent-clip)">
			{#each continentPlates as plate (plate.id)}
				<g class="africa-plate" style="--float-delay: {plate.delay}">
					<circle cx={plate.cx} cy={plate.cy} r={plate.r} fill="#2c050b" />
					<image
						href={plate.image}
						x={plate.cx - plate.r}
						y={plate.cy - plate.r}
						width={plate.r * 2}
						height={plate.r * 2}
						preserveAspectRatio="xMidYMid slice"
						clip-path="url(#plate-clip-{plate.id})"
					/>
					<circle
						cx={plate.cx}
						cy={plate.cy}
						r={plate.r - 2.5}
						fill="none"
						stroke={plate.ring}
						stroke-width="4"
					/>
				</g>
			{/each}
		</g>

		<!-- Thick amber-gold Africa outline -->
		<path
			d={AFRICA_PATH}
			fill="none"
			stroke="url(#africa-gold-stroke)"
			stroke-width="11"
			stroke-linejoin="round"
			stroke-linecap="round"
			pointer-events="none"
		/>
		<path
			d={MADAGASCAR_PATH}
			fill="none"
			stroke="url(#africa-gold-stroke)"
			stroke-width="8"
			stroke-linejoin="round"
			stroke-linecap="round"
			pointer-events="none"
		/>

		<!-- Bottom-right island & bonus dish plates -->
		<g>
			{#each visibleIslands as plate (plate.id)}
				<g class="africa-plate" style="--float-delay: {plate.delay}">
					<circle cx={plate.cx} cy={plate.cy} r={plate.r} fill="#2c050b" />
					<image
						href={plate.image}
						x={plate.cx - plate.r}
						y={plate.cy - plate.r}
						width={plate.r * 2}
						height={plate.r * 2}
						preserveAspectRatio="xMidYMid slice"
						clip-path="url(#plate-clip-{plate.id})"
					/>
					<circle
						cx={plate.cx}
						cy={plate.cy}
						r={plate.r - 2.5}
						fill="none"
						stroke={plate.ring}
						stroke-width="4"
					/>
				</g>
			{/each}
		</g>

		<!-- Real photorealistic leaves, green beans, yellow bell peppers, red chilies & onion rings filling the empty sides -->
		<g filter="url(#garnish-shadow)" pointer-events="none">
			<!-- Top-left mint sprig -->
			<image
				href={mintLeaf}
				x="24"
				y="4"
				width="106"
				height="85"
				transform="rotate(-22 77 46)"
			/>
			<!-- Top-center-right yellow bell pepper rings -->
			<image
				href={garnishPepperRing}
				x={isCompact ? '432' : '468'}
				y="6"
				width="92"
				height="98"
				transform={isCompact ? 'rotate(14 478 55)' : 'rotate(14 514 55)'}
			/>
			<!-- Top-right large mint sprig -->
			<image
				href={mintLeaf}
				x={isCompact ? '524' : '635'}
				y="24"
				width="134"
				height="108"
				transform={isCompact ? 'rotate(20 591 78)' : 'rotate(20 702 78)'}
			/>
			<!-- Right side green beans -->
			<image
				href={garnishBeans}
				x={isCompact ? '572' : '648'}
				y="116"
				width="92"
				height="116"
				transform={isCompact ? 'rotate(18 618 174)' : 'rotate(16 694 174)'}
			/>
			<!-- Left hollow under West Africa: crisp green beans + red onion rings + mint -->
			<image
				href={garnishBeans}
				x="54"
				y="302"
				width="106"
				height="134"
				transform="rotate(-38 107 369)"
			/>
			<image
				href={garnishOnion}
				x="148"
				y="336"
				width="124"
				height="96"
				transform="rotate(14 210 384)"
			/>
			<image
				href={garnishChili}
				x="220"
				y="438"
				width="78"
				height="108"
				transform="rotate(-18 259 492)"
			/>
			<!-- Mid-right rosemary & yellow bell pepper wedge -->
			<image
				href={garnishHerbPepper}
				x={isCompact ? '568' : '656'}
				y="334"
				width="86"
				height="101"
				transform={isCompact ? 'rotate(12 611 384)' : 'rotate(12 699 384)'}
			/>
			<!-- Lower-left mint sprig bridging toward copy -->
			<image
				href={mintLeaf}
				x="104"
				y="436"
				width="96"
				height="78"
				transform="rotate(-14 152 475)"
			/>
			<!-- Bottom edge yellow pepper ring & chili accent -->
			<image
				href={garnishPepperRing}
				x="284"
				y="578"
				width="94"
				height="100"
				transform="rotate(-24 331 628)"
			/>
		</g>
	</svg>
</div>

<style>
	.africa-backdrop {
		position: relative;
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		pointer-events: none;
	}

	.africa-aura {
		position: absolute;
		inset: 6% 4% 8% 18%;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(243, 182, 31, 0.24), transparent 68%);
		filter: blur(34px);
		pointer-events: none;
	}

	.africa-svg {
		position: relative;
		z-index: 2;
		width: 100%;
		height: 100%;
		max-height: 100%;
		overflow: visible;
	}

	.africa-plate {
		transform-box: fill-box;
		transform-origin: center;
		animation: plateFloat 7s ease-in-out var(--float-delay, 0s) infinite;
	}

	@keyframes plateFloat {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-2.5px);
		}
	}

	@media (min-width: 1025px) {
		.africa-svg {
			transform: scale(1.07);
			transform-origin: right center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.africa-plate {
			animation: none;
		}
	}
</style>
