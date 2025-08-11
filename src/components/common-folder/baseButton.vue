<template>
  <router-link
    v-if="routeTo && btnType !== 'submit'"
    class="btn-custom"
    :to="routeTo"
    :class="[
      { [bgColor]: !active },
      { active: active },
      { 'with-icon': hasIcon },
    ]"
    :style="{ width: btnWidth }"
    @click="$emit('update:active')"
  >
    <slot name="icon" />
    <span>{{ btnText }}</span>
  </router-link>

  <button
    v-else
    :type="btnType"
    class="btn-custom"
    :class="[
      { [bgColor]: !active },
      { active: active },
      { 'with-icon': hasIcon },
    ]"
    :style="{ width: btnWidth }"
    @click="$emit('update:active')"
  >
    <slot name="icon" />
    <span>{{ btnText }}</span>
  </button>
</template>

<script setup>
import { useSlots, computed } from "vue";

const slots = useSlots();

const hasIcon = computed(() => !!slots.icon);
defineProps({
  btnType: {
    type: String,
    default: "button",
  },

  bgColor: {
    type: String,
    default: "btn-elearning-outline",
  },
  btnText: {
    type: String,
    default: "Get Started",
  },
  active: {
    type: Boolean,
    default: false,
  },
  routeTo: {
    type: String,
    default: "",
  },
  btnWidth: {
    type: String,
    default: "auto",
  },
});

defineEmits(["update:active"]);
</script>

<style lang="scss" scoped></style>
