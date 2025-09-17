import {createRouter, createWebHistory} from 'vue-router'

import Home from './pages/Home.vue'
import RegisterPage from './pages/RegisterPage.vue'
import LoginPage from "@/pages/LoginPage.vue";
import PersonalPage from "@/pages/PersonalPage.vue";

const routes = [
    {path: '/', name: 'Home', component: Home},
    {path: '/register', name: 'Register', component: RegisterPage, meta: {requiresAuthProfile: true}},
    {path: '/login', name: 'Login', component: LoginPage, meta: {requiresAuthProfile: true}},
    {path: '/profile', name: 'Me', component: PersonalPage, meta: {requiresAuth: true}},
]
const router = createRouter({
    history: createWebHistory(),
    routes,
})

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('access_token')
    if (to.meta.requiresAuth && !token) {
        next('/login')
    } else if (to.meta.requiresAuthProfile && token) {
        next('/profile')
    } else {
        next()
    }

})
export default router