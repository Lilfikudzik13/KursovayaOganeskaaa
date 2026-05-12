<script setup>
defineProps({
  active: { type: Boolean, default: false },
})

defineEmits(['toggle'])
</script>

<template>
  <button class="btn" :class="{ active }" type="button" @click="$emit('toggle')">
    <span v-if="active">Убрать</span>
    <span v-else>В избранное</span>
  </button>
</template>

<style scoped>
.btn {
  border: 0;
  background: #1f1f1f;
  color: white;
  padding: 9px 14px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.btn:hover {
  background: #1f1f1f;
}

.btn.active {
  background: #1f1f1f;
}
</style>

