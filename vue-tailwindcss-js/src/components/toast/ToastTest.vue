<template>
	<div class="toast-test p-6">
		<h1 class="text-2xl font-bold mb-6">Toast 组件测试</h1>

		<div class="space-y-4">
			<button
				@click="showSuccessToast"
				class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
			>
				显示成功提示 (旧方式)
			</button>

			<button
				@click="showErrorToast"
				class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
			>
				显示错误提示 (旧方式)
			</button>

			<button
				@click="showWarningToast"
				class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
			>
				显示警告提示 (旧方式)
			</button>

			<button
				@click="showInfoToast"
				class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
			>
				显示信息提示 (旧方式)
			</button>

			<!-- 新的调用方式测试 -->
			<button
				@click="showObjectToast"
				class="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
			>
				显示对象调用提示 (新方式)
			</button>

			<button
				@click="showObjectToastSuccess"
				class="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
			>
				显示对象调用成功提示
			</button>

			<button
				@click="showObjectToastCustomDuration"
				class="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600"
			>
				显示对象调用自定义时长提示
			</button>
		</div>
	</div>
</template>

<script setup>
import { onMounted } from 'vue';

const showSuccessToast = () => {
	window.$toast.success('这是一个成功提示！');
};

const showErrorToast = () => {
	window.$toast.error('这是一个错误提示！');
};

const showWarningToast = () => {
	window.$toast.warning('这是一个警告提示！');
};

const showInfoToast = () => {
	window.$toast.info('这是一个信息提示！');
};

// 新的调用方式测试
const showObjectToast = () => {
	window.$toast({ message: '这是一个对象调用提示！', type: 'info', duration: 2000 });
};

const showObjectToastSuccess = () => {
	window.$toast({ message: '成功！', type: 'success', duration: 1000 });
};

const showObjectToastCustomDuration = () => {
	window.$toast({ message: '自定义时长提示', type: 'warning', duration: 3000 });
};

// 组件挂载后立即显示一个测试提示
onMounted(() => {
	showInfoToast();
});
</script>
