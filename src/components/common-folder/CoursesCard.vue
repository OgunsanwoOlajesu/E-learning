<template>
  <div
    class="card h-100"
    data-aos="fade-up"
    data-aos-anchor-placement="top-bottom"
  >
    <div class="content">
      <img :src="image" />

      <div class="courses-tx-content">
        <div class="info">
          <div class="info-tx">
            <p class="border px-3 py-2">
              {{ duration }}
            </p>
            <p class="border px-3 py-2">
              {{ level }}
            </p>
          </div>
          <h4>
            By
            {{ instructor }}
          </h4>
        </div>

        <div class="text">
          <h2>
            {{ title }}
          </h2>
          <p class="text-muted des">
            {{ description }}
          </p>
        </div>
      </div>
    </div>

    <div class="btn p-0 mt-2">
      <baseButtonVue
        :routeTo="`/${link}`"
        :active="activeBtn === link"
        @update:active="activeBtn = link"
        btnWidth="100%"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import baseButtonVue from "@/components/common-folder/baseButton.vue";

defineProps({
  image: {
    type: String,
    required: true,
  },

  duration: {
    type: String,
    required: true,
  },
  level: {
    type: String,
    required: true,
  },
  instructor: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.card {
  overflow: hidden;
  background: white;
  padding: 24px;
  border-radius: 10px !important;
}

.card .content img {
  width: 100%;
  border-radius: 6px;
  margin-bottom: 1.5em;
}

.info {
  margin-bottom: 1.5em;
}

.info .info-tx {
  display: flex;
  gap: 1em;
  margin-bottom: 0.875em;
}

.info .info-tx p {
  font-size: 14px;
  border: 1px solid var(--white-95);
  padding: 1em 1.2em;
  border-radius: 9px;
  -webkit-border-radius: 9px;
  -moz-border-radius: 9px;
  -ms-border-radius: 9px;
  -o-border-radius: 9px;
}

.courses-tx-content .text {
  font-size: 14px;
}

.courses-tx-content .text p {
  margin-top: 0.5em;
  line-height: 1.2rem;
}

.courses-cards .btn {
  margin: 1.3em 0;
}
</style>
