<template>
  <transition name="notification">
    <div
      v-if="modelValue || (modelValue && data)"
      class="
        notification-card 
          bg-white text-12px xxl:text-14px w-auto z-30 border border-gray-lp-400 px-4 py-5 shadow-md rounded-md font-montserrat
      "
    >
      <div class="flex gap-x-6 justify-between items-start">
        <Icons :name="customIcon" :class="iconColor" />

        <div class="font-semibold text-black-lp-300" style="width: 20rem">
          {{ message }}
          <div class="font-normal mt-2">
            <div class="flex flex-row">
              <div class="w-5/12">
                {{ title }}
              </div>
              <div class="w-7/12">: {{ data.sttCommodityGroupName }}</div>
            </div>
          </div>
        </div>
        <!-- end content -->

        <img
          @click="closeNotification"
          src="@/app/ui/assets/svg/x-gray.svg"
          class="cursor-pointer"
          alt="close-icon"
        />
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";

class Props {
  data = prop<any>({
    type: Object,
    default: null
  });
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  timeout = prop<number>({
    type: Number,
    default: 0
  });
  message = prop<string>({
    type: String,
    default: ""
  });
  isAutoDisplay = prop<boolean>({
    type: Boolean,
    default: true
  });
  isAutoClose = prop<boolean>({
    type: Boolean,
    default: false
  });
  customIcon = prop<string>({
    type: String,
    default: ""
  });
  iconColor = prop<string>({
    type: String,
    default: ""
  });
  title = prop<string>({
    type: String,
    default: "Komoditas Group"
  });
}

@Options({
  emits: ["update:modelValue", "refresh", "close"]
})
export default class Notification extends Vue.with(Props) {
  closeNotification() {
    this.$emit("update:modelValue", false);
    this.$emit("close");
  }

  onRefresh(e: any) {
    this.$emit("refresh", e);
    this.closeNotification();
  }

  // update list
  mounted() {
    this.refreshList();
  }

  timer: any = "";
  updated() {
    this.refreshList();
    if (this.isAutoClose) {
      if (this.modelValue) {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          this.closeNotification();
        }, this.timeout * 1000);
      } else {
        this.closeNotification();
      }
    }
  }
  refreshList() {
    if (this.isAutoDisplay && !this.modelValue && this.timeout) {
      setTimeout(() => {
        this.$emit("update:modelValue", true);
      }, this.timeout * 1000);
    }
  }
}
</script>

<style scoped>
.notification-card {
  position: fixed;
  right: 2rem;
  top: 16rem;
}
.notification-enter-active,
.notification-leave-active {
  transition: all 1s ease-out;
}
.notification-enter-from,
.notification-leave-to {
  transform: translateX(500px);
}
</style>
