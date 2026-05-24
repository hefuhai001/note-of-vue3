import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    name: '',
    email: '',
    preferences: {
      theme: 'light',
      language: 'zh-CN',
      notifications: true
    },
    lastLogin: null,
    loginCount: 0
  }),

  getters: {
    isLoggedIn: (state) => !!state.name,
    userInfo: (state) => {
      return {
        name: state.name,
        email: state.email,
        lastLogin: state.lastLogin,
        loginCount: state.loginCount
      }
    }
  },

  actions: {
    login(userData) {
      this.name = userData.name
      this.email = userData.email
      this.lastLogin = new Date().toISOString()
      this.loginCount += 1
    },
    
    logout() {
      this.name = ''
      this.email = ''
      this.lastLogin = null
    },
    
    updatePreferences(newPreferences) {
      this.preferences = { ...this.preferences, ...newPreferences }
    },
    
    updateProfile(profileData) {
      if (profileData.name) this.name = profileData.name
      if (profileData.email) this.email = profileData.email
    }
  },

  persist: {
    key: 'user-store',
    storage: localStorage,
    paths: ['name', 'email', 'preferences', 'lastLogin', 'loginCount']
  }
})