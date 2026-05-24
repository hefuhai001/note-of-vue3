<template>
  <view style="height: 100vh">
    <web-view
      :webview-styles="{ height: '100vh' }"
      :src="showUrl"
    ></web-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      showUrl: 'http://localhost:5174',
    }
  }
}
</script>