<template>
  <div class="video">
    <img :src="VideoImage" alt="" />
    <div class="play">
      <i class="fas fa-play"></i>
    </div>
  </div>
</template>

<script setup>
import VideoImage from "../../assets/img/pics/video-img.jpg";
</script>

<style lang="scss" scoped>
.video {
  display: flex;
  justify-content: center;
  position: relative;
  margin-bottom: 2em;
}
.video img {
  width: 100%;
  max-width: 1596px;
  height: 100%;
  object-fit: cover;
  border-radius: 15px;
}
.play {
  position: absolute;
  top: 50%;
  right: 0;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(238, 238, 238, 0.507);
  display: flex;
  justify-content: center;
  align-items: center;
  width: 70px;
  height: 70px;
  border-radius: 50%;
}
.play i {
  color: var(--whiteColor);
  font-size: 2rem;
  cursor: pointer;
}
</style>
