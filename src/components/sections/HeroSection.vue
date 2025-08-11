<template>
  <div class="hero-container">
    <div class="hero-content">
      <div class="hero-headline">
        <div class="hero-icon-container">
          <img
            :src="heroIcon"
            alt="heroIcon"
            data-aos="zoom-in"
            data-aos-duration="4000"
          />
        </div>
        <h1
          class="hero-title mb-0"
          data-aos="fade-left"
          data-aos-duration="9000"
        >
          <span class="hero-title-highlight-color">Unlock</span>
          Your Creative Potential
        </h1>
        <div
          class="hero-icon-abstract-icon position-absolute"
          data-aos="flip-left"
        >
          <img :src="abstractIcon" alt="abstractIcon" />
        </div>
      </div>

      <div class="hero-text" data-aos="fade-right" data-aos-duration="4000">
        <h3 class="hero-subtitle">
          with Online Design and Development Courses.
        </h3>
        <p class="hero-description">
          Learn from Industry Experts and Enhance Your Skills.
        </p>
      </div>
    </div>

    <div class="hero-btn-container" data-aos="fade-up-left" data-aos-duration="4000">
      <baseButtonVue
        btnText="Explore Courses"
        :routeTo="'/courses'"
        :active="activeBtn === 'courses'"
        @update:active="activeBtn = 'courses'"
      />

      <baseButtonVue
        btnText="View Pricing"
        :routeTo="'/pricing'"
        :active="activeBtn === 'pricing'"
        @update:active="activeBtn = 'pricing'"
      />
    </div>

    <logoScrollingVue />
  </div>
</template>

<script setup>
import { ref } from "vue";
import baseButtonVue from "@/components/common-folder/baseButton.vue";
import heroIcon from "../../assets/img/icons/hero-icon.png";
import abstractIcon from "../../assets/img/icons/abstract-line-icon.png";
import logoScrollingVue from "../common-folder/logoScrolling.vue";

const activeBtn = ref("courses");
</script>

<style lang="scss" scoped>
.hero-container {
  margin-top: 52px;
  display: flex;
  flex-direction: column;
  align-items: center;
  //   justify-content: center;
  // height: 100vh;

  .hero-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;

    .hero-headline {
      background: #fff;
      border-radius: 8px;
      padding: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      position: relative;
      width: max-content;
      box-shadow: rgba(100, 100, 111, 0.1) 0px 0px 20px 0px;

      .hero-icon-container {
        background: #fff4e5;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;

        img {
          width: 15px;
          height: 15px;
        }

        @media (min-width: 400px) {
          padding: 14px;
        }
      }

      .hero-title {
        font-size: 13px;
        font-weight: 600;
        line-height: 20px;
        letter-spacing: 0em;
        text-align: left;
        color: #1a1a1a;

        .hero-title-highlight-color {
          color: #ff9500;
          font-size: 13px;
        }

        @media (min-width: 400px) {
          font-size: 14px;

          .hero-title-highlight-color {
            font-size: 14px;
          }
        }

        @media (min-width: 576px) {
          font-size: 18px;

          .hero-title-highlight-color {
            font-size: 18px;
          }
        }

        @media (min-width: 768px) {
          font-size: 28px;

          .hero-title-highlight-color {
            font-size: 28px;
          }
        }

        @media (min-width: 992px) {
          font-size: 32px;

          .hero-title-highlight-color {
            font-size: 32px;
          }
        }

        @media (min-width: 1200px) {
          font-size: 36px;

          .hero-title-highlight-color {
            font-size: 36px;
          }
        }
      }

      .hero-icon-abstract-icon {
        top: -19px;
        left: -19px;

        img {
          width: 35px;
        }
      }
    }

    .hero-text {
      text-align: center !important;
      padding: 0 20px;

      .hero-subtitle {
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
        letter-spacing: 0em;
        text-align: center;
        color: #1a1a1a;

        @media (min-width: 576px) {
          font-size: 23px;
        }
        @media (min-width: 768px) {
          font-size: 28px;
        }
      }

      .hero-description {
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
        letter-spacing: 0em;
        text-align: center;
        color: #1a1a1a;
      }

      @media (min-width: 576px) {
        padding: 10px 30px;
      }

      @media (min-width: 768px) {
        padding: 15px 40px;
      }
    }
  }

  .hero-btn-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;

    @media (min-width: 370px) {
      flex-direction: row;
    }
  }

  @media (min-width: 400px) {
    padding: 16px;
  }

  @media (min-width: 576px) {
    padding: 20px;
  }
}
</style>
