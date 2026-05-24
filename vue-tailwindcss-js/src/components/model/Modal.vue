<template>
	<div class="modal-overlay" v-if="currentModal">
		<div class="modal-container" @click.stop>
			<div class="modal-content">
				<!-- 模态框头部 -->
				<div
					class="modal-header"
					v-if="currentModal.title || currentModal.showClose !== false"
				>
					<h3 class="modal-title" v-if="currentModal.title">{{ currentModal.title }}</h3>
					<button
						class="modal-close"
						@click="closeModal"
						v-if="currentModal.showClose !== false"
					>
						<i class="fa fa-times"></i>
					</button>
				</div>

				<!-- 模态框内容 -->
				<div class="modal-body">
					<div v-if="currentModal.content" v-html="currentModal.content"></div>
					<slot v-else :data="currentModal.data"></slot>
				</div>

				<!-- 模态框底部按钮 -->
				<div class="modal-footer" v-if="currentModal.showFooter !== false">
					<button
						class="modal-btn modal-btn-cancel"
						@click="cancelModal"
						v-if="currentModal.showCancelButton !== false"
					>
						{{ currentModal.cancelButtonText || '取消' }}
					</button>
					<button
						class="modal-btn modal-btn-confirm"
						@click="confirmModal"
						:class="currentModal.confirmButtonClass || 'btn-primary'"
					>
						{{ currentModal.confirmButtonText || '确定' }}
					</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const currentModal = ref(null);
const modalQueue = ref([]);

// 显示模态框
const showModal = options => {
	const defaultOptions = {
		title: '',
		content: '',
		showClose: true,
		showFooter: true,
		showCancelButton: true,
		confirmButtonText: '确定',
		cancelButtonText: '取消',
		confirmButtonClass: 'btn-primary',
		onConfirm: null,
		onCancel: null,
		data: null
	};

	const modalOptions = { ...defaultOptions, ...options };
	modalQueue.value.push(modalOptions);
	currentModal.value = modalOptions;
};

// 关闭模态框
const closeModal = () => {
	if (currentModal.value && currentModal.value.onCancel) {
		currentModal.value.onCancel();
	}

	modalQueue.value.pop();
	currentModal.value =
		modalQueue.value.length > 0 ? modalQueue.value[modalQueue.value.length - 1] : null;
};

// 确认模态框
const confirmModal = () => {
	if (currentModal.value && currentModal.value.onConfirm) {
		currentModal.value.onConfirm();
	}

	modalQueue.value.pop();
	currentModal.value =
		modalQueue.value.length > 0 ? modalQueue.value[modalQueue.value.length - 1] : null;
};

// 取消模态框
const cancelModal = () => {
	if (currentModal.value && currentModal.value.onCancel) {
		currentModal.value.onCancel();
	}

	modalQueue.value.pop();
	currentModal.value =
		modalQueue.value.length > 0 ? modalQueue.value[modalQueue.value.length - 1] : null;
};

// 点击遮罩层关闭模态框
const handleOverlayClick = e => {
	if (e.target.classList.contains('modal-overlay')) {
		closeModal();
	}
};

// ESC键关闭模态框
const handleEscKey = e => {
	if (e.key === 'Escape' && currentModal.value) {
		closeModal();
	}
};

onMounted(() => {
	// 添加事件监听器
	document.addEventListener('keydown', handleEscKey);
});

onUnmounted(() => {
	// 移除事件监听器
	document.removeEventListener('keydown', handleEscKey);
});

// 提供全局方法
// 确保 window.$modal 只被赋值一次，结合对象调用和方法调用两种方式
window.$modal = Object.assign(showModal, {
	show: showModal,
	alert: (content, title = '提示', onConfirm = null) => {
		showModal({
			title,
			content,
			showCancelButton: false,
			confirmButtonText: '确定',
			onConfirm
		});
	},
	confirm: (content, title = '确认', onConfirm = null, onCancel = null) => {
		showModal({
			title,
			content,
			onConfirm,
			onCancel
		});
	},
	// 支持对象参数的调用方式
	default: options => showModal(options)
});
</script>

<style scoped>
.modal-overlay {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: rgba(0, 0, 0, 0.5);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 10000;
}

.modal-container {
	background: white;
	border-radius: 8px;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
	max-width: 90%;
	max-height: 90%;
	overflow: auto;
	animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
	from {
		opacity: 0;
		transform: scale(0.7);
	}
	to {
		opacity: 1;
		transform: scale(1);
	}
}

.modal-content {
	min-width: 300px;
	max-width: 500px;
}

.modal-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 16px 20px;
	border-bottom: 1px solid #eaeaea;
}

.modal-title {
	margin: 0;
	font-size: 16px;
	font-weight: 600;
	color: #333;
}

.modal-close {
	background: none;
	border: none;
	font-size: 18px;
	cursor: pointer;
	color: #999;
	padding: 0;
	width: 30px;
	height: 30px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	transition: background-color 0.2s;
}

.modal-close:hover {
	background-color: #f5f5f5;
	color: #333;
}

.modal-body {
	padding: 20px;
	color: #666;
	line-height: 1.6;
}

.modal-footer {
	display: flex;
	justify-content: flex-end;
	padding: 16px 20px;
	gap: 10px;
	border-top: 1px solid #eaeaea;
}

.modal-btn {
	padding: 8px 16px;
	border: none;
	border-radius: 4px;
	cursor: pointer;
	font-size: 14px;
	transition: background-color 0.2s;
}

.modal-btn-cancel {
	background-color: #f5f5f5;
	color: #666;
}

.modal-btn-cancel:hover {
	background-color: #e0e0e0;
}

.modal-btn-confirm {
	background-color: #409eff;
	color: white;
}

.modal-btn-confirm:hover {
	background-color: #337ecc;
}

.btn-primary {
	background-color: #409eff;
}

.btn-success {
	background-color: #67c23a;
}

.btn-warning {
	background-color: #e6a23c;
}

.btn-danger {
	background-color: #f56c6c;
}
</style>
