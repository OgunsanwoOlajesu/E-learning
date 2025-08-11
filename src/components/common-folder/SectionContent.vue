<template>
  <div
    class="section-content row d-flex align-items-center justify-content-between"
    data-aos="fade-up"
  >
    <div class="col-12 col-md-8">
      <div class="section-content-text">
        <h2 class="section-content-title">
          {{ title }}
        </h2>
        <p class="section-content-description">
          {{ description }}
        </p>
      </div>
    </div>
    <div class="col-12 col-md-3 d-md-flex justify-content-end">
      <div class="section-content-btn">
        <baseButtonVue
          btnText="View All"
          :routeTo="`/${routerlink}`"
          :active="activeBtn === routerlink"
          @update:active="activeBtn = routerlink"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import baseButtonVue from "@/components/common-folder/baseButton.vue";
defineProps({
  title: {
    type: String,
    required: true,
    defalue: "Required",
  },
  description: {
    type: String,
    required: true,
    defalue: "description",
  },

  routerlink: {
    type: String,
    required: true,
    defalue: "/",
  },
});
</script>

<style lang="scss" scoped></style>
