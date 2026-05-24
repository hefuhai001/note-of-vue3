<template>
    <ChildComponent />
</template>
  
<script setup>
import { provide, ref } from 'vue';
import ChildComponent from './ChildComponent.vue';

const sharedData = ref('Shared Data');
provide('sharedData', sharedData);
</script>