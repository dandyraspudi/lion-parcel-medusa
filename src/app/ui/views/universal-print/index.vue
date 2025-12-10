<template>
  <div class="flex flex-row font-montserrat overflow-hidden max-h-screen">
    <div
      id="key-content"
      class="false bg-gray-lp-700 min-h-screen max-h-screen flex flex-col justify-between relative text-12px xxl:text-14px"
      style="box-shadow: rgb(224, 224, 224) 0px 0px 15px 0px;"
    >
      <div>
        <div
          id="key-logo"
          class="flex flex-row items-center border-b border-gray-lp-400 relative px-4 py-4"
        >
          <div class="flex flex-row items-center">
            <img
              :src="require('@/app/ui/assets/svg/logo-client.svg')"
              class="mr-2 w-40"
              alt="logo"
            />
          </div>
        </div>
      </div>
    </div>
    <div :class="`px-8 flex flex-col w-full overflow-hidden relative`">
      <PageDetailLazyLoad v-if="isLoading" :isBack="false" />
      <template v-else>
        <ErrorMessage
          v-if="isError"
          :errorType="errorCause"
          :onTryAgain="getDetail"
        />
        <DetailUniversalPrint v-if="!isError && detailData.sttNo" />
        <UniversalPrintNotFound v-if="isNotFound && !isError" />
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent } from "vue";
import { Options, Vue } from "vue-class-component";
const DetailUniversalPrint = defineAsyncComponent({
  loader: () => import("@/app/ui/views/universal-print/detail.vue")
});
const UniversalPrintNotFound = defineAsyncComponent({
  loader: () => import("@/app/ui/views/universal-print/not-found.vue")
});

import { UniversalPrintController } from "@/app/ui/controllers/UniversalPrintController";

@Options({
  components: {
    DetailUniversalPrint,
    UniversalPrintNotFound
  }
})
export default class UniversalPrint extends Vue {
  mounted() {
    this.getDetail();
  }

  get isLoading() {
    return UniversalPrintController.isLoading;
  }
  get isError() {
    return UniversalPrintController.isError;
  }
  get isNotFound() {
    return UniversalPrintController.isNotFound;
  }
  get errorCause() {
    return UniversalPrintController.errorCause;
  }

  async getDetail() {
    // url/print/stt?q=123123123123&client=1234
    const queryParams = new URLSearchParams(window.location.search);
    const sttNo = queryParams.get("q");
    const clientId = queryParams.get("client");
    if (sttNo && clientId) {
      await UniversalPrintController.getDetailSttExternal({
        sttNo: sttNo,
        clientId: clientId
      });
      return;
    }
    UniversalPrintController.setNotFound(true);
  }
  get detailData() {
    return UniversalPrintController.sttDetail;
  }
}
</script>
