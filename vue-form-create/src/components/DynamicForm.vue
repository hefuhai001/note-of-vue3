<template>
  <div class="dynamic-form-wrapper">
    <form-create
      v-model="internalValue"
      :rule="rules"
      :option="mergedOptions"
      @submit="handleSubmit"
      @change="handleChange"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  },
  rules: {
    type: Array,
    required: true
  },
  options: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:modelValue', 'submit', 'change'])

// 双向绑定
const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 合并默认配置
const mergedOptions = computed(() => ({
  form: {
    labelPosition: 'right',
    labelWidth: '120px',
    size: 'default',
    ...props.options.form
  },
  submitBtn: {
    show: true,
    text: '提交',
    type: 'primary',
    ...props.options.submitBtn
  },
  resetBtn: {
    show: true,
    text: '重置',
    ...props.options.resetBtn
  },
  ...props.options
}))

const handleSubmit = (formData) => {
  emit('submit', formData)
}

const handleChange = (field, value) => {
  emit('change', field, value, internalValue.value)
}
</script>