<template>
  <Loading message="Permintaan cetak STT sedang diproses" v-model="isLoading" />
  <div
    v-if="!isLoading && isNotFound"
    class="flex flex-row font-montserrat overflow-hidden max-h-screen"
  >
    <div
      id="key-content"
      class="false bg-gray-lp-700 min-h-screen max-h-screen flex flex-col justify-between relative text-12px xxl:text-14px"
      style="box-shadow: rgb(224, 224, 224) 0px 0px 15px 0px;"
    >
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
    <div :class="`px-8 flex flex-col w-full overflow-hidden relative`">
      <UniversalPrintNotFound />
    </div>
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent } from "vue";
import { Options, Vue } from "vue-class-component";
const UniversalPrintNotFound = defineAsyncComponent({
  loader: () => import("@/app/ui/views/universal-print/not-found.vue")
});
import Loading from "@/app/ui/components/loading/index.vue";
import { UniversalPrintController } from "@/app/ui/controllers/UniversalPrintController";

@Options({
  components: {
    Loading,
    UniversalPrintNotFound
  }
})
export default class IndexV2 extends Vue {
  mounted() {
    this.getDetail();
  }

  get isLoading() {
    return UniversalPrintController.isLoading;
  }
  get isNotFound() {
    return UniversalPrintController.isNotFound;
  }

  async getDetail() {
    // url/print/stt?q=123123123123&client=1234
    const queryParams = new URLSearchParams(window.location.search);
    const sttNo = queryParams.get("q");
    const clientId = queryParams.get("client");
    if (sttNo && clientId) {
      const resp = await UniversalPrintController.getDetailSttExternal({
        sttNo: sttNo,
        clientId: clientId
      });
      if (resp) {
        UniversalPrintController.setLoading(true);
        await this.onPrint();
        UniversalPrintController.setLoading(false);
      }
      return;
    }
    UniversalPrintController.setNotFound(true);
  }
  get detailData() {
    return UniversalPrintController.sttDetail;
  }

  async onPrint() {
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    await book.default.methods.generateReceipt(
      this.detailData,
      "universal",
      this.detailData.sttShipmentId,
      1,
      false
    );
  }
}
</script>
