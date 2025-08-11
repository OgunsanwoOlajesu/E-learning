<<<<<<< HEAD
<script setup>
import TheWelcome from '../components/TheWelcome.vue'
</script>

<template>
  <main>
    <TheWelcome />
  </main>
</template>
=======
<template>
  <div class="home-container container">
    <HeroSectionVue />
    <VideoSectionVue />
    <BenefitsSection />
    <CoursesSection />
  </div>
</template>

<script setup>
import HeroSectionVue from "@/components/sections/HeroSection.vue";
import VideoSectionVue from "@/components/sections/VideoSection.vue";
import BenefitsSection from "@/components/sections/BenefitsSection.vue";
import CoursesSection from "@/components/sections/CoursesSection.vue";
</script>

<style lang="scss" scoped></style>
>>>>>>> f8f6d2b (first commit)
