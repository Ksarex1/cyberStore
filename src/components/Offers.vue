<script setup>
import Btn_Shop from "@/components/UI-components/Btn_Shop.vue";
</script>

<template>
  <section class="max-lg:flex">

    <!--  PlayStation  -->
    <div
        class="flex gap-12 order-3 sm:order-none playstaion max-sm:flex-col max-sm:text-center max-sm:items-center max-sm:py-10 max-sm:gap-6 max-sm:px-4">
      <img class="max-sm:!hidden" src="../assets/img/PlayStation.png" alt="PlayStaion 5">
      <img class="sm:!hidden" src="../assets/img/PlayStationMobile.png" alt="PlayStaion 5">
      <div class="flex flex-col justify-center mr-12 max-sm:mr-0">
        <h3 class="font-medium text-5xl mb-4 max-sm:text-4xl">Playstation 5</h3>
        <p>Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.</p>
      </div>
    </div>

    <!--  Macbook  -->

    <div
        class="flex gap-3 order-4 sm:order-none bg-[#EDEDED] macbook max-sm:flex-col max-sm:text-center max-sm:items-center max-sm:py-10 max-sm:gap-6 max-sm:px-4 max-sm:flex-col-reverse ">
      <div class="flex flex-col justify-center ml-14 max-sm:ml-0">
        <h3 class="font-light text-6xl mb-2 max-sm:text-4xl">Macbook <span class="font-medium">Air</span></h3>
        <p>The new 15‑inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>
        <div class="mt-4">
          <Btn_Shop class="hover:!bg-gray-200 hover:!text-red !border-black bg-white"/>
        </div>
      </div>
      <div class="flex items-center ">
        <img class="max-sm:!hidden" src="../assets/img/MacBook%20Pro%2014.png" alt="MacBook">
        <img class="sm:!hidden" src="../assets/img/MacbookMobile.png" alt="MacBook">
      </div>
    </div>

    <!--  AirPods  -->

    <div
        class="flex gap-12 order-1 sm:order-none bg-[#EDEDED] max-sm:flex-col max-sm:text-center max-sm:items-center max-sm:py-10 max-sm:gap-6 max-sm:px-4">
      <img class="max-sm:!hidden" src="../assets/img/AirPods.png" alt="AirPods">
      <img class="sm:!hidden" src="../assets/img/AirPodsMobile.png" alt="AirPods">
      <div class="flex flex-col justify-center mr-12 max-sm:mr-0">
        <h3 class="font-light text-3xl mb-2 max-sm:text-4xl">Apple AirPods <span class="font-medium">Max</span></h3>
        <p>Computational audio. Listen, it's powerful</p>
      </div>
    </div>

    <!--  Apple Vision  -->

    <div
        class="flex gap-4 order-2 sm:order-none bg-[#353535] max-sm:flex-col max-sm:text-center max-sm:items-center max-sm:py-10 max-sm:gap-6 max-sm:px-4">
      <div>
        <img class="!max-w-[136px] translate-y-12 max-sm:!hidden" src="../assets/img/AppleVision.png"
             alt="Apple Vision">
        <img class="sm:!hidden" src="../assets/img/AppleVisionMobile.png" alt="Apple Vision">
      </div>
      <div class="flex flex-col justify-center mr-12 max-sm:mr-0">
        <h3 class="font-light text-3xl mb-2 !text-white max-sm:text-4xl">Apple Vision <span
            class="font-medium">Pro</span></h3>
        <p>An immersive way to experience entertainment</p>
      </div>
    </div>


  </section>
</template>

<style scoped>
h3 {
  color: var(--primary-black)
}

section {
  padding: 0px;
  display: grid;
  grid-template-columns:repeat(4, 1fr);
  grid-template-rows: 330px 270px;
}

.playstaion {
  grid-column: span 2
}

.macbook {
  grid-column: span 2;
  grid-row: span 2;
}

body {
  overflow-x: hidden;
}

p {
  font-size: 14px;
  color: var(--primary-gray2)
}

@media (max-width: 1024px) {
  section {
    grid-template-columns:repeat(2, 1fr);
    grid-template-rows: 250px 250px 200px;
  }
}

@media (max-width: 640px) {
  section {
    display: flex;
    flex-direction: column;
  }
}
</style>