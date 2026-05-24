<template>
	<div class="bubble-container" @mouseenter="showBubble = true" @mouseleave="showBubble = false">
		<slot></slot>
		<transition name="fade">
			<div v-if="showBubble && content" class="bubble-tooltip" :style="bubbleStyle">
				<div class="bubble-content">{{ content }}</div>
				<div class="bubble-arrow" :style="arrowStyle"></div>
			</div>
		</transition>
	</div>
</template>

<script setup>
import {ref, computed} from 'vue'

const props = withDefaults(defineProps(), {
	position: 'top',
	minWidth: '100px',
	maxWidth: '300px'
})

const showBubble = ref(false)

// 计算气泡框的位置样式
const bubbleStyle = computed(() => {
	const styles= {
		minWidth: props.minWidth,
		position: 'absolute',
		zIndex: '1000',
		display:'flex',
		justifyContent: 'center',
		alignItems: 'center',
		maxWidth: props.maxWidth,
		backgroundColor: '#333',
		color: '#fff',
		padding: '8px 12px',
		borderRadius: '4px',
		fontSize: '14px',
		whiteSpace: 'pre-wrap',
		wordWrap: 'break-word',
		boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
	}

	// 根据位置设置具体样式
	switch (props.position) {
		case 'top':
			styles.bottom = '100%'
			styles.left = '50%'
			styles.transform = 'translateX(-50%) translateY(-8px)'
			break
		case 'bottom':
			styles.top = '100%'
			styles.left = '50%'
			styles.transform = 'translateX(-50%) translateY(8px)'
			break
		case 'left':
			styles.right = '100%'
			styles.top = '50%'
			styles.transform = 'translateY(-50%) translateX(-8px)'
			break
		case 'right':
			styles.left = '100%'
			styles.top = '50%'
			styles.transform = 'translateY(-50%) translateX(8px)'
			break
	}

	return styles
})

// 计算箭头样式
const arrowStyle = computed(() => {
	const styles= {
		position: 'absolute',
		width: '0',
		height: '0'
	}

	switch (props.position) {
		case 'top':
			styles.top = '100%'
			styles.left = '50%'
			styles.transform = 'translateX(-50%)'
			styles.borderLeft = '6px solid transparent'
			styles.borderRight = '6px solid transparent'
			styles.borderTop = '6px solid #333'
			break
		case 'bottom':
			styles.bottom = '100%'
			styles.left = '50%'
			styles.transform = 'translateX(-50%)'
			styles.borderLeft = '6px solid transparent'
			styles.borderRight = '6px solid transparent'
			styles.borderBottom = '6px solid #333'
			break
		case 'left':
			styles.left = '100%'
			styles.top = '50%'
			styles.transform = 'translateY(-50%)'
			styles.borderTop = '6px solid transparent'
			styles.borderBottom = '6px solid transparent'
			styles.borderLeft = '6px solid #333'
			break
		case 'right':
			styles.right = '100%'
			styles.top = '50%'
			styles.transform = 'translateY(-50%)'
			styles.borderTop = '6px solid transparent'
			styles.borderBottom = '6px solid transparent'
			styles.borderRight = '6px solid #333'
			break
	}

	return styles
})
</script>

<style scoped>
.bubble-container {
	position: relative;
	display: inline-block;
}

.bubble-tooltip {
	margin: 0;
}

.fade-enter-active, .fade-leave-active {
	transition: opacity 0.3s;
}

.fade-enter-from, .fade-leave-to {
	opacity: 0;
}
</style>
