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
  background: linear-gradient(135deg, #4a4a4a, #111111);
  color: white;
  padding: 9px 14px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(17, 17, 17, 0.22);
}

.btn:hover {
  background: linear-gradient(135deg, #5b5b5b, #1f1f1f);
}

.btn.active {
  background: linear-gradient(135deg, #777777, #303030);
  box-shadow: 0 8px 18px rgba(17, 17, 17, 0.18);
}
</style>

