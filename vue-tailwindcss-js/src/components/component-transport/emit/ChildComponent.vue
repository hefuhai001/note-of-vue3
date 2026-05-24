<template>
  <div>{{ parentMsg }}</div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  parentMsg: String
});

// interface Props {
//   parentMsg: String
//   onAppend?: Function;
// }
// defineProps<Props>();
</script>