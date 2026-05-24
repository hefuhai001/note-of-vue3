<template>
  <div>
    <button @click="exportDataAsZip">Export Data to Zip</button>
    <button @click="exportPhotoAsZip">Export Photo to Zip</button>
  </div>
</template>

<script setup>
import {useZip} from './utils/useZip';

const {createZipAndDownload, zipFiles} = useZip();

const exportDataAsZip = () => {
  const data = [
    {name: 'John', age: 30, city: 'New York'},
    {name: 'Mike', age: 25, city: 'Chicago'},
    {name: 'Sara', age: 28, city: 'Los Angeles'}
  ];
  createZipAndDownload(data);
};

const exportPhotoAsZip = async () => {
  // 图片的链接
  const photoUrl = 'https://statics.moonshot.cn/kimi-chat/favicon.ico'; // 替换为实际的图片链接
  try {
    // 使用fetch API从链接下载图片
    const response = await fetch(photoUrl);
    const blob = await response.blob(); // 将响应体转换为Blob对象
    // 创建文件数组，包含下载的图片文件
    const files = [
      {
        name: 'favicon.ico', // 假设图片文件名为photo.jpg
        content: blob // 直接使用Blob对象
      }
    ];

    // 调用封装的方法，创建zip并下载
    zipFiles(files, 'data.zip');
  } catch (error) {
    console.error('Error downloading or creating zip:', error);
  }
};
</script>