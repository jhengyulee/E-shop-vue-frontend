<script setup>
defineProps({
    isOpen: {
        type: Boolean,
        default: false
    },
    title: {
        type: String,
        default: '提示訊息'
    }
})

const emit = defineEmits(['close'])
</script>

<template>
    <!-- 只有在 isOpen 為 true 時顯示 -->
    <div v-if="isOpen" class="modal-backdrop" @click.self="emit('close')">
        <div class="modal-box">
            <!-- 標題頭部 -->
            <div class="modal-header">
                <h3>{{ title }}</h3>
                <button class="close-btn" @click="emit('close')">✕</button>
            </div>

            <!-- 主要內容 (預設插槽) -->
            <div class="modal-content">
                <slot>這是預設內容...</slot>
            </div>

            <!-- 底部操作區 (具名插槽) -->
            <div class="modal-footer" v-if="$slots.footer">
                <slot name="footer"></slot>
            </div>
        </div>
    </div>
</template>

<style scoped>
.modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal-box {
    background: white;
    border-radius: 8px;
    width: 90%;
    max-width: 400px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    overflow: hidden;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    background: #f8f9fa;
    border-bottom: 1px solid #eee;
}

.close-btn {
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
}

.modal-content {
    padding: 16px;
}

.modal-footer {
    padding: 12px 16px;
    background: #f8f9fa;
    border-top: 1px solid #eee;
    text-align: right;
}
</style>
