<script setup>
import {onMounted, ref, watch} from "vue";
import PreviewProductItem from "@/components/PreviewProductItem.vue";

const props = defineProps({products: Array});

const emit = defineEmits(["add-to-favorite"]);
const handleAddToFavorite = (item) => {
  emit("add-to-favorite", item);
}

const itemsDiscounted = ref([]);

watch(
    () => props.products,
    (newProducts) => {
      itemsDiscounted.value = newProducts
          .filter((product) => product.discount === "50%")
          .slice(0, 4);
    },
    {immediate: true}
);


</script>


<template>
  <section class="my-20">
    <div class="container">
      <h2 class="text-2xl mb-8">Discounts up to -50%</h2>
      <div class="flex flex-wrap justify-between max-lg:justify-center">
        <div v-for="item in itemsDiscounted" :key="item.id" class="py-6 px-4 text-center mb-6">
          <PreviewProductItem :product="item" @add-to-favorite="handleAddToFavorite"/>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>