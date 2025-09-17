<script setup>
import Btn_Shop from "@/components/UI-components/Btn_Shop.vue";

</script>

<template>
  <section class="overflow-hidden max-lg:h-260 mt-[85px] max-sm:mt-[73px]">
    <div class="container flex justify-between max-lg:flex-col max-lg:justify-center max-lg:items-center">

      <!--  Контент  -->
      <div class="text-white py-47 max-lg:pb-10 max-lg:text-center">
        <h5 class="font-semibold text-2xl opacity-40 mb-6 ">Pro.Beyond.</h5>
        <h1 class="text-8xl tracking-wide font-thin">IPhone 14 <span class="font-semibold">Pro</span></h1>
        <p class="text-[var(--primary-gray2)] text-lg mt-6 mb-6">Created to change everything for the better. For
          everyone</p>
        <Btn_Shop class="hover:bg-white hover:text-black"/>
      </div>

      <!--  Картинка  -->
      <div class="flex">
        <img src="../assets/img/Iphone_Welcome.png" alt="Iphone">
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  background-image: url("../assets/img/Bg_Welcome.png");
  background-repeat: no-repeat;
  background-size: cover;
}
</style>