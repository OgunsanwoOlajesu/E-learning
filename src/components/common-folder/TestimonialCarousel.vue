<template>
  <div
    id="carouselExampleAutoplaying"
    class="carousel slide position-relative"
    data-bs-ride="carousel"
    data-aos="fade-left"
  >
    <div class="carousel-inner">
      <div class="carousel-item active">
        <TestimonialCardVue />
      </div>
      <div class="carousel-item">
        <TestimonialCardVue />
      </div>
      <div class="carousel-item">
        <TestimonialCardVue />
      </div>
    </div>

    <div class="custom-indicators-wrapper">
      <div class="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide-to="0"
          class="active"
          aria-current="true"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide-to="1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide-to="2"
        ></button>
      </div>
    </div>

    <div class="carousel-controls-bottom-right">
      <button
        class="carousel-control-prev custom-control"
        type="button"
        data-bs-target="#carouselExampleAutoplaying"
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>

      <button
        class="carousel-control-next custom-control"
        type="button"
        data-bs-target="#carouselExampleAutoplaying"
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import TestimonialCardVue from "./TestimonialCard.vue";
</script>

<style lang="scss">
.carousel-controls-bottom-right {
  position: absolute;
  bottom: 12px !important;
  right: 50% !important;
  transform: translate(50%, 0) !important;
  display: flex;
  gap: 10px;
  align-items: center;
  z-index: 30;

  @media (min-width: 768px) {
    right: 12px !important;
    transform: none !important;
  }
}

.carousel-controls-bottom-right .carousel-control-prev,
.carousel-controls-bottom-right .carousel-control-next {
  position: static !important;
  top: auto !important;
  bottom: auto !important;
  left: auto !important;
  right: auto !important;
  transform: none !important;
  width: auto !important;
  height: auto !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border-radius: 8px;
  background: #fff;
  border: none;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #ff9500;
  }
}

.carousel-controls-bottom-right .carousel-control-prev-icon {
  background-image: url("https://img.icons8.com/ios-filled/50/long-arrow-right.png") !important;
}

.carousel-controls-bottom-right .carousel-control-next-icon {
  background-image: url("https://img.icons8.com/ios-filled/50/long-arrow-left.png") !important;
}

.carousel-controls-bottom-right .carousel-control-prev-icon,
.carousel-controls-bottom-right .carousel-control-next-icon {
  width: 20px;
  height: 20px;
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.carousel .carousel-indicators {
  position: absolute;
  bottom: calc(12px + 48px + 15px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
}

.carousel-indicators [data-bs-target] {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin: 0 6px;
  background-color: rgba(255, 255, 255, 0.6);
  border: none;
}
.carousel-indicators .active {
  background-color: #fff;
}

.carousel-inner {
  padding-bottom: 80px !important;
  margin-bottom: 30px !important;

  @media (min-width: 768px) {
    padding-bottom: 100px;
    margin-bottom: 0px !important;
  }
}
</style>
