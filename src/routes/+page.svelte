<script lang="ts">
	import { onMount } from 'svelte';
	import Lenis from 'lenis';
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import onionRingBg from '#lib/assets/images/onionringbg.webp';
	import Nav from '#lib/components/Nav.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Menu from '#lib/components/Menu.svelte';
	import WhyUs from '#lib/components/WhyUs.svelte';
	import Contact from '#lib/components/Contact.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import OrderDrawer from '#lib/components/OrderDrawer.svelte';
	import { setLenis } from '#lib/utils/scroll.js';

	let rootEl: HTMLElement;

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

		let lenis: Lenis | null = null;
		let tickFn: ((time: number) => void) | null = null;

		if (!reducedMotion) {
			lenis = new Lenis({
				duration: 1.15,
				easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
				smoothWheel: true
			});
			setLenis(lenis);
			lenis.on('scroll', ScrollTrigger.update);
			tickFn = (time: number) => {
				lenis?.raf(time * 1000);
			};
			gsap.ticker.add(tickFn);
			gsap.ticker.lagSmoothing(0);
		}

		const ctx = gsap.context(() => {
			if (reducedMotion) return;

			// Initial hero entrance cascade
			const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
			heroTl
				.from('.hero-copy .eyebrow', { y: 18, opacity: 0, duration: 0.55 })
				.from('.hero-copy h1', { y: 24, opacity: 0, duration: 0.7 }, '-=0.35')
				.from('.hero-copy > p', { y: 18, opacity: 0, duration: 0.6 }, '-=0.4')
				.from('.hero-actions', { y: 16, opacity: 0, duration: 0.55 }, '-=0.38')
				.from(
					'.africa-backdrop',
					{ scale: 0.94, opacity: 0, duration: 0.85, ease: 'power2.out' },
					0.1
				);

			// White onion-pattern sheet rises up over the stationary hero
			gsap.to('.hero-stage, .hero-africa-layer', {
				scale: 0.95,
				opacity: 0.42,
				ease: 'none',
				scrollTrigger: {
					trigger: '.white-sections-shell',
					start: 'top bottom',
					end: 'top top',
					scrub: true
				}
			});

			// Menu cards staggered reveal as user scrolls
			ScrollTrigger.batch('.dish-card', {
				start: 'top 90%',
				once: true,
				onEnter: (batch) => {
					gsap.fromTo(
						batch,
						{ y: 30, opacity: 0 },
						{
							y: 0,
							opacity: 1,
							duration: 0.65,
							ease: 'power3.out',
							stagger: 0.06,
							clearProps: 'transform,opacity'
						}
					);
				}
			});

			// Subtle scroll rotation on the pinned left red ribbon plates (desktop)
			gsap.to('.ribbon-plate', {
				rotation: (i: number) => (i % 2 === 0 ? 14 : -14),
				ease: 'none',
				scrollTrigger: {
					trigger: '.menu-board',
					start: 'top 25%',
					end: 'bottom 85%',
					scrub: 0.6
				}
			});

			// Why Us & Contact reveal animations
			gsap.from('.why-image, .why-copy', {
				y: 34,
				opacity: 0,
				duration: 0.75,
				stagger: 0.14,
				ease: 'power3.out',
				clearProps: 'transform,opacity',
				scrollTrigger: {
					trigger: '.why-section',
					start: 'top 80%',
					once: true
				}
			});

			gsap.from('.cta-card', {
				y: 32,
				scale: 0.98,
				opacity: 0,
				duration: 0.7,
				ease: 'power3.out',
				clearProps: 'transform,opacity',
				scrollTrigger: {
					trigger: '.cta-section',
					start: 'top 84%',
					once: true
				}
			});
		}, rootEl);

		return () => {
			ctx.revert();
			if (tickFn) gsap.ticker.remove(tickFn);
			if (lenis) {
				setLenis(null);
				lenis.destroy();
			}
		};
	});
</script>

<svelte:head>
	<title>Tokkits Bites and More | Good Food, Great Vibes</title>
	<meta
		name="description"
		content="Tokkits Bites and More — delicious homemade meals, tasty snacks and refreshing drinks in Bokkos and Jos."
	/>
</svelte:head>

<main bind:this={rootEl}>
	<Nav />
	<Hero />
	<div class="over-hero-shell">
		<div class="white-sections-shell">
			<div class="onion-sticky-canvas" aria-hidden="true">
				<div class="culinary-pattern" style="background-image: url('{onionRingBg}')"></div>
			</div>
			<Menu />
			<WhyUs />
			<Contact />
		</div>
		<Footer />
	</div>
	<OrderDrawer />
</main>
