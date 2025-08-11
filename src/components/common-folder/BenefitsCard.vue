<template>
  <div
    class="card h-100"
    data-aos="fade-up"
    data-aos-anchor-placement="top-bottom"
  >
    <h1 class="num">
      {{ num }}
    </h1>
    <div class="benefits-tx">
      <h2 class="heading">
        {{ heading }}
      </h2>
      <p>
        {{ description }}
      </p>
    </div>
    <div class="benefit-btn d-flex justify-content-end align-items-center">
      <button class="btn-custom btn-elearning-outline">
        <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  num: {
    type: String,
    required: true,
  },
  heading: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.card {
  padding: 30px;
  background: #fff;
  border-radius: 10px;
  width: 100%;

  .num {
    font-size: 50px;
    font-weight: bold;
    line-height: 50px;
    letter-spacing: 0em;
    text-align: right;
    margin-bottom: 30px;
  }

  .benefits-tx {
    h2 {
      font-size: 20px;
      font-weight: 600;
      line-height: 28px;
      letter-spacing: 0em;
      text-align: left;
    }
    p {
      font-size: 14px;
      line-height: 24px;
      letter-spacing: 0em;
      text-align: left;
      color: #656567;

      @media (min-width: 576px) {
        margin-bottom: 30px;
      }
    }
  }
}

.btn-custom {
  padding: 8px 12px !important;

  i {
    color: #ff9500;
    transform: rotate(320deg);
    transition: all 0.3s ease-in-out;
  }

  &:hover i {
    transform: rotate(0deg);
    color: #fff;
  }
}
</style>
