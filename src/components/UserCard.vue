<!-- src/components/UserCard.vue -->
<script setup>
// 1. 定義接收的 Props
const props = defineProps({
    userName: {
        type: String,
        required: true
    },
    userRole: {
        type: String,
        default: '一般會員'
    },
    isOnline: {
        type: Boolean,
        default: false
    }
})

// 2. 定義發送的 Emits
const emit = defineEmits(['toggle-status', 'delete-user'])

const handleStatusClick = () => {
    // 發送事件給父元件
    emit('toggle-status')
}
</script>

<template>
    <div class="user-card">
        <div class="info">
            <h4>{{ userName }} <span class="role">({{ userRole }})</span></h4>
            <p>狀態：{{ isOnline ? '🟢 線上' : '🔴 離線' }}</p>
        </div>

        <div class="actions">
            <button @click="handleStatusClick">切換狀態</button>
            <button class="danger" @click="emit('delete-user')">刪除</button>
        </div>
    </div>
</template>

<style scoped>
.user-card {
    border: 1px solid #e0e0e0;
    padding: 12px;
    border-radius: 6px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.role {
    font-size: 0.85rem;
    color: #666;
}

.danger {
    background-color: #ff4d4f;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
}

button {
    padding: 6px 12px;
    border-radius: 4px;
    border: 1px solid #ccc;
    cursor: pointer;
    margin-left: 6px;
}
</style>
