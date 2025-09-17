<script setup>
import {ref} from "vue";
import axios from "axios";
import bcrypt from "bcryptjs";
import {useRouter} from "vue-router";

const router = useRouter()
const emit = defineEmits(["add-notification"]);

const name = ref("")
const email = ref("")
const password = ref("")
const errorMsg = ref("")
const isShowNotification = ref(false)
const isLoading = ref(false)


// Показ окна с уведомлениями
function showNotification() {
  isShowNotification.value = true
  setTimeout(() => {
    isShowNotification.value = false
  }, 5000)
}

// Проверка регистрации и отправка на бек
const handleCheckAuth = async (e) => {
  try {
    e.preventDefault()
    isLoading.value = true
    const {data} = await axios.get(`https://69822b1fd9de8ddf.mokky.dev/users?email=${email.value}`)

    if (name.value === "" || email.value === "" || password.value === "") {
      return errorMsg.value = "Please fill in all fields"
    }
    if (name.value.length < 3) {
      return errorMsg.value = "Please enter at least 3 characters\n on your Name"
    }
    if (email.value.length < 7) {
      return errorMsg.value = "Please enter at least 5 characters\n on your email"
    }
    if (password.value.length < 6) {
      return errorMsg.value = "Please enter at least 6 characters \n on your password"
    }
    if (data.length > 0) {
      return errorMsg.value = "This mail is already busy"
    }

    // Хеширование пароля
    const hashedPass = await bcrypt.hash(password.value, 10)

    await axios.post("https://69822b1fd9de8ddf.mokky.dev/users", {
      email: email.value,
      paswrd: hashedPass,
      name: name.value,
    })

    errorMsg.value = ""
    name.value = ""
    email.value = ""
    password.value = ""

    showNotification()
    router.push("/login")
    successReg()
  } catch (error) {
    console.log(error)
  } finally {
    isLoading.value = false
  }

}

const successReg = ()=>{
  emit("add-notification", "Successfully!", "Successful registration! To access your account, log in.", true)
}
</script>

<template>

  <section class="h-screen  !mt-0 max-sm:mt-[73px]">
    <div class="container flex h-screen  items-center justify-between text-white max-md:justify-center">

      <!-- Картинка -->
      <div class="flex items-end h-full max-md:hidden">
        <img class="" src="../assets/img/Bg_Reg.png" alt="Bg">
      </div>

      <!-- Правое меню регистрации -->
      <div class="relative">
        <h1 class="text-center mb-15 text-4xl font-semibold mt-30">Register</h1>

        <!-- Иконка загрузки -->
        <span v-if="isLoading" class="loader absolute top-1/2 z-3 left-32"></span>

        <!-- Форма регистрации -->
        <form @submit.prevent="handleCheckAuth" class="flex flex-col"
              :class="isLoading ? 'pointer-events-none brightness-50' : 'pointer-events-auto'">
          <label for="name" class="mb-5 h-full">
            <input type="text" name="name" placeholder="Enter name" v-model="name"
                   class="py-4 px-6 bg-white rounded-lg w-full text-black outline-0 rounded-none" required>
          </label>
          <label for="email" class="mb-5 h-full">
            <input type="email" name="email" placeholder="Enter email" v-model="email"
                   class="py-4 px-6 bg-white rounded-lg w-full text-black outline-0 rounded-none" required>
          </label>
          <label for="password">
            <input type="password" name="password" placeholder="Enter password" v-model="password"
                   class="py-4 px-6 bg-white rounded-lg w-full text-black outline-0 rounded-none" required>
          </label>

          <button
              class="rounded-lg font-semibold text-lg py-4 text-black bg-white mt-10 mb-5 hover:bg-transparent hover:text-white  border duration-300">
            Sign Up
          </button>
        </form>

        <!-- Окно с ошибками -->
        <p v-if="errorMsg" class="mb-4 text-center text-red-500 text-sm" style="white-space: pre-line;">{{
            errorMsg
          }}</p>

        <p class="!font-extralight !mt-0 text-center">Do you already have an account?
          <router-link to="/login"
                       class="font-bold cursor-pointer">Log in !
          </router-link>
        </p>

      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  background-image: url("../assets/img/Bg_Welcome.png");
}

input::placeholder {
  font-size: 17px;
  color: black !important;
}

.loader {
  width: 48px;
  height: 48px;
  border: 5px solid #FFF;
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>