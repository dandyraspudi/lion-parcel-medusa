<template>
  <DetailLayout
    :onBack="goBack"
    title="Instant Booking Shipment"
    :vertical-separator="false"
    :is-floating-action="true"
    fullPage
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
  >
    <template #data>
      <div class="grid gap-6 grid-cols-5">
        <DataWrapper class="col-span-2" label="Kota Asal">
          <LpInput disabled :modelValue="origin" />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Nama POS">
          <LpInput disabled :modelValue="partnerName" />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Tanggal Booking">
          <Datepicker class="mt-1.5" disabled v-model="form.pickupDate" />
        </DataWrapper>
        <DataWrapper class="col-span-4" label="Shipment ID/Booking ID" asterisk>
          <div class="py-2 opacity-50">
            Jumlah maksimum yang dapat diproses adalah 30 Shipment ID
          </div>
          <LpInput
            id="instant_booking_input_shipment_id"
            ref="inputStt"
            sizeInput="24px"
            @enter="isDisableAddShipmentId ? null : fetchShipmentId()"
            labelStacked="Contoh : B29QHDMQEZ"
            v-model.trim="form.shipmentId"
            @update:model-value="onConvertShipment"
            :bold="!!form.shipmentId"
            placeholder="Masukan shipment id/booking id atau scan barcode"
          />
        </DataWrapper>
      </div>
      <div class="w-2/12">
        <LpButton
          id="instant_booking_button_submit_add_shipment"
          @click="fetchShipmentId"
          customClass="px-12 py-2.5"
          title="Tambah"
          textColor="white"
          :disabled="isDisableAddShipmentId"
        />
      </div>
      <table-instant-booking />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, mixins } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import OutGoingMixins from "@/app/ui/views/out-going-shipment/out-going-mixin";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import TableInstantBooking from "./table-instant-booking/table.vue";
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import { ShipmentId } from "@/domain/entities/Booking";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import parseQRCode  from "@/app/infrastructures/misc/common-library/ParseQRcode";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";

@Options({
  components: {
    DetailLayout,
    TableInstantBooking
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  }
})
export default class Create extends mixins(OutGoingMixins) {
  // handle route leave and modal
  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    const path = "/booking";
    this.$router.push(path);
  }
  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }
  get detailDistrict() {
    return LocationController.districtDetail;
  }

  // handle stt number

  get isDisableAddShipmentId() {
    return !this.form.shipmentId || this.instantBookingList.length > 29;
  }

  // form model
  form = {
    pickupDate: new Date(),
    shipmentId: ""
  };
  get partnerName() {
    return `${this.dataProfile.account_type_detail.company_name}`;
  }
  get origin() {
    return `${this.dataProfile.account_location?.city_code} - ${this.dataProfile.account_location?.city_name}`;
  }

  get messageShipment() {
    if (this.form.shipmentId.startsWith("TKP")) {
      return "dilakukan dengan Kurir Rekomendasi.";
    }
    if (
      this.form.shipmentId.startsWith("B1") ||
      this.form.shipmentId.startsWith("B2")
    ) {
      return "berupa Shipment Bukalapak.";
    }
    if (
      this.form.shipmentId.startsWith("AP") ||
      this.form.shipmentId.startsWith("AS")
    ) {
      return "berupa Shipment Favorite.";
    }
    return "";
  }

  async fetchShipmentId() {
    dataLayer("instant_insert_shipment", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    if (!this.validationPrefixShipment) {
      playNotification("error");
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Penambahan Shipment ID Gagal !",
          message: `Shipment ID <b>“${this.form.shipmentId}”</b> tidak bisa diproses karena pengiriman
          ${this.messageShipment}`,
          textSuccess: "Kembali",
          onSubmit: () => MainAppController.closeMessageModal(),
          image: "image-modal-failed",
          idButtonSubmit: "instant_booking_pop_up_button_error_add_shipment"
        })
      );
      return;
    }
    const shipmentId = this.form.shipmentId;
    await InstantBookingController.getShipmentIdList({
      id: shipmentId,
      limit: 100,
      page: 1,
      callback: this.addShipmentToBook
    });
  }

  onConvertShipment = (value: string | number | null) => {
    if (String(value).includes("#")) {
      const val = String(value).split("#")[0]
      this.form.shipmentId = val
      return val
    }
    this.form.shipmentId = parseQRCode(value);
    return value
  }

  get validationPrefixShipment() {
    const shipmentId = this.form.shipmentId;
    return !(
      shipmentId.slice(0, 2) === "AP" ||
      shipmentId.slice(0, 2) === "AS" ||
      shipmentId.slice(0, 2) === "B1" ||
      shipmentId.slice(0, 2) === "B2" ||
      shipmentId.startsWith("TKP")
    );
  }

  addShipmentToBook(data: any) {
    if (data.length === 1) {
      this.onProcessBook(data[0]);
      return;
    }
    playNotification("error");
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Penambahan Shipment ID Gagal !",
        message: `Shipment ID <b>“${this.form.shipmentId}”</b> tidak bisa diproses karena alamat tujuan lebih dari satu.`,
        textSuccess: "Kembali",
        onSubmit: () => MainAppController.closeMessageModal(),
        image: "image-modal-failed",
        idButtonSubmit: "instant_booking_pop_up_button_error_address"
      })
    );
  }

  checkPieceData(data: any) {
    const result = false;
    for (const el of data) {
      if (
        el.shipment_goods_weight !== 0 &&
        el.shipment_goods_length !== 0 &&
        el.shipment_goods_width !== 0 &&
        el.shipment_goods_height !== 0
      ) {
        return true;
      }
    }
    return result;
  }

  async onProcessBook(detail: ShipmentId) {
    const indexCurrentShipment = this.instantBookingList.findIndex(
      (data: any) => {
        return data.shipmentAlgoId === detail.shipmentAlgoId;
      }
    );
    const senderData =
      !detail.shipmentSenderName ||
      !detail.shipmentSenderAddress ||
      !detail.shipmentSenderPhone;
    const receiverData =
      !detail.shipmentRecipientName ||
      !detail.shipmentRecipientAddress ||
      !detail.shipmentRecipientPhone;
    const destinationDistrictData =
      detail.shipmentDestinationDistrict &&
      detail.shipmentDestinationDistrict.id === 0;
    const detailProduct = !detail.shipmentProduct;
    const shipmentGoodDetail =
      detail.shipmentGoodDetail &&
      this.checkPieceData(detail.shipmentGoodDetail);
    if (indexCurrentShipment > -1) {
      playNotification("error");
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Penambahan Shipment ID Gagal !",
          message: `No. Shipment ID <b>“${this.form.shipmentId}”</b> sudah di input`,
          textSuccess: "Kembali",
          onSubmit: () => MainAppController.closeMessageModal(),
          image: "image-modal-failed",
          idButtonSubmit: "instant_booking_pop_up_button_error_duplicate_id"
        })
      );
      return;
    }
    if (detail.STT) {
      playNotification("error");
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Penambahan Shipment ID Gagal !",
          message: `Shipment ID <b>“${this.form.shipmentId}”</b> tidak bisa diproses karena sudah berstatus booking`,
          textSuccess: "Kembali",
          onSubmit: () => MainAppController.closeMessageModal(),
          image: "image-modal-failed",
          idButtonSubmit: "instant_booking_pop_up_button_error_status_booking"
        })
      );
      return;
    }

    if (
      senderData ||
      receiverData ||
      destinationDistrictData ||
      detailProduct
    ) {
      playNotification("error");
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Penambahan Shipment ID Gagal !",
          message: `Shipment ID <b>“${this.form.shipmentId}”</b> tidak bisa diproses karena terdapat data mandatory yang kosong atau tidak ada`,
          textSuccess: "Kembali",
          onSubmit: () => MainAppController.closeMessageModal(),
          image: "image-modal-failed",
          idButtonSubmit: "instant_booking_pop_up_button_error_data_mandatory"
        })
      );
      return;
    }
    if (!shipmentGoodDetail) {
      playNotification("error");
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Penambahan Shipment ID Gagal !",
          message: `Shipment ID <b>“${this.form.shipmentId}”</b> tidak bisa diproses karena barang kosong atau tidak ada`,
          textSuccess: "Kembali",
          onSubmit: () => MainAppController.closeMessageModal(),
          image: "image-modal-failed",
          idButtonSubmit: "instant_booking_pop_up_button_error_empty_goods"
        })
      );
      return;
    }

    if (detail.shipmentProduct === "INTERPACK") {
      MainAppController.showLoading();
      const listZipCodes = await this.fetchOriginListZipCode(
        detail.shipmentDestinationDistrict.id
      );
      MainAppController.closeLoading();
      if (!listZipCodes.length) {
        MainAppController.showMessageModal(
          new ModalMessageEntities({
            title: "Penambahan Shipment ID Gagal !",
            message: `Shipment ID <b>“${this.form.shipmentId}”</b> tidak bisa diproses karena terdapat data mandatory yang kosong atau tidak ada`,
            textSuccess: "Kembali",
            onSubmit: () => MainAppController.closeMessageModal(),
            image: "image-modal-failed",
            idButtonSubmit: "instant_booking_pop_up_button_error_data_mandatory"
          })
        );
        return;
      }
      detail.postalCodeDestination = listZipCodes[0];
    }

    playNotification("success");
    InstantBookingController.setSttToBeBook(detail);
    this.form.shipmentId = "";
  }

  get instantBookingList() {
    return InstantBookingController.sttToBeBook;
  }

  async fetchOriginListZipCode(idDistrict: number) {
    const responseDistrictData = await LocationController.getDetailDistrict({
      id: idDistrict,
      notSaveDetail: true
    });
    return responseDistrictData.originListZipCode;
  }
}
</script>
