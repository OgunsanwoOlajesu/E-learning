<template>
  <header class="header-container" data-aos="fade-down">
    <div class="px-3">
      <Announcement />
    </div>
    <div class="container">
      <Navbar />
    </div>
  </header>
</template>

<script setup>
import Announcement from "../layout-folder/Announcement.vue";
import Navbar from "../layout-folder/Navbar.vue";
</script>

<style lang="scss" scoped></style>
