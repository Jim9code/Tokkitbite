<script lang="ts" module>
	export type IconName =
		| 'arrow'
		| 'bag'
		| 'check'
		| 'clock'
		| 'close'
		| 'drink'
		| 'food'
		| 'location'
		| 'menu'
		| 'minus'
		| 'phone'
		| 'plus'
		| 'snack'
		| 'spark'
		| 'trash'
		| 'whatsapp';
</script>

<script lang="ts">
	let { name, size = 20 }: { name: IconName; size?: number } = $props();
</script>

<svg
	aria-hidden="true"
	fill="none"
	height={size}
	viewBox="0 0 24 24"
	width={size}
	stroke="currentColor"
	stroke-linecap="round"
	stroke-linejoin="round"
	stroke-width="1.8"
>
	{#if name === 'arrow'}
		<path d="m9 18 6-6-6-6" />
	{:else if name === 'bag'}
		<path d="M6 8h12l1 12H5L6 8Z" />
		<path d="M9 8V6a3 3 0 0 1 6 0v2" />
	{:else if name === 'check'}
		<path d="m5 12 4 4L19 6" />
	{:else if name === 'clock'}
		<circle cx="12" cy="12" r="9" />
		<path d="M12 7v5l3 2" />
	{:else if name === 'close'}
		<path d="M6 6l12 12M18 6 6 18" />
	{:else if name === 'drink'}
		<path d="M6 4h12l-1 17H7L6 4Z" />
		<path d="M8 9h9M14 4l3-3" />
	{:else if name === 'food'}
		<path d="M6 2v8M3 2v5c0 2 6 2 6 0V2M6 10v12M15 2v20M15 2c5 3 5 9 0 11" />
	{:else if name === 'location'}
		<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
		<circle cx="12" cy="10" r="2.5" />
	{:else if name === 'menu'}
		<path d="M4 7h16M4 12h16M4 17h16" />
	{:else if name === 'minus'}
		<path d="M5 12h14" />
	{:else if name === 'phone'}
		<path d="M7 3 4 6c1 7 7 13 14 14l3-3-5-4-2 2c-2-1-4-3-5-5l2-2-4-5Z" />
	{:else if name === 'plus'}
		<path d="M12 5v14M5 12h14" />
	{:else if name === 'snack'}
		<circle cx="12" cy="12" r="8" />
		<circle cx="12" cy="12" r="3" />
	{:else if name === 'spark'}
		<path
			d="M12 2c.6 5.6 4.4 9.4 10 10-5.6.6-9.4 4.4-10 10-.6-5.6-4.4-9.4-10-10 5.6-.6 9.4-4.4 10-10Z"
		/>
	{:else if name === 'trash'}
		<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
	{:else if name === 'whatsapp'}
		<path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.7Z" />
		<path
			d="M8.2 7.5c.5 4 3 6.5 7.1 7.2l1.2-1.3-2.8-1.6-.9.8c-1.2-.5-2.3-1.6-2.8-2.8l.8-.9-1.5-2.7-1.1 1.3Z"
		/>
	{/if}
</svg>
