<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <circle cx="10" cy="10" r="10" fill="currentColor" />
    <path
      stroke="#fff"
      stroke-linecap="round"
      stroke-width="2"
      d="M10 5.833v8.334M14.167 10H5.834"
    />
  </svg>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class PlusCircle extends Vue {}
</script>
