<script setup>
defineProps({item: Object})
const emit = defineEmits(["close-notificate"]);

const handleCloseNotificate = (item) => {
  emit("close-notificate", item);
}

</script>

<template>
  <svg v-if="!item.type" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5" stroke="#ff6b6b" stroke-width="1.5" stroke-linecap="round"/>
  </svg>

  <svg v-if="item.type" width="18" height="18" viewBox="0 0 18 18" fill="green" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.5 8.31V9a7.5 7.5 0 1 1-4.447-6.855M16.5 3 9 10.508l-2.25-2.25" stroke="#78dcca" stroke-width="1.5"
          stroke-linecap="round" stroke-linejoin="round"/>
  </svg>

  <div class="flex justify-between items-center w-full gap-4">
    <div>
      <h3 class="text-gray-700 font-medium">{{ item.title }}</h3>
      <p class="text-gray-500">{{ item.description }}</p>
    </div>

    <button @click="handleCloseNotificate(item.id)" type="button" aria-label="close"
            class="inline-flex active:scale-95 transition">

      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect y="12.532" width="17.498" height="2.1" rx="1.05" transform="rotate(-45.74 0 12.532)" fill="#7d838b"
              fill-opacity=".7"/>
        <rect x="12.531" y="13.914" width="17.498" height="2.1" rx="1.05" transform="rotate(-135.74 12.531 13.914)"
              fill="#7d838b" fill-opacity=".7"/>
      </svg>
    </button>
  </div>
</template>

<style scoped>


</style>