<script setup>

</script>

<template>
  <footer class="bg-[var(--primary-black)]">
    <div class="container py-26">
      <div class="flex justify-between text-white">
        <div class="max-w-[380px]">
          <img src="../assets/img/LogoWhite.png" alt="Logo" class="mb-6 cursor-pointer">
          <p class="text-sm opacity-60  text-sm/6">We are a residential interior design firm located in Portland. Our
            boutique-studio offers more than</p>
        </div>

        <div class="flex gap-47">
          <nav>
            <p>Services</p>
            <ul>
              <li>Bonus program</li>
              <li>Gift cards</li>
              <li>Credit and payment</li>
              <li>Service contracts</li>
              <li>Non-cash account</li>
              <li>Payment</li>
            </ul>
          </nav>

          <nav>
            <p>Assistance to the buyer</p>
            <ul>
              <li>Find an order</li>
              <li>Terms of delivery</li>
              <li>Exchange and return of goods</li>
              <li>Guarantee</li>
              <li>Frequently asked questions</li>
              <li>Terms of use of the site</li>
            </ul>
          </nav>
        </div>
      </div>

      <!--   Иконки   -->
      <div class="flex gap-7">
        <div class="cursor-pointer">
          <img src="../assets/img/Twitter.svg" alt="Twitter">
        </div>
        <div class="cursor-pointer">
          <img src="../assets/img/Facebook.svg" alt="Facebook">
        </div>
        <div class="cursor-pointer">
          <img src="../assets/img/TikTok.svg" alt="TikTok">
        </div>
        <div class="cursor-pointer">
          <img src="../assets/img/Instagram.svg" alt="Instagram">
        </div>
      </div>

    </div>
  </footer>
</template>

<style scoped>
li {
  opacity: 60%;
  font-size: 14px;
  margin-bottom: 14px;
}

nav p {
  margin-bottom: 8px;
}
</style>