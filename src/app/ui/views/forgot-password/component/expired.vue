<template>
  <div
    class="bg-gray-lp-100 h-full min-h-screen w-screen justify-start items-center flex flex-col font-montserrat px-8"
  >
    <img
      src="@/app/ui/assets/images/logo-genesis-2x.png"
      class="w-64 mt-8 absolute mx-auto"
      alt="logo"
    />
    <div
      class="bg-gray-lp-100 h-full min-h-screen w-screen justify-center items-center flex flex-col"
    >
      <div
        class="flex flex-col w-full max-w-2xl text-12px xxl:text-14px text-center justify-center"
      >
        <img src="@/app/ui/assets/svg/deadline-expired.svg" alt="expired" />
        <span
          class="font-bold text-black-lp-100 text-28px lg:text-36px xxl:text-42px py-4"
          >Expired Link</span
        >
        <p class="text-12px xxl:text-14px text-gray-lp-300 mb-4">
          Link to request a new password has expired. Access has exceeded 1 x 24 hours. Please make a new request or contact Lion Parcel Customer Service.
        </p>
        <Button
          title="Back to Genesis"
          custom="px-12 bg-red-lp-200"
          :onClick="onHome"
        />
      </div>
    </div>
  </div>
  <Footer />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Footer from "@/app/ui/components/footer/index.vue";

@Options({ components: { Footer } })
export default class Expired extends Vue {
  onHome() {
    this.$router.push("/");
  }
}
</script>
