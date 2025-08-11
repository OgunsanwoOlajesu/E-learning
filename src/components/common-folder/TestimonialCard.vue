<template>
  <div class="card" data-aos="fade-up">
    <div class="card-body testimonial-card">
      <p class="card-text text-muted">
        The web design course provided a solid foundation for me. The
        instructors were knowledgeable and supportive, and the interactive
        learning environment was engaging. I highly recommend it!
      </p>
    </div>
    <div class="testimonial-footer card-footer text-body-secondary">
      <div class="testimonial-profile">
        <img :src="testimonialImg1" alt="testimonialImg1" class="profile-img" />
        <p class="card-text">Sarah L</p>
      </div>
      <div class="testimonial-btn-container">
        <router-link
          type="button"
          to="/testimonial"
          class="btn-custom testimonial-btn"
          >Read More</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import testimonialImg1 from "../../assets/img/pics/testimonial-Image-1.png";
</script>

<style lang="scss" scoped>
.card {
  border: 10px !important;

  .testimonial-card {
    padding: 16px !important;

    @media (min-width: 370px) {
      padding: 30px !important;
    }

    @media (min-width: 400px) {
      padding: 40px !important;
    }

    p {
      font-size: 0.75rem;

      @media (min-width: 370px) {
        font-size: 14px;
      }
    }
  }

  .testimonial-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px !important;
    background: #fcfcfd !important;
    border-top: 1px solid #f1f1f3 !important;

    @media (min-width: 768px) {
      padding: 24px 40px !important;
    }

    .testimonial-profile {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 10px;
      font-size: 1rem;
      font-weight: 700;

      .profile-img {
        width: 50px;
        height: 50px;
        border-radius: 6px;
      }
    }

    .testimonial-btn {
      background: #f7f7f8 !important;
      border: 1px solid #f1f1f3 !important;
      color: #262626 !important;
      transition: all 0.3s ease-in-out;

      &:hover {
        background: #ff9500 !important;
        border: 1px solid #ff9500 !important;
        color: #fff !important;
      }
    }
  }
}
</style>
