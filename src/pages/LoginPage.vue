<script setup>
import {ref} from "vue";
import axios from "axios";
import bcrypt from "bcryptjs";
import {useRouter} from "vue-router";

const emit = defineEmits(["authenticate", "add-notification"]);
const router = useRouter()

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

function validateForm() {
  if (!email.value || !password.value) return "Please fill in all fields";
  if (email.value.length < 7) return "Please enter at least 7 characters on your email";
  if (password.value.length < 6) return "Please enter at least 6 characters on your password";
  return "";
}

// Проверка регистрации и отправка на бек
const handleCheckAuth = async (e) => {
  try {
    e.preventDefault()
    isLoading.value = true
    const error = validateForm()
    if (error) return errorMsg.value = error
    const {data} = await axios.get(`https://69822b1fd9de8ddf.mokky.dev/users?email=${email.value}`,
        {headers: {'Cache-Control': 'no-cache'}})
    if (data.length === 0) {
      return errorMsg.value = "Invalid username or password"
    }

    // Дехеширование пароля
    const user = data[0]
    const isLogin = await bcrypt.compare(password.value, user.paswrd)
    if (!isLogin) {
      return errorMsg.value = "Invalid username or password"
    }

    errorMsg.value = ""
    email.value = ""
    password.value = ""

    showNotification()
    emit("authenticate", user)
    emit("add-notification", "Successfully!", "Successful authorization! Now you can buy products", true)
  } catch (error) {
    emit("add-notification", "Error", "Something went wrong. Please try again.", false);
  } finally {
    isLoading.value = false
    router.push("/")
  }

}
</script>

<template>
  <section class="h-screen !mt-0 overflow-hidden bg-[#141517]">
    <div class="container flex h-screen  items-center justify-between text-white">

      <!-- Картинка -->
      <div class="flex items-end h-full">
        <img class="" src="../assets/img/Bg_Reg.png" alt="Bg">
      </div>

      <!-- Правое меню регистрации -->
      <div class="relative">
        <h1 class="text-center mb-15 text-4xl font-semibold mt-30">Hello!<br> Welcome back</h1>

        <!-- Иконка загрузки -->
        <span v-if="isLoading" class="loader absolute top-1/2 z-3 left-32"></span>

        <!-- Форма регистрации -->
        <form @submit.prevent="handleCheckAuth" class="flex flex-col"
              :class="isLoading ? 'brightness-50' : 'pointer-events-auto'">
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

        <p class="!font-extralight !mt-0">Don’t have an account ?
          <router-link to="/register"
                       class="font-bold cursor-pointer">Create account !
          </router-link>
        </p>

      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  background-image: url("../assets/img/Bg_Welcome.png");
  background-size: cover;
  background-repeat: no-repeat;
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