<template>
	<div class="modal-test p-6">
		<h1 class="text-2xl font-bold mb-6">Modal 组件测试</h1>

		<div class="space-y-4">
			<button
				@click="showAlert"
				class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
			>
				Alert 模式
			</button>

			<button
				@click="showConfirm"
				class="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
			>
				Confirm 模式
			</button>

			<button
				@click="showCustomModal"
				class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
			>
				自定义模态框
			</button>

			<button
				@click="showObjectModal"
				class="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
			>
				对象参数调用 (新方式)
			</button>

			<button
				@click="showComplexModal"
				class="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600"
			>
				复杂内容模态框
			</button>
		</div>
	</div>
</template>

<script setup>
const showAlert = () => {
	window.$modal.alert('这是一个警告信息！', '提示', () => {
		window.$toast.success('您点击了确定');
	});
};

const showConfirm = () => {
	window.$modal.confirm(
		'您确定要执行此操作吗？',
		'确认',
		() => {
			window.$toast.success('您点击了确定');
		},
		() => {
			window.$toast.info('您点击了取消');
		}
	);
};

const showCustomModal = () => {
	window.$modal.show({
		title: '自定义模态框',
		content: '这是自定义内容的模态框',
		confirmButtonText: '确认操作',
		cancelButtonText: '取消操作',
		confirmButtonClass: 'btn-danger',
		onConfirm: () => {
			window.$toast.success('执行确认操作');
		},
		onCancel: () => {
			window.$toast.info('取消操作');
		}
	});
};

const showObjectModal = () => {
	// 使用对象参数的调用方式
	window.$modal({
		title: '对象参数模态框',
		content: '这是使用对象参数调用的模态框',
		confirmButtonText: '好的',
		onConfirm: () => {
			window.$toast.success('通过对象参数方式调用成功！');
		}
	});
};

const showComplexModal = () => {
	window.$modal({
		title: '复杂内容示例',
		content:
			'<p>这是一个包含 <strong>HTML</strong> 格式的模态框。</p><p>支持多行内容显示。</p>',
		showCancelButton: true,
		confirmButtonText: '提交',
		cancelButtonText: '暂不处理',
		confirmButtonClass: 'btn-success',
		onConfirm: () => {
			window.$toast.success('复杂内容模态框确认操作');
		},
		onCancel: () => {
			window.$toast.warning('复杂内容模态框取消操作');
		}
	});
};
</script>
