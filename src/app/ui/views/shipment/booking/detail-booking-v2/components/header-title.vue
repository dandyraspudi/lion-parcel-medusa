<template>
  <div class="header-title">
    <div class="info-wrapper flex gap-2.5 justify-center items-center">
      <!-- back -->
      <img id="button_back_detail_stt" src="@/app/ui/assets/svg/arrow-left.svg" @click="goBack" class="w-6 cursor-pointer" alt="back" />

      <!-- no. stt -->
      <p class="header-title__stt-no">
        {{ shipmentBookingDetailDataProps.sttNo }}
      </p>

      <!-- status pill -->
      <div :class="`header-title__pill-status ${getPillsColorClass}`">
        {{ shipmentBookingDetailDataProps.sttLastStatus }}
      </div>

      <!-- product type image -->
      <div class="header-title__product-type-image">
        <img :src="mapProductLogo(shipmentBookingDetailDataProps.sttProductTypeName)" class="h-5" alt="product-logo" />
      </div>

      <!-- delivery type pill image -->
      <div v-if="getDeliveryTypeImage" class="header-title__delivery-type-image">
        <img :src="getDeliveryTypeImage" alt="delivery-type" />
      </div>
    </div>


    <!-- buttons -->
    <div
      class="buttons-wrapper flex gap-2.5 justify-center items-center"
    >
      <LpButton
        v-if="shipmentBookingDetailDataProps.sttIsAllowCancel"
        id="button_cancel_detail_stt"
        @click="toggleCancelationModal"
        title="Batalkan"
        color="red-lp-100"
        textColor="red-lp-100"
        outline
        iconV2
        iconColor="red-lp-100"
        customClass="w-28"
      />

      <LpButton
        id="button_track_detail_stt"
        @click="() => openInNewTab(`/shipment/tracking/stt?stt-no=${shipmentBookingDetailDataProps.sttNo}`)"
        title="Lacak"
        outline
        color="black-lp-200"
        customClass="w-28"
      />

      <LpButton
        v-if="shipmentBookingDetailDataProps.sttIsAllowEdit"
        id="button_edit_detail_stt"
        @click="() => handleEditBookingButton()"
        title="Ubah Booking"
        outline
        color="black-lp-200"
        customClass="w-28"
      />

      <!-- STT duplication -->
      <LpButton
        id="button_duplicate_detail_stt"
        @click="toggleDuplicationMenu"
        title="Duplicate STT"
        outline
        color="black-lp-200"
        customClass="w-28"
      />
      <OverlayPanel ref="duplicationMenuRef" appendTo="body" style="width: auto">
        <LpButton
          @click="() => $router.push(`/booking-v2/${shipmentBookingDetailDataProps.sttId}/create`)"
          class="w-60"
          flat
          dense
          iconLeft="duplicate"
          iconV2
          title="Duplicate STT untuk retail"
          color="gray-lp-300"
          iconColor="gray-lp-600"
          sizeIcon="w-5"
        />
        <hr />
        <LpButton
          @click="() => $router.push(`/booking-v2/${shipmentBookingDetailDataProps.sttId}/create-client`)"
          class="w-60"
          flat
          dense
          iconLeft="duplicate"
          iconV2
          title="Duplicate STT untuk client"
          color="gray-lp-300"
          iconColor="gray-lp-600"
          sizeIcon="w-5"
        />
      </OverlayPanel>

      <!-- print receipt -->
      <LpButton
        id="button_print_detail_stt"
        @click="togglePrintMenu"
        :title="$t('trackingCargo.buttonPrintReceipt')"
        outline
        :icon="isOpenPrintMenu ? 'chevron-up' : 'chevron-down'"
        color="black-lp-200"
        customClass="w-28"
      />
      <OverlayPanel ref="printMenuRef" appendTo="body" style="width: auto">
        <LpButton
          @click="handlePrintClick('thermal', $event)"
          class="w-60"
          flat
          dense
          iconLeft="printer"
          title="Print Thermal Resi"
        />
        <hr />
        <LpButton
          @click="handlePrintClick('thermal-pdf', $event)"
          class="w-60"
          flat
          dense
          iconLeft="document-download-outline-grey"
          title="Print Thermal Resi PDF"
        />
        <hr />
        <LpButton
          @click="handlePrintClick('basic', $event)"
          class="w-60"
          flat
          dense
          iconLeft="document-download-outline-grey"
          title="Print Basic/Save to PDF"
        />
      </OverlayPanel>
    </div>

  </div>

  <DetailRejectPopup
    :custom-path="customPath"
    v-model:isShow="isRejectPopup"
    :sttNumber="shipmentBookingDetailDataProps.sttNo"
    isDetail
    @success="handleDetailRejectPopUpSuccess"
  />
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { ShipmentBookingDetail } from "@/domain/entities/ShipmentBooking";
import LpButton from "@/app/ui/components/lp-button/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import { defineAsyncComponent } from "vue";
const DetailRejectPopup = defineAsyncComponent({
  loader: () =>
    import(
      "@/app/ui/views/shipment/booking/detail-booking/detail-reject-popup.vue"
    )
});

class Props {
  shipmentBookingDetailDataProps = prop<ShipmentBookingDetail>({
    type: ShipmentBookingDetail,
    required: true,
  });
}

@Options({
  emits: ["cancelationSuccess"],
  components: {
    LpButton,
    OverlayPanel,
    DetailRejectPopup,
  },
})
export default class HeaderTitle extends Vue.with(Props) {

  onSetRefs() {
    this.refs = this.$refs;
  }

  get isHeader() {
    return true;
  }
  get id(): number {
    return Number(this.$route.params.id);
  }

  get getPillsColorClass(): string {
    const statusColorMap: Record<string, string> = {
      POD: "blue",
      CNX: "blue",
      RTS: "blue",
      CLAIM: "blue",
      CI: "blue",
      RTSHQ: "blue",
      "STT ADJUSTED POD": "blue",
      REROUTE: "blue",
      CNXCD: "blue",
      HALCD: "blue",
      SCRAPCD: "blue",

      DEX: "red",
      SCRAP: "red",
      SHORTLAND: "red",
      "MIS-ROUTE": "red",
      CODREJ: "red",
      MISSING: "red",
      DAMAGE: "red",
      "NOT RECEIVED": "red",
      MISBOOKING: "red",
      REJECTED: "red"
    };

    const status = this.shipmentBookingDetailDataProps.sttLastStatus;
    const color = statusColorMap[status];
    return color ? `--${color}` : "";
  }


  get getDeliveryTypeImage() {
    if (!this.shipmentBookingDetailDataProps.sttIsCod) return false;
    if (this.shipmentBookingDetailDataProps.sttIsCod && !this.shipmentBookingDetailDataProps.sttIsDfod)
      return require("@/app/ui/assets/svg/cod-logo-2.svg");
    if (this.shipmentBookingDetailDataProps.sttIsCod && this.shipmentBookingDetailDataProps.sttIsDfod)
      return require("@/app/ui/assets/svg/new-dfod.svg");
    return false;
  }

  mapProductLogo(productCode: string) {
    const logoMap: any = {
      REGPACK: require("@/app/ui/assets/svg/product-logo/regpack-active.svg"),
      BOSSPACK: require("@/app/ui/assets/svg/product-logo/bosspack-active.svg"),
      INTERPACK: require("@/app/ui/assets/svg/product-logo/interpack-active.svg"),
      JAGOPACK: require("@/app/ui/assets/svg/product-logo/jagopack-active.svg"),
      JUMBOPACK: require("@/app/ui/assets/svg/product-logo/jumbopack-active.svg"),
      JUMBOPACKH2H: require("@/app/ui/assets/svg/product-logo/jumbopackh2h-active.svg"),
      ONEPACK: require("@/app/ui/assets/svg/product-logo/onepack-active.svg"),
      OTOPACK150: require("@/app/ui/assets/svg/product-logo/otopack-150-active.svg"),
      OTOPACK250: require("@/app/ui/assets/svg/product-logo/otopack-250-active.svg"),
      SAMEDAY: require("@/app/ui/assets/svg/product-logo/sameday-active.svg"),
      BIGPACK: require("@/app/ui/assets/svg/product-logo/bigpack-active.svg")
    };

    return logoMap[productCode] || null;
  }

  goBack() {
    this.$router.back();
  }



  
  // actions
  modalInputShipmentId = false;
  refs: any = {};
  isRejectPopup = false;

  // cancelation
  async toggleCancelationModal() {
    MainAppController.showLoading();
    await PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "CNX",
        reasonStatus: "active",
        isNotShownEnable: this.shipmentBookingDetailDataProps.sttLastStatus === "STI"
      })
    );
    MainAppController.closeLoading();
    this.isRejectPopup = true;
  }
  get customPath() {
    return this.$route?.meta?.customPath
      ? `/shipment/${this.$route?.meta?.customPath}`
      : `${this.$route?.meta?.bookingPath}`;
  }

  handleDetailRejectPopUpSuccess() {
    this.$emit("cancelationSuccess");
  }

  // edit booking
  handleEditBookingButton() {
    if(this.shipmentBookingDetailDataProps.isNewForm) {
      this.$router.push(`/booking-v2/${this.shipmentBookingDetailDataProps.sttId}/edit-v3`)
    } else {
      this.$router.push(`/booking/${this.shipmentBookingDetailDataProps.sttId}/edit`)
    }
  }

  // duplication
  toggleDuplicationMenu(event: any) {
    this.onSetRefs();
    const refs: any = this.refs;
    refs["duplicationMenuRef"]?.toggle(event);
  }
  get isOpenDuplicationMenu() {
    return this.refs.duplicationMenuRef?.visible;
  }

  // print menu
  togglePrintMenu(event: any) {
    this.onSetRefs();
    const refs: any = this.refs;
    refs["printMenuRef"]?.toggle(event);
  }

  get isOpenPrintMenu() {
    return this.refs.printMenuRef?.visible;
  }

  async print(type: string) {
    const language = this.shipmentBookingDetailDataProps.sttProductTypeName === "INTERPACK" ? "en" : "id";
    const book: any = await import(
      "@/app/ui/views/shipment/booking/create-booking/payment-detail/book.vue"
    );
    const printType: any = {
      thermal: () =>
        book.default.methods.printThermal(
          this.shipmentBookingDetailDataProps.sttId,
          language,
          this.shipmentBookingDetailDataProps.sttNo,
        ),
      "thermal-pdf": () =>
        book.default.methods.printBasic(
          this.shipmentBookingDetailDataProps.sttId,
          0,
          language,
          false,
          true,
          this.shipmentBookingDetailDataProps.sttNo
        ),
      basic: () =>
        book.default.methods.printBasic(
          this.shipmentBookingDetailDataProps.sttId,
          1,
          language,
          undefined,
          undefined,
          this.shipmentBookingDetailDataProps.sttNo
        )
    };

    printType[type]();
  }

  handlePrintClick(type: string, event: Event) {
    this.print(type);
    this.togglePrintMenu(event);
  }

  // misc
  openInNewTab(url: string): void {
    const newWindow = window.open(url, '_blank');
    if (newWindow) newWindow.opener = null;
  }

}
</script>

<style scoped>
.header-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid #eaecf0;
  letter-spacing: -2%;
  line-height: 100%;

  &__stt-no {
    font-size: 20px;
    font-weight: 600;
    color: #182230;
  }

  &__pill-status {
    font-weight: 700;
    border-radius: 100px;
    padding: 4px 10px;
    background-color: #ebecf0;
    color: #4d4d4d;

    &.--blue {
      background-color: #9bc4fa;
      color: #1c54c5;
    }

    &.--red {
      background-color: #f2b1af;
      color: #d04c4f;
    }
  }

  &__delivery-type-image {
    border: 1px solid #eaecf0;
    border-radius: 14px;
    padding: 6px 8px;
  }

}

</style>
