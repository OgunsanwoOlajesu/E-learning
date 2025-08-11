<template>
  <div class="logoCarousel-wrapper border">
    <div class="logo-track">
      <div class="logo-slide">
        <template v-for="card in cards" :key="card.id">
          <img :src="card.img" :alt="card.id" />
        </template>
      </div>
      <div class="logo-slide">
        <template v-for="card in cards" :key="card.id + '-duplicate'">
          <img :src="card.img" :alt="card.id" />
        </template>
      </div>
      <div class="logo-slide">
        <template v-for="card in cards" :key="card.id + '-duplicate'">
          <img :src="card.img" :alt="card.id" />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import Card1 from "@/assets/img/pics/Card1.png";
import Card2 from "@/assets/img/pics/Card2.png";
import Card3 from "@/assets/img/pics/Card3.png";
import Card4 from "@/assets/img/pics/Card4.png";
import Card5 from "@/assets/img/pics/Card5.png";
import Card6 from "@/assets/img/pics/Card6.png";
import Card7 from "@/assets/img/pics/Card7.png";

const cards = [
  { id: "item1", img: Card1 },
  { id: "item2", img: Card2 },
  { id: "item3", img: Card3 },
  { id: "item4", img: Card4 },
  { id: "item5", img: Card5 },
  { id: "item6", img: Card6 },
  { id: "item7", img: Card7 },
];
</script>

<style scoped>
.logoCarousel-wrapper {
  overflow: hidden;
  padding: 10px;
  background: #fcfcfd;
  width: 90%;
  max-width: 1536px;
  border-radius: 8px;
  margin: 4rem auto;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #fff 20%,
    #fff 80%,
    transparent
  );
}

.logo-track {
  display: flex;
  animation: scrollLeft 60s linear infinite;
  will-change: transform;
  backface-visibility: hidden;
  perspective: 1000px;
  transform-style: preserve-3d;
}

.logo-track:hover {
  animation-play-state: paused;
}

.logo-slide {
  display: flex;
  flex-shrink: 0;
}

.logo-track img {
  width: 150px;
  padding: 20px 30px;
  flex-shrink: 0;
  filter: opacity(0.6);
  transition: filter 0.3s ease;
  margin: 0;

  @media (min-width: 768px) {
    width: 200px;
    padding: 20px 50px;
  }
}

.logo-track img:hover {
  filter: opacity(1);
}

@keyframes scrollLeft {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-1890px);
  }
}
</style>
