<script setup>
import Offers from "@/components/Offers.vue";
import PreviewProductList from "@/components/PreviewProductList.vue";
import Welcome from "@/components/Welcome.vue";
import BrowseCategory from "@/components/BrowseCategory.vue";
import NewProductList from "@/components/NewProductList.vue";
import DiscountList from "@/components/DiscountList.vue";
import BigSale from "@/components/BigSale.vue";

defineProps({auth: Boolean, products: Array})

const emit = defineEmits(["add-notification", "add-to-favorite"]);

const handleAddNotification = (title, description, type) => {
  emit("add-notification", title, description, type);
};
const handleAddToFavorite = (item) => {
  emit("add-to-favorite", item);
}
</script>

<template>
  <Welcome/>
  <Offers/>
  <BrowseCategory/>
  <PreviewProductList :auth="auth" @add-notification="handleAddNotification" :products="products"
                   @add-to-favorite="handleAddToFavorite"/>
  <NewProductList/>
  <DiscountList :products="products" @add-to-favorite="handleAddToFavorite"/>
  <BigSale/>
</template>

<style scoped>

</style>