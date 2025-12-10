<template>
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M8 15.5C12.1421 15.5 15.5 12.1421 15.5 8C15.5 3.85786 12.1421 0.5 8 0.5C3.85786 0.5 0.5 3.85786 0.5 8C0.5 12.1421 3.85786 15.5 8 15.5ZM8.83333 4.66667C8.83333 4.20643 8.46024 3.83333 8 3.83333C7.53976 3.83333 7.16667 4.20643 7.16667 4.66667V8.41667C7.16667 8.8769 7.53976 9.25 8 9.25H11.3333C11.7936 9.25 12.1667 8.8769 12.1667 8.41667C12.1667 7.95643 11.7936 7.58333 11.3333 7.58333H8.83333V4.66667Z"
      fill="white"
    />
  </svg>
</template>

<script lang="ts">
import { prop, Vue } from "vue-class-component";

class Props {
  fill = prop<boolean>({
    default: false,
    type: Boolean
  });
}
export default class TimeWhite extends Vue.with(Props) {}
</script>
