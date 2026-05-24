<template>
    <div class="advanced-demo">
        <h2>🔧 封装组件使用示例</h2>

        <DynamicForm v-model="formData" :rules="advancedRules" :options="formOptions" @submit="handleSubmit"
            @change="handleFieldChange" />

        <div class="result">
            <h3>实时数据：</h3>
            <pre>{{ formData }}</pre>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import DynamicForm from './DynamicForm.vue'

const formData = ref({
    productName: 'iPhone 15',
    price: 5999
})

const formOptions = {
    form: {
        labelWidth: '140px',
        size: 'large'
    },
    submitBtn: {
        text: '保存商品',
        type: 'success'
    }
}

// 复杂表单规则（含联动）
const advancedRules = [
    {
        type: 'input',
        field: 'productName',
        title: '商品名称',
        validate: [{ required: true, message: '请输入商品名称' }]
    },
    {
        type: 'inputNumber',
        field: 'price',
        title: '价格',
        props: {
            min: 0,
            precision: 2
        },
        validate: [{ required: true, message: '请输入价格' }]
    },
    {
        type: 'select',
        field: 'category',
        title: '分类',
        value: 'electronics',
        options: [
            { label: '电子产品', value: 'electronics' },
            { label: '服装', value: 'clothing' },
            { label: '食品', value: 'food' }
        ],
        control: [
            {
                handle: (val) => val === 'electronics',
                rule: [
                    {
                        type: 'input',
                        field: 'brand',
                        title: '品牌',
                        props: { placeholder: '如：Apple, Samsung' }
                    }
                ]
            }
        ]
    },
    {
        type: 'switch',
        field: 'inStock',
        title: '是否现货',
        value: true
    },
    {
        type: 'textarea',
        field: 'description',
        title: '商品描述',
        props: {
            rows: 4,
            placeholder: '请输入详细描述...'
        }
    }
]

const handleSubmit = (data) => {
    console.log('提交数据：', data)
    alert('提交成功！')
}

const handleFieldChange = (field, value, allData) => {
    console.log(`字段 ${field} 变更为：`, value)
}
</script>

<style scoped>
.advanced-demo {
    max-width: 800px;
    margin: 50px auto;
    padding: 30px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.result {
    margin-top: 30px;
    padding: 20px;
    background: #f5f5f5;
    border-radius: 8px;
}
</style>