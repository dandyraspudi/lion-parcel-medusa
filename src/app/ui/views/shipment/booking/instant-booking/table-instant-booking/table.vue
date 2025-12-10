<template>
  <div>
    <div v-if="instantBookingList.length > 0">
      <hr />
      <div class="flex flex-row justify-between my-8">
        <div>
          <p class="font-semibold text-black-lp-200 text-14px">
            Total Shipment ID
          </p>
          <p class="font-semibold text-red-lp-300 mt-2 text-20px">
            {{ instantBookingList.length }}
          </p>
        </div>
        <div class="flex gap-x-4">
          <LpButton
            id="instant_booking_button_delete"
            outline
            iconLeft="delete"
            @click="onShowDelete"
            title="Hapus"
            textColor="red-lp-300"
          />
          <LpButton
            id="instant_booking_button_submit_booking"
            @click="onSave"
            title="Booking"
            textColor="white"
            :disabled="instantBookingList.length === 0"
          />
        </div>
      </div>
      <div class="relative">
        <TableV2
          :columns="columns"
          :data="instantBookingList"
          v-model:pagination="pagination"
          :is-hard-pagination="true"
        />
      </div>
    </div>
    <!-- Remove Prefix -->
    <Dialog
      v-model="showDeletePrefix"
      :persistent="true"
      :onReset="onCloseDelete"
    >
      <div class="flex flex-row">
        <img
          :src="
            require(`@/app/ui/assets/svg/${
              prefixSuccessDelete ? 'delete-success' : 'delete-confirm'
            }.svg`)
          "
          class="w-40 mr-12"
          alt="update status"
        />
        <div class="flex flex-col space-y-3">
          <div class="text-20px font-semibold text-black-lp-200">
            Hapus Barang
          </div>
          <div class="space-y-1">
            <div class="text-12px xxl:text-14px text-gray-lp-600 pr-12">
              Masukan Shipment ID/Booking ID atau Scan <br />
              Barcode/QR Code untuk barang yang ingin dihapus <br />
              dari daftar Instant Booking
            </div>
            <LpInput
              id="instant_booking_input_delete_shipment"
              ref="deletePrefix"
              :error="!!errorPrefixDelete"
              :errorCaption="errorPrefixDelete"
              @enter="onValidateDeletePrefix"
              v-model="prefixToDelete"
            />
          </div>
          <div v-if="prefixListTrash.length > 0" class="space-y-2">
            <div class="text-gray-lp-600 text-12px xxl:text-14px">Terhapus</div>
            <div
              class="flex flex-row"
              v-for="item of prefixListTrash"
              :key="item"
            >
              <img
                src="@/app/ui/assets/svg/check-circle.svg"
                class="w-5 mr-2"
                alt="check circle"
              />
              <div class="text-gray-lp-300 text-12px xxl:text-14px">
                {{ item }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex justify-end space-x-3">
        <LpButton
          id="instant_booking_button_cancel_delete_shipment"
          @click="onCloseDelete"
          customClass="px-10 py-2"
          textColor="red-lp-100"
          outline
          title="Batal"
          class="mt-10"
        />
        <LpButton
          id="instant_booking_button_submit_delete_shipment"
          :disabled="!prefixToDelete"
          @click="ondeletePrefixNumber"
          customClass="px-10 py-2"
          textColor="white"
          title="Hapus"
          class="mt-10"
        />
      </div>
    </Dialog>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue } from "vue-class-component";
import { InstantBookingController } from "@/app/ui/controllers/InstantBookingController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import {
  DetailInstantBookingListData,
  InstantBookingSession
} from "@/domain/entities/InstantBooking";
import { ShipmentId } from "@/domain/entities/Booking";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { ShipmentInstantBooking } from "@/data/payload/api/ShipmentBookingRequest";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";

export default class Table extends Vue {
  // Table
  pagination = { page: 1, limit: 15 };
  columns = [
    {
      name: "No.",
      styleHead: "w-1/20 text-left whitespace-no-wrap",
      styleBody: "text-red-lp-200 text-center",
      render: (item: any, index: any) => {
        return `<div class='text-left'>${index +
          1 +
          this.pagination.limit * (this.pagination.page - 1)}</div>`;
      }
    },
    {
      name: "Shipment ID",
      styleHead: "w-2/20 text-left whitespace-no-wrap",
      styleBody: "text-red-lp-200 text-center",
      render: (item: any) => {
        return `<div class='text-left'>
          ${item.shipmentAlgoId}
        </div>`;
      }
    },
    {
      name: "Pengirim",
      styleHead: "w-3/20 text-left whitespace-no-wrap",
      styleBody: "text-red-lp-200 text-center",
      render: (item: any) => {
        return `<div class='text-left'>
          <p class='font-semibold'>${item.shipmentSenderName}</p>
          ${item.shipmentSenderPhone}
        </div>`;
      }
    },
    {
      name: "Penerima",
      styleHead: "w-3/20 text-left whitespace-no-wrap",
      styleBody: " text-center",
      render: (item: any) => {
        return `<div class='text-left'>
         <p class='font-semibold'> ${item.shipmentRecipientName}</p>
         ${item.shipmentRecipientPhone}
        </div>`;
      }
    },
    {
      name: "Alamat Penerima",
      styleHead: "w-6/20 text-left whitespace-no-wrap",
      styleBody: "text-center",
      render: (item: any) => {
        return `<div class='flex'>
          ${item.shipmentRecipientAddress}
        </div>`;
      }
    },
    {
      name: "Total Koli",
      styleHead: "text-left whitespace-no-wrap",
      styleBody: "w-1/20 text-center",
      render: (item: any) => {
        return `<div class='text-center'>
          ${(item.STT && item.STT.sttPieces.length) ||
            item.shipmentGoodDetail.length}
        </div>`;
      }
    },
    {
      name: "Total Berat Dikenakan Biaya",
      styleHead: "text-left whitespace-no-wrap",
      styleBody: "w-1/5 text-red-lp-200 text-center",
      render: (item: any) => {
        return `<div class='text-left'>
          ${(item.STT && item.STT.sttChargeableWeight) ||
            item.shipmentChargeableWeight} Kg
        </div>`;
      }
    }
  ];

  mounted() {
    InstantBookingController.setInstantBookingList(
      JSON.parse(localStorage.getItem("instant-booking-list") || "[]")
    );
  }

  onSave() {
    dataLayer("instant_booking_button_clicked", {}, [
      "timestamp",
      "userType",
      "userId"
    ]);
    this.createSession();
  }

  get instantBookingList(): ShipmentId[] {
    return InstantBookingController.sttToBeBook;
  }

  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }

  get origin() {
    const detail = LocationController.districtDetail;
    return {
      id: detail.id,
      name: `${detail.name}, ${detail.cityName}`,
      code: `${detail.code}`,
      cityCode: `${detail.cityCode}`,
      ursaCode: detail.ursaCode,
      cityId: detail.cityId,
      cityName: detail.cityName
    };
  }

  async createSession() {
    MainAppController.closeMessageModal();
    // create session
    const instantBookingId = await InstantBookingController.createSession(
      new InstantBookingSession({
        posId: this.dataProfile.account_type_detail?.id,
        posName: this.dataProfile.account_type_detail?.company_name,
        originCityId: this.dataProfile.account_location?.city_code,
        originCityName: this.dataProfile.account_location?.city_name,
        totalShipmentId: this.instantBookingList.length,
        stt: this.instantBookingList.map(
          (item: ShipmentId) =>
            new DetailInstantBookingListData({
              ibdShipmentId: item.shipmentAlgoId,
              ibdShipmentPackageId: item.shipmentPacketId,
              chargeableWeight: item.shipmentChargeableWeight
            })
        )
      })
    );
    if (!instantBookingId) return;
    await this.createBookingShipment(instantBookingId);
  }
  async createBookingShipment(instantBookingId: any) {
    MainAppController.showLoading();
    // create booking
    const createBookingRes = {
      success: 0,
      failed: 0
    };
    const stt: DetailInstantBookingListData[] = [];

    let delay = 0;
    const delayIncrement = 500;
    const requestBookingShipment = this.instantBookingList.map(
      (shipment: ShipmentId) => {
        delay += delayIncrement;
        return new Promise(resolve => {
          setTimeout(resolve, delay);
        }).then(() => {
          return ShipmentBookingController.addInstantBooking(
            new ShipmentInstantBooking({
              shipmentPackageId: shipment.shipmentPacketId,
              stt: {
                sttNo: "",
                sttShipmentId: shipment.shipmentAlgoId,
                sttTaxNumber: "",
                sttGoodsEstimatePrice: shipment.shipmentGoodsPriceEstimation,
                sttGoodsStatus: shipment.shipmentGoodsStatus,
                sttNoRefExternal: "",
                sttOriginCityId: this.origin.cityCode,
                sttDestinationCityId: shipment.shipmentDestinationCity?.code,
                sttOriginDistrictId: this.origin.code,
                sttDestinationDistrictId:
                  shipment.shipmentDestinationDistrict?.code,
                sttSenderName: shipment.shipmentSenderName,
                sttSenderPhone: shipment.shipmentSenderPhone,
                sttSenderAddress: shipment.shipmentSenderAddress,
                sttRecipientName: shipment.shipmentRecipientName,
                sttRecipientPhone: shipment.shipmentRecipientPhone,
                sttRecipientAddress: shipment.shipmentRecipientAddress,
                sttProductType: shipment.shipmentProduct,
                sttCommodityCode: shipment.shipmentCommodityCode || "GEN",
                sttInsuranceType: shipment.shipmentInsurance,
                sttIsDo: shipment.isDO,
                sttIsCod: shipment.shipmentIsCod,
                sttCodFee: shipment.codFee,
                sttCodAmount: shipment.codAmount,
                sttPieces: shipment.shipmentGoodDetail.length
                  ? shipment.shipmentGoodDetail.map((pieces: any) => ({
                      stt_piece_length: pieces.shipment_goods_length,
                      stt_piece_width: pieces.shipment_goods_width,
                      stt_piece_height: pieces.shipment_goods_height,
                      stt_piece_gross_weight: pieces.shipment_goods_weight
                    }))
                  : [],
                postalCodeDestination: shipment.postalCodeDestination,
                addressReceiverType: "home"
              },
              districtOrigin: {
                id: this.origin.id,
                code: this.origin.code,
                name: this.origin.name,
                ursaCode: this.origin.ursaCode,
                city: {
                  id: this.origin.cityId,
                  code: this.origin.cityCode,
                  name: this.origin.cityName
                }
              },
              districtDestination: {
                id: shipment.shipmentDestinationDistrict.id,
                code: shipment.shipmentDestinationDistrict.code,
                name: shipment.shipmentDestinationDistrict.name,
                ursaCode: shipment.shipmentDestinationDistrict.ursaCode,
                city: {
                  id: shipment.shipmentDestinationCity.id,
                  code: shipment.shipmentDestinationCity.code,
                  name: shipment.shipmentDestinationCity.name
                }
              },
              commodity: {
                commodityId: shipment.shipmentCommodityId,
                commodityCode: shipment.shipmentCommodityCode,
                commodityName: shipment.shipmentCommodityName,
                commodityDocumentSurcharge:
                  shipment.shipmentCommodityDocumentSurcharge,
                hsCode: shipment.shipmentCommodityHsCode
              },
              partner: {
                id: this.dataProfile.account_type_detail?.id,
                name: this.dataProfile.account_type_detail?.company_name,
                code: this.dataProfile.account_type_detail?.code,
                partnerExternalCode: this.dataProfile.account_type_detail
                  ?.partnerExternalCode,
                partnerLocation: {
                  id: this.dataProfile.account_type_detail?.partnerLocation?.id,
                  districtCode: this.dataProfile.account_type_detail
                    ?.partnerLocation?.district_code
                },
                partnerLocationList: []
              }
            })
          )?.then((result: any) => {
            if (result && result?.sttNumber) {
              stt.push(
                new DetailInstantBookingListData({
                  ibdShipmentId: shipment.shipmentAlgoId,
                  ibdShipmentPackageId: shipment.shipmentPacketId,
                  ibdSttId: result.sttId,
                  ibdSttNo: result.sttNumber
                })
              );
              createBookingRes.success += 1;
              return;
            }
            stt.push(
              new DetailInstantBookingListData({
                ibdShipmentId: shipment.shipmentAlgoId,
                ibdShipmentPackageId: shipment.shipmentPacketId,
                ibdErrorReason: result?.message?.id
              })
            );
            createBookingRes.failed += 1;
          });
        });
      }
    );

    await Promise.all(requestBookingShipment);
    await this.updateSession(instantBookingId, createBookingRes, stt);
  }
  async updateSession(
    instantBookingId: any,
    createBookingRes: { success: number; failed: number },
    stt: DetailInstantBookingListData[]
  ) {
    // update session
    const res = await InstantBookingController.updateSession({
      id: instantBookingId,
      stt: stt
    });
    if (!res) return;
    localStorage.removeItem("instant-booking-list");
    MainAppController.closeLoading();
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: createBookingRes.success
          ? "Pembuatan Booking Berhasil !"
          : "Pembuatan Booking Gagal !",
        message: this.payloadMessage(createBookingRes),
        textSuccess: "OK",
        onSubmit: this.onSuccessCreateBooking,
        customTotalSuccess: `${createBookingRes.success} Shipment ID Sukses`,
        customTotalFailed: `${createBookingRes.failed} Shipment ID Gagal`,
        totalSuccess: createBookingRes.success,
        totalFailed: createBookingRes.failed,
        image: this.payloadImage(createBookingRes),
        customWidth:
          createBookingRes.success && createBookingRes.failed
            ? "402px"
            : "380px",
        idButtonSubmit: "instant_booking_pop_up_button_success_booking"
      })
    );
  }

  payloadMessage(createBookingRes: any) {
    let message = "";
    if(createBookingRes.success && createBookingRes.failed) {
      message = "Beberapa Shipment ID berhasil terbooking. Namun terdapat kegagalan pada beberapa Shipment ID.";
    } else if(createBookingRes.success) {
      message = "Aktivitas Instant Booking Shipment yang Anda lakukan berhasil.";
    } else {
      message = "Aktivitas Instant Booking Shipment yang Anda lakukan gagal.";
    }

    return message;
  }

  payloadImage(createBookingRes: any) {
    let image = "";
    if(createBookingRes.success && createBookingRes.failed) {
      image = "image-modal-warning";
    } else if(createBookingRes.success) {
      image = "image-modal-success";
    } else {
      image = "image-modal-failed";
    }

    return image;
  }

  onSuccessCreateBooking() {
    InstantBookingController.getDetail();
    MainAppController.closeMessageModal();
  }

  showDeletePrefix = false;
  errorPrefixDelete = "";
  onShowDelete() {
    this.showDeletePrefix = true;
    this.errorPrefixDelete = "";
  }

  onCloseDelete() {
    this.showDeletePrefix = false;
    this.prefixListTrash = [];
    this.prefixToDelete = "";
    this.prefixSuccessDelete = "";
  }

  prefixToDelete = "";
  onValidateDeletePrefix(val: any) {
    this.prefixToDelete = val;
    this.ondeletePrefixNumber();
  }

  prefixListTrash: Array<string> = [];
  prefixSuccessDelete = "";
  ondeletePrefixNumber() {
    if (this.prefixToDelete) {
      this.errorPrefixDelete = "";
      this.prefixSuccessDelete = "";
      this.prefixToDelete = this.prefixToDelete.toUpperCase();

      // find index no. prefix
      const indexPrefix = this.instantBookingList.findIndex((data: any) => {
        return data.shipmentAlgoId === this.prefixToDelete;
      });

      // no. prefix not found
      if (indexPrefix < 0) {
        this.errorPrefixDelete =
          "No. Shipment ID tidak ditemukan/sudah terhapus";
      } else {
        this.instantBookingList.splice(indexPrefix, 1);
        InstantBookingController.renewPrefixList(this.instantBookingList);
        this.prefixListTrash.push(this.prefixToDelete);
        this.prefixSuccessDelete = this.prefixToDelete;
        this.prefixToDelete = "";
      }
    }
    const deletePrefix: any = this.$refs.deletePrefix;
    deletePrefix?.focus();
  }
}
</script>
