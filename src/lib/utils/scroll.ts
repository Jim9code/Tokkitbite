import type Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
	activeLenis = instance;
}

export function scrollToTarget(target: string | HTMLElement) {
	if (activeLenis) {
		activeLenis.scrollTo(target, { offset: 0, duration: 1.15 });
		return;
	}
	const el = typeof target === 'string' ? document.querySelector(target) : target;
	el?.scrollIntoView({ behavior: 'smooth' });
}

export function setScrollLocked(locked: boolean) {
	if (!activeLenis) return;
	if (locked) {
		activeLenis.stop();
	} else {
		activeLenis.start();
	}
}
