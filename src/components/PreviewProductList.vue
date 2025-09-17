<script setup>
import {ref, onMounted} from 'vue'
import PreviewProductItem from "@/components/PreviewProductItem.vue";

defineProps({products: Array})

const emit = defineEmits(["add-to-favorite"]);

const tabs = ["New Arrival", "Bestseller", "Featured Product"]
const activeTab = ref(0)
const activeTabValue = ref(tabs[0])

// Стили линии
const lineStyle = ref({
  width: '0px',
  left: '0px'
})

// Функция для установки линии под кнопку
const updateLine = (index) => {
  const btns = document.querySelectorAll('.tab-btn')
  const btn = btns[index]
  if (btn) {
    lineStyle.value = {
      width: btn.offsetWidth + 'px',
      left: btn.offsetLeft + 'px'
    }
  }
}

const handleTabClick = (index) => {
  activeTabValue.value = String(tabs[index])
  activeTab.value = index
  updateLine(index)
}

const handleAddToFavorite = (item) => {
  emit("add-to-favorite", item);
}


onMounted(() => {
  updateLine(activeTab.value)
})

</script>

<template>
  <section class="my-8">
    <div class="container">

      <!-- Табовые кнопки -->
      <div class="relative flex gap-8 text-lg font-medium whitespace-nowrap overflow-x-auto">
        <button
            v-for="(tab, index) in tabs"
            :key="index"
            class="tab-btn transition"
            :class="activeTab === index ? 'opacity-100' : 'opacity-50'"
            @click="() => handleTabClick(index)"
        >
          {{ tab }}
        </button>

        <!-- Линия под табами -->
        <div
            class="absolute bottom-0 h-[2px] bg-black transition-all duration-300"
            :style="{ width: lineStyle.width, left: lineStyle.left }"
        ></div>
      </div>

      <!-- Карточки товаров -->
      <div class="mt-8 flex flex-wrap justify-between max-lg:justify-center">
        <div class="py-6 px-4 text-center mb-6"
             v-for="item in products.filter((product)=> product.marketing === activeTabValue)" :key="item.id">
          <PreviewProductItem :product="item" @add-to-favorite="handleAddToFavorite"/>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.tab-btn {
  cursor: pointer;
}

</style>
