<script setup>
import Btn_Shop from "@/components/UI-components/Btn_Shop.vue";
</script>

<template>
  <section>
    <div class="container text-white text-center pt-40 pb-20">
      <h1 class="text-[72px] font-thin mb-1 tracking-wider">Big Summer <span class="font-medium">Sale</span></h1>
      <p class="text-[#787878] font-normal mb-10">Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
      <Btn_Shop class="hover:!bg-white hover:!text-black"/>
    </div>
  </section>
</template>

<style scoped>
section {
  background-image: url("../assets/img/BigSale.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center center;
}
</style>