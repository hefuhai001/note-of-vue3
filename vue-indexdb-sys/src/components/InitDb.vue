<template>
  <div></div>
</template>

<script setup>
import {ref} from 'vue';

// 创建一个响应式变量来存储数据
const dataStore = ref(null);

// 定义一个异步函数来初始化IndexedDB
async function initDB() {
  const request = indexedDB.open('myDatabase', 1);

  request.onupgradeneeded = (event) => {
    const db = event.target.result;
    if (!db.objectStoreNames.contains('myStore')) {
      db.createObjectStore('myStore', {keyPath: 'id'});
    }
  };

  request.onsuccess = (event) => {
    const db = event.target.result;
    dataStore.value = {
      addData: (data) => {
        const transaction = db.transaction('myStore', 'readwrite');
        const store = transaction.objectStore('myStore');
        const request = store.add(data);
        request.onsuccess = () => console.log('数据添加成功');
        request.onerror = () => console.log('数据添加失败');
      },
      fetchData: () => {
        const transaction = db.transaction('myStore', 'readonly');
        const store = transaction.objectStore('myStore');
        const request = store.getAll();
        request.onsuccess = () => console.log(request.result);
        request.onerror = () => console.log('数据获取失败');
      }
    };
  };

  request.onerror = (event) => {
    console.log('数据库打开失败');
  };
}

// 在组件挂载时初始化IndexedDB
initDB();
</script>