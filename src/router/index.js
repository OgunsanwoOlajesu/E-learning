<<<<<<< HEAD
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
=======
import { createRouter, createWebHistory } from "vue-router";

import HomeView from "@/views/HomeView.vue";
import CourseView from "@/views/CourseView.vue";
import AboutView from "@/views/AboutView.vue";
import PricingView from "@/views/PricingView.vue";
import ConatctView from "@/views/ConatctView.vue";
>>>>>>> f8f6d2b (first commit)

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
<<<<<<< HEAD
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
=======
    { path: "/", name: "home", component: HomeView },
    {
      path: "/login",
      name: "login",
      component: () => import("@/views/LoginView.vue"),
    },
    {
      path: "/signup",
      name: "signup",
      component: () => import("@/views/SignUpView.vue"),
    },
    { path: "/courses", name: "courses", component: CourseView },
    { path: "/about", name: "about", component: AboutView },
    { path: "/pricing", name: "pricing", component: PricingView },
    { path: "/contact", name: "contact", component: ConatctView },
>>>>>>> f8f6d2b (first commit)
  ],
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 };
  },
});

export default router;
