<script setup>
import img1 from "../assets/img/Popular.png"
import img2 from "../assets/img/IpadPopular.png"
import img3 from "../assets/img/SamsungPopular.png"
import img4 from "../assets/img/MacPopular.png"
import NewProductItem from "@/components/NewProductItem.vue";

const popularProducts = [
  {
    title: "Popular Products",
    description: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
    img: img1,
    bg: "#fff",
  },
  {
    title: "Ipad Pro",
    description: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
    img: img2,
    bg: "#F9F9F9",
  },
  {
    title: "Samsung Galaxy",
    description: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
    img: img3,
    bg: "#EAEAEA",
  },
  {
    title: "Macbook Pro",
    description: "iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.",
    img: img4,
    bg: "#2C2C2C",
  },
]
</script>

<template>
  <section class="flex justify-center max-[1600px]:flex-wrap max-[1600px]:text-center w-screen">
    <div v-for="item in popularProducts" :key="item.title">
      <NewProductItem :item="item"/>
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 0px
}
</style>