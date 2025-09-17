<script setup>
import Btn_Shop from "@/components/UI-components/Btn_Shop.vue";

defineProps({item: Object})
</script>

<template>
  <div class="flex flex-col pt-12 pb-14 px-8 max-[1500px]:w-screen" :style="{backgroundColor: item.bg}">
    <div>
      <img :src="item.img" :alt="item.title">
    </div>
    <div class=" mt-12" :style="item.title === 'Macbook Pro' ? {color:'#fff'} : {}">
      <h3 class="text-3xl font-light">{{ item.title }}</h3>
      <p class="mb-4 mt-4 text-sm">{{ item.description }}</p>
      <div>
        <Btn_Shop :class="[
    '!border-black',
    item.title === 'Macbook Pro' ? '!border-white text-white' : ''
  ]"/>

      </div>
    </div>
  </div>
</template>

<style scoped>
p {
  color: #909090
}

.mac {
  border: white !important;
}
</style>