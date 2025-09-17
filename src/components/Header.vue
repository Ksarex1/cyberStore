<script setup>
import {ref, watch, nextTick, onMounted, onUnmounted} from "vue";

const props = defineProps({countFavorites: Number})

const menuValue = ref(false)
const menu = ref(null)
const lastPosition = ref(0)
const isVisibleHeader = ref(true)

const switchVisibleHeader = () => {
  const currentPosition = window.scrollY;

  if (currentPosition - lastPosition.value > 5) {
    isVisibleHeader.value = false;
  } else if (lastPosition.value - currentPosition > 5) {
    isVisibleHeader.value = true;
  }

  lastPosition.value = currentPosition;
};

const switchMenuValue = () => {
  menuValue.value = !menuValue.value
}

// Поворот бургер-иконки
watch(menuValue, async () => {
  if (menu.value) {
    menu.value.style.transition = "transform 0.5s ease-out"
    menu.value.style.transform = menuValue.value ? "rotate(-90deg)" : "rotate(0deg)"
  }
})

watch(menuValue, (val) => {
  document.body.style.overflow = val ? "hidden" : "";
});

onMounted(() => {
  window.addEventListener("scroll", switchVisibleHeader);
});

</script>

<template>
  <header class="fixed w-full top-0 left-0 duration-500 bg-white shadow z-100"
          :class="isVisibleHeader ? 'translate-y-0': '-translate-y-full'">

    <div class="container py-7 flex justify-between relative max-sm:py-4">

      <router-link to="/" class="flex items-center cursor-pointer">
        <img src="../assets/img/Logo.png" alt="Logo">
      </router-link>

      <!-- Поиск -->
      <div class="max-xl:hidden">
        <input
            class="w-96 py-1 pl-10 focus:outline-gray-300 focus:outline-1 text-sm max-md:placeholder:text-2xl placeholder:text-[15px]"
            type="text" placeholder="Search">
      </div>

      <!-- Навигация -->
      <nav class="flex items-center">
        <ul class="flex gap-12 items-center font-medium max-md:hidden justify-center">
          <li class="hover:opacity-75 transition"><a href="">Home</a></li>
          <li class="hover:opacity-75 transition opacity-40"><a href="">About</a></li>
          <li class="hover:opacity-75 transition opacity-40"><a href="">Contact Us</a></li>
          <li class="hover:opacity-75 transition opacity-40"><a href="">Blog</a></li>
        </ul>
      </nav>

      <!-- Иконки -->
      <div class="flex gap-8 max-md:hidden">
        <div class="flex items-center cursor-pointer hover:opacity-75 transition relative">
          <img src="../assets/img/Favorites.svg" alt="Favorites">
          <p class="absolute -bottom-0.75 -right-2 text-sm !font-bold z-5">{{ props.countFavorites ? props.countFavorites : "" }}</p>
        </div>
        <router-link to="/" class="flex items-center cursor-pointer hover:opacity-75 transition">
          <img src="../assets/img/Cart.svg" alt="Cart">
        </router-link>
        <router-link to="/login" class="flex items-center cursor-pointer hover:opacity-75 transition">
          <img src="../assets/img/Profile.svg" alt="Profile">
        </router-link>
      </div>

      <!-- Бургер -->
      <div class="cursor-pointer z-10 max-md:block hidden" @click="switchMenuValue">
        <img ref="menu" class="scale-110" src="../assets/img/Burger.svg" alt="Menu">
      </div>

      <!-- Затемнение -->
      <div
          class="fixed top-0 left-0 w-full h-screen bg-black z-8 transition duration-500"
          :class="menuValue ? 'opacity-40' : 'opacity-0 pointer-events-none'"
          @click="switchMenuValue">
      </div>

      <!-- Меню -->
      <div
          class="fixed top-0 right-0 h-screen w-4/5 z-9 transition duration-500 bg-white"
          :class="menuValue ? 'translate-x-0' : 'translate-x-full'">
        <div class="flex flex-col gap-10 pr-5 pl-5">
          <div class="mt-8">
            <input class="w-5/6 py-2 pl-10 focus:outline-gray-300 focus:outline-1 text-sm" type="text"
                   placeholder="Search">
          </div>

          <nav class="text-2xl text-end">
            <ul class="gap-3 font-medium flex flex-col">
              <li class="hover:opacity-75 transition"><a href="">Home</a></li>
              <li class="hover:opacity-75 transition opacity-40"><a href="">About</a></li>
              <li class="hover:opacity-75 transition opacity-40"><a href="">Contact Us</a></li>
              <li class="hover:opacity-75 transition opacity-40"><a href="">Blog</a></li>
            </ul>
          </nav>

          <div class="flex gap-8 border-t border-black pt-10 justify-end">
            <div class="flex items-center cursor-pointer hover:opacity-75 transition">
              <img class="scale-120" src="../assets/img/Favorites.svg" alt="Favorites">
            </div>
            <div class="flex items-center cursor-pointer hover:opacity-75 transition">
              <img class="scale-120" src="../assets/img/Cart.svg" alt="Cart">
            </div>
            <div class="flex items-center cursor-pointer hover:opacity-75 transition">
              <img class="scale-120" src="../assets/img/Profile.svg" alt="Profile">
            </div>
          </div>

        </div>
      </div>


    </div>

  </header>
</template>

<style scoped>
input {
  background: url("../assets/img/Search.svg") left 14px center no-repeat;
}

input::placeholder {
  font-size: 15px;
}

.translate-x-full {
  transform: translateX(100%);
}

.translate-x-0 {
  transform: translateX(0);
}
</style>
