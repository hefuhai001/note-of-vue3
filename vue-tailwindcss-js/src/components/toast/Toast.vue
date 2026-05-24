<template>
	<div class="toast-container">
		<transition-group name="toast" tag="div">
			<div v-for="toast in toasts" :key="toast.id" :class="['toast', `toast-${toast.type}`]">
				<div class="toast-content">
					<i :class="getIconClass(toast.type)"></i>
					<span class="toast-message">{{ toast.message }}</span>
				</div>
			</div>
		</transition-group>
	</div>
</template>

<script setup>
import { ref } from 'vue';

const toasts = ref([]);

let toastId = 0;

const addToast = (message, type = 'info', duration = 3000) => {
	const id = ++toastId;
	const toast = { id, message, type };

	toasts.value.push(toast);

	setTimeout(() => {
		removeToast(id);
	}, duration);
};

// 支持对象参数的通用方法
const showToast = options => {
	const { message, type = 'info', duration = 3000 } = options;
	addToast(message, type, duration);
};

const removeToast = id => {
	const index = toasts.value.findIndex(toast => toast.id === id);
	if (index !== -1) {
		toasts.value.splice(index, 1);
	}
};

const getIconClass = type => {
	switch (type) {
		case 'success':
			return 'fa fa-check-circle';
		case 'error':
			return 'fa fa-exclamation-circle';
		case 'warning':
			return 'fa fa-exclamation-triangle';
		case 'info':
		default:
			return 'fa fa-info-circle';
	}
};

// 提供全局方法
// 确保 window.$toast 只被赋值一次，结合对象调用和方法调用两种方式
window.$toast = Object.assign(showToast, {
	success: (message, duration) => addToast(message, 'success', duration),
	error: (message, duration) => addToast(message, 'error', duration),
	warning: (message, duration) => addToast(message, 'warning', duration),
	info: (message, duration) => addToast(message, 'info', duration)
});

defineExpose({
	success: (message, duration) => addToast(message, 'success', duration),
	error: (message, duration) => addToast(message, 'error', duration),
	warning: (message, duration) => addToast(message, 'warning', duration),
	info: (message, duration) => addToast(message, 'info', duration)
});
</script>

<style scoped>
.toast-container {
	position: fixed;
	top: 20px;
	right: 20px;
	z-index: 9999;
	width: 300px;
}

.toast {
	margin-bottom: 10px;
	padding: 12px 16px;
	border-radius: 4px;
	box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
	display: flex;
	align-items: center;
	animation-duration: 0.3s;
}

.toast-content {
	display: flex;
	align-items: center;
	width: 100%;
}

.toast-message {
	margin-left: 10px;
	flex: 1;
}

.toast-success {
	background-color: #f0f9eb;
	color: #67c23a;
	border-left: 4px solid #67c23a;
}

.toast-error {
	background-color: #fef0f0;
	color: #f56c6c;
	border-left: 4px solid #f56c6c;
}

.toast-warning {
	background-color: #fdf6ec;
	color: #e6a23c;
	border-left: 4px solid #e6a23c;
}

.toast-info {
	background-color: #edf2fc;
	color: #409eff;
	border-left: 4px solid #409eff;
}

.toast-enter-active {
	animation: toast-in 0.3s;
}

.toast-leave-active {
	animation: toast-out 0.3s;
}

@keyframes toast-in {
	from {
		transform: translateX(100%);
		opacity: 0;
	}
	to {
		transform: translateX(0);
		opacity: 1;
	}
}

@keyframes toast-out {
	from {
		transform: translateX(0);
		opacity: 1;
	}
	to {
		transform: translateX(100%);
		opacity: 0;
	}
}
</style>
