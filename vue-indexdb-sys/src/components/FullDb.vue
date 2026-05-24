<template>
  <div>
    <button @click="writeDataToDB">写入数据</button>
    <button @click="readAllDataFromDB">读取所有数据</button>
    <button @click="deleteSpecificData">删除特定数据</button>
    <button @click="updateSpecificData">修改特定数据</button>
  </div>
</template>

<script setup>
import {ref} from 'vue';

// 响应式变量，用于存储数据库打开请求的结果
const db = ref(null);

// 写入数据到IndexedDB的函数
const writeDataToDB = async () => {
  if (!db.value) {
    console.log('数据库未初始化或打开失败');
    return;
  }

  try {
    // 打开一个事务，指定要读写的存储空间
    const transaction = db.value.transaction(['myStore'], 'readwrite');
    // 获取存储空间
    const store = transaction.objectStore('myStore');
    // 添加数据到存储空间
    const request = store.add({id: Date.now(), data: 'Hello, world!'});

    request.onsuccess = function () {
      console.log('数据写入成功');
    };

    request.onerror = function (event) {
      console.error('数据写入失败', event.target.error);
    };
  } catch (error) {
    console.error('写入数据时发生错误', error);
  }
};

// 从IndexedDB读取所有数据的函数
const readAllDataFromDB = async () => {
  if (!db.value) {
    console.log('数据库未初始化或打开失败');
    return;
  }

  try {
    // 打开一个事务，指定要读取的存储空间
    const transaction = db.value.transaction(['myStore'], 'readonly');
    // 获取存储空间
    const store = transaction.objectStore('myStore');
    // 获取所有数据
    const request = store.getAll();

    request.onsuccess = function (event) {
      console.log('数据库中的数据:', event.target.result);
    };

    request.onerror = function (event) {
      console.error('数据读取失败', event.target.error);
    };
  } catch (error) {
    console.error('读取数据时发生错误', error);
  }
};

// 删除特定数据的函数
const deleteSpecificData = async () => {
  if (!db.value) {
    console.log('数据库未初始化或打开失败');
    return;
  }

  try {
    // 打开一个事务，指定要读写的存储空间
    const transaction = db.value.transaction(['myStore'], 'readwrite');
    // 获取存储空间
    const store = transaction.objectStore('myStore');
    // 假设要删除的数据ID为'id'
    const idToDelete = 1;
    // 删除特定ID的数据
    const request = store.delete(idToDelete);

    request.onsuccess = function () {
      console.log('数据删除成功');
    };

    request.onerror = function (event) {
      console.error('数据删除失败', event.target.error);
    };
  } catch (error) {
    console.error('删除数据时发生错误', error);
  }
};

// 修改特定数据的函数
const updateSpecificData = async () => {
  if (!db.value) {
    console.log('数据库未初始化或打开失败');
    return;
  }

  try {
    // 打开一个事务，指定要读写的存储空间
    const transaction = db.value.transaction(['myStore'], 'readwrite');
    // 获取存储空间
    const store = transaction.objectStore('myStore');
    // 假设要修改的数据ID为'some-id'
    const idToUpdate = 1;
    // 获取要修改的数据
    const getRequest = store.get(idToUpdate);

    getRequest.onsuccess = function (event) {
      const data = event.target.result;
      if (data) {
        // 修改数据
        data.data = 'Updated data';
        const putRequest = store.put(data);

        putRequest.onsuccess = function () {
          console.log('数据更新成功');
        };

        putRequest.onerror = function (event) {
          console.error('数据更新失败', event.target.error);
        };
      } else {
        console.log('未找到要更新的数据');
      }
    };

    getRequest.onerror = function (event) {
      console.error('获取数据失败', event.target.error);
    };
  } catch (error) {
    console.error('更新数据时发生错误', error);
  }
};

// 初始化IndexedDB的函数
const initDB = async () => {
  try {
    // 打开IndexedDB数据库，如果不存在则创建
    db.value = await new Promise((resolve, reject) => {
      const request = indexedDB.open('myDatabase', 1);

      request.onupgradeneeded = function (event) {
        const db = event.target.result;
        if (!db.objectStoreNames.contains('myStore')) {
          db.createObjectStore('myStore', {keyPath: 'id'});
        }
      };

      request.onsuccess = function (event) {
        resolve(event.target.result);
      };

      request.onerror = function (event) {
        reject('数据库打开失败');
      };
    });
  } catch (error) {
    console.error('数据库初始化失败', error);
  }
};

// 在组件挂载时初始化IndexedDB
initDB();
</script>