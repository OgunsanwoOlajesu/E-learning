<template>
  <div class="footer-container bg-white">
    <div class="container row g-4">
      <div class="col-12 col-md-3 p-0">
        <div class="card h-100">
          <div class="card-body p-0 p-md-3">
            <img :src="logo" class="footer-logo" />
            <ul class="brand-details">
              <li class="brand-list">
                <span><i class="fa-solid fa-envelope"></i></span
                >hello@skillbridge.com
              </li>
              <li class="brand-list">
                <span><i class="fa-solid fa-phone"></i></span>+91 91813 23 2309
              </li>
              <li class="brand-list">
                <span> <i class="fa-solid fa-location-dot"></i></span>Somewhere
                in the World
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6 p-0">
        <div class="row g-4">
          <div class="col-6 p-0">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">
                  <router-link to="/">Home</router-link>
                </h5>
                <ul class="brand-details">
                  <li class="brand-list text-muted">
                    <router-link to="/">Benefits Our </router-link>
                  </li>

                  <li class="brand-list">
                    <router-link to="/">Courses Our </router-link>
                  </li>

                  <li class="brand-list">
                    <router-link to="/"> Testimonials Our </router-link>
                  </li>

                  <li class="brand-list">
                    <router-link to="/">FAQ </router-link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div class="col-6 p-0">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title">
                  <router-link to="/">About Us </router-link>
                </h5>
                <ul class="brand-details">
                  <li class="brand-list">
                    <router-link to="/">Company </router-link>
                  </li>

                  <li class="brand-list">
                    <router-link to="/">Achievements </router-link>
                  </li>

                  <li class="brand-list">
                    <router-link to="/">Our Goals</router-link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-3 p-0">
        <div class="card h-100">
          <div class="card-body p-0 p-md-3">
            <h5 class="card-title">Social Profiles</h5>
            <div class="social-container">
              <div class="social-icon">
                <i class="fa-brands fa-facebook"></i>
              </div>
              <div class="social-icon">
                <i class="fa-brands fa-twitter"></i>
              </div>
              <div class="social-icon">
                <i class="fa-brands fa-linkedin"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="copyright col-12 border-top pt-3">
        <p class="copyright-text text-center text-muted">
          © 2023 Skillbridge. All rights reserved.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import logo from "@/assets/img/icons/logo-orange.png";
import phone from "../../assets/img/icons/phone-icon.png";
import mail from "../../assets/img/icons/main.png";
import location from "../../assets/img/icons/location-icon.png";
</script>

<style lang="scss" scoped></style>
