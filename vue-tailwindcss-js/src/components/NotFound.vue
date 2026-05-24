<template>
	<div class="not-found-container min-h-screen flex items-center justify-center bg-gray-50">
		<div class="text-center">
			<h1 class="text-9xl font-bold text-gray-400">404</h1>
			<h2 class="text-3xl font-semibold text-gray-700 mb-4">页面未找到</h2>
			<p class="text-gray-600 mb-8">抱歉，您访问的页面不存在或已被移除</p>
			<div class="space-x-4">
				<router-link
					to="/"
					class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
				>
					返回首页
				</router-link>
				<router-link
					to="/manage"
					class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
				>
					管理后台
				</router-link>
			</div>
		</div>
	</div>
</template>

<script setup>
// 404页面组件，用于处理未找到的路由
</script>
