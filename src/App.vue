<script setup>
import {onMounted, ref, watch} from "vue";
import axios from "axios";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import Notifications from "@/components/Notifications.vue";

const dataProducts = ref([]);
const isAuthenticated = ref(false);
const notifications = ref([]);
const countFavorites = ref(0);

const getUserId = () => localStorage.getItem("access_token");

const addNewNotification = (title, description, type) => {
  const id = Date.now();
  notifications.value.push({ id, title, description, type });
  setTimeout(() => removeNotification(id), 6000);
};

const createAuthToken = (user) => {
  if (user?.id) {
    isAuthenticated.value = true;
    localStorage.setItem("access_token", user.id);
  }
};

const fetchData = async () => {
  try {
    const { data: products } = await axios.get("https://69822b1fd9de8ddf.mokky.dev/item");
    const { data: favorites } = await axios.get("https://69822b1fd9de8ddf.mokky.dev/favorites");

    dataProducts.value = products.map(product => ({
      ...product,
      isFavorite: favorites.some(fav => fav.productId === product.id && fav.userId === getUserId())
    }));
  } catch (e) {
    console.error(e);
  }
};

const getCountFavorites = async () => {
  try {
    const { data: favorites } = await axios.get(
        `https://69822b1fd9de8ddf.mokky.dev/favorites?userId=${getUserId()}`
    );
    countFavorites.value = favorites.length;
  } catch (e) {
    console.error(e);
  }
};

const addToFavourite = async (item) => {
  try {
    if (!isAuthenticated.value) {
      addNewNotification(
          "An error has occurred.",
          "You cannot add products to your favorites without logging in to your account!",
          false
      );
      return;
    }

    const userId = getUserId();
    if (item.isFavorite) {
      const { data } = await axios.get("https://69822b1fd9de8ddf.mokky.dev/favorites");
      const existing = data.find(fav => fav.productId === item.id && fav.userId === userId);
      if (existing) {
        await axios.delete(`https://69822b1fd9de8ddf.mokky.dev/favorites/${existing.id}`);
        item.isFavorite = false;
        countFavorites.value--;
        addNewNotification("Successfully!", "The product has been successfully deleted from favorites!", true);
      }
    } else {
      await axios.post("https://69822b1fd9de8ddf.mokky.dev/favorites", {
        productId: item.id,
        userId
      });
      item.isFavorite = true;
      countFavorites.value++;
      addNewNotification("Successfully!", "The product has been successfully added to favorites!", true);
    }
  } catch (e) {
    console.error(e);
  }
};

const removeNotification = (id) => {
  notifications.value = notifications.value.filter(n => n.id !== id);
};

onMounted(() => {
  fetchData();
  getCountFavorites();
  if (getUserId()) {
    isAuthenticated.value = true;
  }
});


</script>


<template>
  <Header :countFavorites="countFavorites"/>
  <Notifications :notifications="notifications"
                 @close-notificate="removeNotification"/>
  <router-view v-slot="{ Component }" class="mt-[85px]">
    <component :is="Component"
               :auth="isAuthenticated"
               @add-notification="addNewNotification"
               @authenticate="createAuthToken"
               :products="dataProducts"
               @add-to-favorite="addToFavourite"
    />
  </router-view>
  <Footer/>
</template>

<style scoped>

</style>
