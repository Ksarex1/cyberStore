<script setup>
import {Navigation, Pagination, Scrollbar, A11y} from 'swiper/modules';

import {Swiper, SwiperSlide} from 'swiper/vue';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import PhoneImg from "../assets/img/Phones.svg"
import WatchesImg from "../assets/img/SmartWatches.svg"
import CameraImg from "../assets/img/Cameras.svg"
import HeadphonesImg from "../assets/img/Headphones.svg"
import ComputersImg from "../assets/img/Computers.svg"
import GamesImg from "../assets/img/Gaming.svg"

const modules = [Navigation, Pagination, Scrollbar, A11y]
const dataCategories = [
  {
    img: PhoneImg,
    name: "Phones",
  },
  {
    img: WatchesImg,
    name: "Watches",
  },
  {
    img: CameraImg,
    name: "Cameras",
  },
  {
    img: HeadphonesImg,
    name: "Headphones",
  },
  {
    img: ComputersImg,
    name: "Computers",
  },
  {
    img: GamesImg,
    name: "Gaming",
  },
  {
    img: ComputersImg,
    name: "Tablets",
  },
  {
    img: ComputersImg,
    name: "TV",
  },
  {
    img: ComputersImg,
    name: "Speakers",
  },
  {
    img: ComputersImg,
    name: "Laptops",
  },
  {
    img: ComputersImg,
    name: "Drones",
  },
  {
    img: ComputersImg,
    name: "Accessories",
  },

]
</script>

<template>
  <section>
    <div class="container py-15 relative">
      <h2 class="font-medium text-2xl text-black mb-8">Browse By Category</h2>
      <div
          class="max-md:hidden absolute top-18 right-15 z-20 -translate-y-1/2 cursor-pointer swiper-button-prev-custom text-4xl select-none">
        <
      </div>
      <div
          class="max-md:hidden absolute top-18 right-0 z-20 -translate-y-1/2 cursor-pointer swiper-button-next-custom text-4xl select-none">
        >
      </div>
      <swiper style="--swiper-navigation-color: black; --swiper-navigation-size: 32px;"
              :modules="modules"
              :slides-per-view="6"
              :space-between="30"
              :navigation="{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom'
        }"
              :breakpoints="{
                1200:{slidesPerView:6, spaceBetween:30},
                768: {slidesPerView:4, spaceBetween:20},
                480: {slidesPerView:3, spaceBetween:20},
                320: {slidesPerView:2, spaceBetween:20},
              }"
      >
        <swiper-slide v-for="category in dataCategories" :key="category.name">
          <div
              class="max-md:text-sm max-lg:px-7 hover:bg-gray-200 duration-300 rounded-2xl bg-[#EDEDED] py-6 px-13 text-center flex flex-col justify-center items-center cursor-pointer">
            <div>
              <img :src="category.img" :alt="category.name">
            </div>
            <p>{{ category.name }}</p>
          </div>
        </swiper-slide>
      </swiper>
    </div>
  </section>

</template>

<style>

</style>
