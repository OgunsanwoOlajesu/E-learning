<template>
  <div class="d-flex gap-3">
    <!-- Router link button -->
    <baseButtonVue
      btnText="Home"
      :routeTo="'/'"
      :active="activeBtn === 'home'"
      @update:active="activeBtn = 'home'"
    />

    <!-- Router link button -->
    <baseButtonVue
      btnText="Courses"
      :routeTo="'/courses'"
      :active="activeBtn === 'courses'"
      @update:active="activeBtn = 'courses'"
    />

    <!-- Non-router action button -->
    <baseButtonVue
      btnText="Contact Us"
      :bgColor="'btn-elearning-outline'"
      :active="activeBtn === 'contact'"
      @update:active="activeBtn = 'contact'"
    />

    <baseButtonVue
      btnText="Sign Up"
      :active="activeBtn === 'signup'"
      @update:active="activeBtn = 'signup'"
    />

    <baseButtonVue
      btnText="Login"
      :bgColor="'btn-elearning-outline'"
      :active="activeBtn === 'login'"
      @update:active="activeBtn = 'login'"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import baseButtonVue from "@/components/common-folder/baseButton.vue";

</script>
