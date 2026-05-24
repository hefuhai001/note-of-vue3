<template>
	<div class="bubble-test-container">
		<h1>Bubble 组件测试页面</h1>

		<div class="test-section">
			<h2>基本用法</h2>
			<div class="test-item">
				<Bubble content="这是一个基本的气泡提示">
					<button class="test-button">悬停显示气泡</button>
				</Bubble>
			</div>
		</div>

		<div class="test-section">
			<h2>不同位置测试</h2>
			<div class="position-test-container">
				<div class="position-test-item">
					<Bubble content="顶部气泡" position="top">
						<button class="test-button">顶部</button>
					</Bubble>
				</div>
				<div class="position-test-item">
					<Bubble content="底部气泡" position="bottom">
						<button class="test-button">底部</button>
					</Bubble>
				</div>
				<div class="position-test-item">
					<Bubble content="左侧气泡" position="left">
						<button class="test-button">左侧</button>
					</Bubble>
				</div>
				<div class="position-test-item">
					<Bubble content="右侧气泡" position="right">
						<button class="test-button">右侧</button>
					</Bubble>
				</div>
			</div>
		</div>

		<div class="test-section">
			<h2>不同内容长度测试</h2>
			<div class="test-item">
				<Bubble content="短内容">
					<button class="test-button">短内容气泡</button>
				</Bubble>
			</div>
			<div class="test-item">
				<Bubble
					content="这是一个很长的气泡内容，用于测试气泡组件在内容较多时的表现效果。气泡应该能够正确显示长文本内容，并且不会超出设定的最大宽度。">
					<button class="test-button">长内容气泡</button>
				</Bubble>
			</div>
		</div>

		<div class="test-section">
			<h2>自定义最大宽度</h2>
			<div class="test-item">
				<Bubble content="自定义最大宽度为200px" :maxWidth="'200px'">
					<button class="test-button">200px 宽度</button>
				</Bubble>
			</div>
			<div class="test-item">
				<Bubble content="自定义最大宽度为400px，这应该比默认的300px更宽，可以更好地适应较长的内容显示。"
						:maxWidth="'400px'">
					<button class="test-button">400px 宽度</button>
				</Bubble>
			</div>
		</div>

		<div class="test-section">
			<h2>自定义最小宽度</h2>
			<div class="test-item">
				<Bubble content="自定义最大宽度为200px" :min-width="'200px'" :maxWidth="'200px'">
					<button class="test-button">200px 宽度</button>
				</Bubble>
			</div>
			<div class="test-item">
				<Bubble content="自定义最大宽度为400px，这应该比默认的300px更宽，可以更好地适应较长的内容显示。"
						:min-width="'400px'" :maxWidth="'400px'">
					<button class="test-button">400px 宽度</button>
				</Bubble>
			</div>
		</div>

		<div class="test-section">
			<h2>复杂内容测试</h2>
			<div class="test-item">
				<Bubble content="多行文本\n第二行\n第三行" position="top">
					<button class="test-button">多行文本气泡</button>
				</Bubble>
			</div>
		</div>

		<div class="test-section">
			<h2>在不同元素上使用</h2>
			<div class="test-item">
				<Bubble content="在链接上使用气泡提示">
					<a href="#" class="test-link">这是一个链接</a>
				</Bubble>
			</div>
			<div class="test-item">
				<Bubble content="在图片上使用气泡提示" position="bottom">
					<div class="test-image">图片</div>
				</Bubble>
			</div>
			<div class="test-item">
				<Bubble content="在文字上使用气泡提示">
					<span class="test-span">这是文字</span>
				</Bubble>
			</div>
		</div>
	</div>
</template>

<script setup>
import Bubble from '@/components/Bubble.vue'
</script>

<style scoped>
.bubble-test-container {
	padding: 20px;
	max-width: 1200px;
	margin: 0 auto;
}

h1 {
	color: #333;
	margin-bottom: 20px;
}

h2 {
	color: #555;
	margin: 20px 0 10px 0;
}

.test-section {
	margin-bottom: 30px;
	padding: 20px;
	border: 1px solid #eee;
	border-radius: 8px;
	background-color: #fafafa;
}

.test-item {
	margin: 10px 0;
	display: flex;
	align-items: center;
}

.position-test-container {
	display: flex;
	gap: 20px;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
}

.position-test-item {
	display: inline-block;
}

.test-button {
	padding: 8px 16px;
	background-color: #409eff;
	color: white;
	border: none;
	border-radius: 4px;
	cursor: pointer;
	transition: background-color 0.3s;
}

.test-button:hover {
	background-color: #66b1ff;
}

.test-link {
	color: #409eff;
	text-decoration: underline;
}

.test-span {
	background-color: #e6f7ff;
	padding: 4px 8px;
	border-radius: 4px;
}

.test-image {
	width: 80px;
	height: 60px;
	background-color: #f0f0f0;
	border: 1px solid #ccc;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 4px;
}
</style>
