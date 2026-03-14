<!-- Reusable Animation Transitions -->
<script>
	import { fade, slide, scale } from 'svelte/transition';
	import { quintOut, linear } from 'svelte/easing';

	// Export animation functions for use in components
	export function fadeIn(node, params = {}) {
		return fade(node, { duration: 300, easing: quintOut, ...params });
	}

	export function slideInLeft(node, params = {}) {
		return slide(node, { duration: 350, easing: quintOut, axis: 'x', ...params });
	}

	export function slideInRight(node, params = {}) {
		return slide(node, { duration: 350, easing: quintOut, axis: 'x', ...params });
	}

	export function slideInTop(node, params = {}) {
		return slide(node, { duration: 350, easing: quintOut, axis: 'y', ...params });
	}

	export function slideInBottom(node, params = {}) {
		return slide(node, { duration: 350, easing: quintOut, axis: 'y', ...params });
	}

	export function scaleIn(node, params = {}) {
		return scale(node, { duration: 300, easing: quintOut, start: 0.95, ...params });
	}
</script>

<style>
	/* Bounce animation for success states */
	@keyframes bounce {
		0%, 100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-10px);
		}
	}

	/* Ripple effect for buttons */
	@keyframes ripple {
		0% {
			transform: scale(0);
			opacity: 1;
		}
		100% {
			transform: scale(4);
			opacity: 0;
		}
	}

	/* Shake animation for errors */
	@keyframes shake {
		0%, 100% {
			transform: translateX(0);
		}
		10%, 30%, 50%, 70%, 90% {
			transform: translateX(-5px);
		}
		20%, 40%, 60%, 80% {
			transform: translateX(5px);
		}
	}

	/* Spinner animation for loading */
	@keyframes spin {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	/* Glow pulse animation */
	@keyframes pulse {
		0%, 100% {
			opacity: 1;
		}
		50% {
			opacity: 0.5;
		}
	}

	/* Slide in from top (for toasts) */
	@keyframes slideInFromTop {
		from {
			transform: translateY(-100%);
			opacity: 0;
		}
		to {
			transform: translateY(0);
			opacity: 1;
		}
	}

	/* Slide in from bottom (for modals) */
	@keyframes slideInFromBottom {
		from {
			transform: translateY(100%);
			opacity: 0;
		}
		to {
			transform: translateY(0);
			opacity: 1;
		}
	}

	/* Checkmark animation */
	@keyframes checkmarkDraw {
		0% {
			stroke-dashoffset: 66;
		}
		100% {
			stroke-dashoffset: 0;
		}
	}

	/* Utility classes */
	:global(.animate-bounce) {
		animation: bounce 0.6s ease-in-out;
	}

	:global(.animate-shake) {
		animation: shake 0.5s ease-in-out;
	}

	:global(.animate-spin) {
		animation: spin 1s linear infinite;
	}

	:global(.animate-pulse) {
		animation: pulse 2s ease-in-out infinite;
	}

	:global(.animate-slide-top) {
		animation: slideInFromTop 0.4s ease-out;
	}

	:global(.animate-slide-bottom) {
		animation: slideInFromBottom 0.4s ease-out;
	}

	:global(.hover-ripple) {
		position: relative;
		overflow: hidden;
	}

	:global(.hover-ripple::after) {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 5px;
		height: 5px;
		background: rgba(255, 255, 255, 0.5);
		opacity: 0;
		border-radius: 100%;
		transform: scale(1);
		transform-origin: 50%;
		pointer-events: none;
	}

	:global(.hover-ripple:active::after) {
		animation: ripple 0.6s ease-out;
	}
</style>
