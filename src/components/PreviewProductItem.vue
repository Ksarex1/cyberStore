<script setup>
import Like from "@/assets/img/Like.svg";
import Liked from "@/assets/img/Liked.svg";

defineProps({product: Object})
const emit = defineEmits(["add-to-favorite"]);

const handleAddToFavorite = (item) => {
  emit("add-to-favorite", item);
}
</script>

<template>
  <div class="text-end mb-4">
    <img @click="handleAddToFavorite(product)" class="cursor-pointer"
         :src="!product.isFavorite ? Like : Liked" alt="Like">
  </div>
  <div>
    <img :src="product.img" :alt="product.title">
  </div>
  <div class="max-w-[235px] mt-4">
    <h4 class="text-black font-medium mb-3 whitespace-pre-line">{{ product.title }}</h4>
    <p class="text-2xl font-bold mb-5 ">{{ product.price }}</p>
    <button
        class="bg-black text-white hover:text-black border duration-300 hover:bg-white py-3 px-16 rounded-xl">
      Buy Now
    </button>
  </div>
</template>

<style scoped>

</style>