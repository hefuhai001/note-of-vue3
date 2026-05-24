<template>
  <view class="container">
    <view v-if="!isLoggedIn">
      <view class="scan-container">
        <button type="primary" @click="handleScanLogin" :disabled="isLoading">
          {{ isLoading ? '扫码中...' : '扫码登录' }}
        </button>
      </view>
    </view>

    <view v-else class="user-info">
      <view class="user-card">
        <text class="title">用户信息</text>
        <view class="avatar-container">
          <image :src="userData.avatar" class="avatar" mode="aspectFill" />
        </view>
        <view class="info-container">
          <text class="info-text">姓名：{{ userData.name }}</text>
          <text class="info-text">邮箱：{{ userData.email }}</text>
          <text class="info-text">手机：{{ userData.phone }}</text>
          <text class="info-text">用户ID：{{ userData.id }}</text>
        </view>
        <button type="warn" @click="handleLogout" class="logout-btn">退出登录</button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isLoggedIn: false,
      isLoading: false,
      userData: null,
      fakeUsers: [
        { id: 1, name: '张三', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1', email: 'zhangsan@example.com', phone: '138****1234' },
        { id: 2, name: '李四', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2', email: 'lisi@example.com', phone: '139****5678' },
        { id: 3, name: '王五', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3', email: 'wangwu@example.com', phone: '137****9012' },
        { id: 4, name: '赵六', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4', email: 'zhaoliu@example.com', phone: '136****3456' },
        { id: 5, name: '孙七', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5', email: 'sunqi@example.com', phone: '135****7890' }
      ]
    }
  },
  methods: {
    handleScanLogin() {
      this.isLoading = true
      
      uni.scanCode({
        onlyFromCamera: false,
        scanType: ['barCode', 'qrCode'],
        success: (res) => {
          console.log('扫码成功：', res.result)
          this.handleScanResult(res.result)
        },
        fail: (err) => {
          console.log('扫码失败：', err)
          this.isLoading = false
          uni.showToast({
            title: '扫码失败',
            icon: 'none'
          })
        }
      })
    },
    
    handleScanResult(result) {
      console.log('扫码结果：', result)
      this.isLoading = false
      
      const randomUser = this.fakeUsers[Math.floor(Math.random() * this.fakeUsers.length)]
      this.userData = randomUser
      this.isLoggedIn = true
      
      uni.showToast({
        title: `扫码登录成功！\n欢迎 ${randomUser.name}`,
        icon: 'success',
        duration: 2000
      })
    },
    
    handleLogout() {
      this.isLoggedIn = false
      this.userData = null
      uni.showToast({
        title: '已退出登录',
        icon: 'success'
      })
    }
  }
}
</script>

<style>
.container {
  padding: 40rpx;
  min-height: 100vh;
}

.scan-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 100rpx;
}

.user-info {
  padding: 20rpx;
}

.user-card {
  background: white;
  border-radius: 16rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 40rpx;
  display: block;
  text-align: center;
}

.avatar-container {
  display: flex;
  justify-content: center;
  margin-bottom: 40rpx;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
}

.info-container {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.info-text {
  font-size: 32rpx;
  color: #666;
  line-height: 1.6;
}

.logout-btn {
  margin-top: 40rpx;
}
</style>