<template>
  <div
    class="flag h-screen w-screen flex flex-col items-center justify-center text-center p-5"
  >
    <ErrorMessage
      v-if="isError && !isLoading"
      :errorType="errorCause"
      imageWidth="40 xl:w-72 mb-6 xl:mb-10"
      titleStyles="text-16px xl:text-24px mb-2 xl:mb-4 -my-2"
      messageStyles="text-12px xl:text-20px mx-0 md:mx-24 lg:mx-56 xxl:mx-76 -mt-1 -mb-4"
    />
    <template v-else-if="!isError && !isLoading">
      <img
        :src="require('@/app/ui/assets/svg/sended.svg')"
        class="w-40 xl:w-72 mb-6 xl:mb-10"
        alt="sended"
      />
      <h1
        class="text-16px xl:text-24px text-black-lp-300 font-bold mb-2 xl:mb-4"
      >
        Sanggahan anda telah diterima
      </h1>
      <h3
        class="text-12px xl:text-20px text-gray-lp-800 mx-0 md:mx-24 lg:mx-56 xxl:mx-76"
      >
        Terimakasih atas sanggahan yang telah anda kirim, mohon tunggu sebentar,
        sanggahan akan segera diproses.
      </h3>
    </template>
  </div>
</template>

<script lang="ts">
import { RequestRebuttalDex } from "@/data/payload/api/UniversalRequests";
import { Vue } from "vue-class-component";
import { UniversalController } from "../../controllers/UniversalController";

export default class Sanggahan extends Vue {
  mounted() {
    UniversalController.validateRebuttalDex(
      new RequestRebuttalDex({
        rdUniqCode: this.params?.uniqCode,
        rdSttNo: this.params?.stt_no
      })
    );
  }

  get params(): any {
    return this.$route.query;
  }

  get isLoading() {
    return UniversalController.isLoading;
  }
  get isError() {
    return UniversalController.isError;
  }
  get errorCause() {
    return UniversalController.errorCause;
  }
}
</script>

<style>
.flag {
  background: linear-gradient(180deg, #ffffff 24.61%, #fee8e8 134.33%);
}
</style>
