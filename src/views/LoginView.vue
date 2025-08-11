<template>
  <div class="login-container container">
    <div class="row justify-content-between align-items-center g-4">
      <div class="col-12 col-md-6 order-1 order-md-0">
        <div class="row g-4">
          <div class="col-12">
            <LoginContentVue />
          </div>
          <div class="col-12">
            <TestimonialCardVue />
          </div>
        </div>
      </div>
      <div class="col-12 col-md-5 order-0 order-md-1">
        <LoginCardVue />
      </div>
    </div>
  </div>
</template>

<script setup>
import LoginCardVue from "@/components/common-folder/LoginCard.vue";
import TestimonialCardVue from "@/components/common-folder/TestimonialCarousel.vue";
import LoginContentVue from "@/components/sections/StudentTestimonialContent.vue";
</script>

<style lang="scss" scoped></style>
