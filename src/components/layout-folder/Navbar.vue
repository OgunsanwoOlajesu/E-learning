<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary pt-0">
    <div class="container-fluid p-0">
      <router-link class="navbar-brand" to="/">
        <img :src="logo" alt="brand-logo" class="logo-img" />
      </router-link>

      <div class="btn-container d-flex align-items-center">
        <div class="btn-container align-items-center gap-3 d-flex d-lg-none">
          <baseButtonVue
            btnText="Sign Up"
            :routeTo="'/signup'"
            :bgColor="'btn-elearning-outline'"
            :active="activeBtn === 'signup'"
            @update:active="activeBtn = 'signup'"
          />
          <baseButtonVue
            btnText="Login"
            :routeTo="'/login'"
            :active="activeBtn === 'login'"
            @update:active="activeBtn = 'login'"
          />
        </div>
        <button class="navbar-toggler" type="button" @click="toggleMenu">
          <span v-if="!menuOpen" class="navbar-toggler-icon"></span>
          <span v-else class="close-icon">
            <img
              width="30"
              src="https://img.icons8.com/sf-black/30/delete-sign.png"
              alt="delete-sign"
            />
          </span>
        </button>
      </div>

      <div
        :class="['navbar-collapse', { show: menuOpen }]"
        id="navbarSupportedContent"
      >
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          <li v-if="loading" class="nav-item">
            <a class="nav-link">Loading...</a>
          </li>
          <li v-else-if="error" class="nav-item">
            <a class="nav-link text-danger">{{ error }}</a>
          </li>
          <template v-else>
            <li
              v-for="(link, index) in content.navLinks"
              :key="index"
              class="nav-item"
              :class="{ dropdown: link.dropdown }"
              @click="!link.dropdown && (menuOpen = false)"
            >
              <template v-if="link.dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {{ link.title }}
                </a>
                <ul class="dropdown-menu">
                  <li
                    class="border-bottom border-1"
                    v-for="(item, i) in link.items"
                    :key="i"
                  >
                    <template v-if="item.divider">
                      <hr class="dropdown-divider" />
                    </template>
                    <template v-else>
                      <a
                        class="dropdown-item py-3 d-flex align-content-center"
                        :href="item.href"
                        @click="menuOpen = false"
                        >{{ item.label }}</a
                      >
                    </template>
                  </li>
                </ul>
              </template>

              <template v-else>
                <router-link class="nav-link" :to="link.to">{{
                  link.title
                }}</router-link>
              </template>
            </li>
          </template>
        </ul>

        <div class="btn-container align-items-center gap-3 d-none d-lg-flex">
          <baseButtonVue
            btnText="Sign Up"
            :routeTo="'/signup'"
            :bgColor="'btn-elearning-outline'"
            :active="activeBtn === 'signup'"
            @update:active="activeBtn = 'signup'"
          />
          <baseButtonVue
            btnText="Login"
            :routeTo="'/login'"
            :active="activeBtn === 'login'"
            @update:active="activeBtn = 'login'"
          />
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import logo from "../../assets/img/icons/logo-orange.png";
import { useSiteContent } from "@/composable/useSiteContent";
import baseButtonVue from "../common-folder/baseButton.vue";

const menuOpen = ref(false);
const activeBtn = ref("login");

function toggleMenu() {
  menuOpen.value = !menuOpen.value;

  const navbar = document.getElementById("navbarSupportedContent");

  if (menuOpen.value) {
    navbar.classList.add("show");
  } else {
    navbar.classList.remove("show");
  }
}

const { content, loading, error } = useSiteContent();
</script>

<style lang="scss" scoped></style>
