<template>
  <div id="create-booking-shipment" class="w-full h-full">
    <div class="w-full">
      <div
        class="px-6 w-full border-b border-t border-gray-lp-2100"
        style="margin-top: 6px;"
      >
        <div
          class="flex flex-row items-center font-semibold gap-4 text-xl"
          style="padding: 6px;"
        >
          <button @click="goBack">
            <img
              class="w-6 h-6"
              src="@/app/ui/assets/svg/arrow-left.svg"
              alt="back"
            />
          </button>
          Booking aplikasi & marketplace
        </div>
      </div>
    </div>
    <div id="tab-content" class="w-full h-full pb-10 bg-gray-lp-1000 p-3">
      <!-- Content Here -->
      <ScanBookingShipment
        v-model="shipmentId"
        :isLoading="isLoadingScan"
        @scanShipment="onScanShipment"
        @scanInstant="onScanInstant"
      />
      <div v-if="shipmentIdData.length" class="rounded-xl p-3 bg-white">
        <ShipmentStatusHeader
          ref="shipment-status-header"
          :data="shipmentIdData"
          v-model:isSuccessBooking="filter.isSuccessBooking"
          v-model:isNotBooked="filter.isNotBooked"
          v-model:isFailedBooking="filter.isFailedBooking"
          v-model:isAscendingSort="filter.isAscending"
          @printAll="onPrintAll"
        />
        <ShipmentTable
          :shipmentData="filteredShipmentIdData"
          @bookingShipment="onBookingShipment"
          @editShipment="onEditShipment"
          @deleteShipment="onDeleteShipment"
          @addAddress="onAddAddress"
          @print="onPrintSttShipment"
        />
      </div>
      <div v-else class="rounded-xl py-36 bg-white">
        <EmptyList customHeaderMessage="Belum ada data shipment/booking ID" customMessage="Tambahkan shipment/booking ID terlebih dahulu."/>
      </div>
    </div>

    <ModalSuccessBooking
      v-if="isShowModalSuccessBooking"
      :data="modalSuccessBookingData"
      @close="onCloseSuccessBooking"
      @print="printPDFOnSuccessBooking"
      :formType="hideTariffSuccessBooking ? 'client' : 'manual'"
    />

    <ModalFailedShipment
      v-model="isShowModalFailedBooking"
      v-bind="modalFailedBookingData"
      @close="onCloseFailedBooking"
      @reload="onReloadBooking()"
      @scrollToDestination="onCloseFailedBooking"
      @scrollToCod="onCloseFailedBooking"
      @scrollToCommodity="onCloseFailedBooking"
  />
    />
  </div>

  <ModalShipmentV3
    ref="modal-shipment"
    v-model="isBookingShipment"
    :data="shipmentList"
    v-model:selectedIndex="selectedIndex"
    :isAddAddress="isAddAddress"
    @bookingShipment="onBookingFromModal"
    :isShipment="true"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Vue, Options } from "vue-class-component";
import ShipmentTable, {
  ShipmentDataProps
} from "./components/shipment-table/index.vue";
import { FraudStatus, ShipmentIdTable, STT, SuccessBooking } from "@/domain/entities/CreateBookingV3";
import ScanBookingShipment from "./components/scan-booking-shipment/index.vue";
import { CreateBookingV3Controller } from "@/app/ui/controllers/CreateBookingV3Controller";
import ShipmentStatusHeader from "./components/filter-table-booking-shipment/index.vue";
import ModalShipmentV3 from "./components/modal-shipment-v3/index.vue";
import EmptyList from "@/app/ui/components/status-handler/index.vue";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { AddBookingCorporate, PrintDetailRequest } from "@/data/payload/api/BookingRequest";
import { PrintDataEntitas, ShipmentId, ShipmentIdList, ShipmentIdSTT } from "@/domain/entities/Booking";
import { AddShipmentBooking, AddShipmentBookingV2, ShipmentInstantBooking, ShipmentSttDetail } from "@/data/payload/api/ShipmentBookingRequest";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { DistrictClientRequest } from "@/data/payload/api/LocationRequest";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { playNotification } from "@/app/infrastructures/misc/UtilsAudio";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ErrorMessageEntities, ModalMessageEntities } from "@/domain/entities/MainApp";
import { FAILED_ERROR, SPECIAL_ERROR } from "@/app/infrastructures/misc/Constants";
import { FlagsFeatureShipmentC1 } from "@/feature-flags/flags-shipment-c1";
import { flags } from "@/feature-flags";
import { prefixDisableDimension } from "../booking-utils";
import ModalSuccessBooking from "./components/modal-booking/modal-success.vue";
import { ThermalReceiptData } from "@/domain/entities/Printer";
import { downloadFilePrn, payloadOfThermalData } from "@/app/infrastructures/misc/UtilsThermal";
import generateCommercialInvoiceV2 from "@/app/ui/modules/commercial-invoice-v2";
import { ResponsePayload } from "@/domain/entities/ResponsePayload";
import ModalFailedShipment from "./components/modal-booking/modal-failed.vue";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import JsBarcode from "jsbarcode";
import generatePDFV2 from "@/app/ui/modules/receipt-v2/document";
import generateThermalPDFV2 from "@/app/ui/modules/receipt-v2/thermal";
import { logoBlack } from "@/app/ui/modules/receipt-v2/constants/images";
import { flatten } from "lodash";
import generateThermalPDF from "../../bulk-print-resi/modules/bulk-label-resi-thermal";
import generatePDF from "../../bulk-print-resi/modules/bulk-label-resi-pdf";
import { isCustomerApps } from "../../../track-delivery/delivery-tab/modules";
/* eslint-disable @typescript-eslint/camelcase */

@Options({
  components: {
    ShipmentTable,
    ScanBookingShipment,
    ShipmentStatusHeader,
    ModalShipmentV3,
    EmptyList,
    ModalSuccessBooking,
    ModalFailedShipment
  }
})
export default class CreateBookingShipment extends Vue {
  shipmentId = "";
  shipmentIdData: ShipmentDataProps[] = [];
  lastNumber = 0;
  isLoadingScan = false;
  filter = {
    isSuccessBooking: false,
    isNotBooked: false,
    isFailedBooking: false,
    isAscending: false
  };
  listKGs: any = [
    {
      grossWeight: 1,
      dimension: {
        length: 10,
        width: 10,
        height: 10
      },
      volumeWeight: 0.16,
      convertVolumeWeight: "0,16"
    }
  ];
  isShowModalSuccessBooking = false;
  isShowModalFailedBooking = false;
  modalSuccessBookingData = new SuccessBooking();
  modalFailedBookingData = {
    error: "",
    balance: 0,
    price: 0
  } ;
  storageImages = new Array(this.maxPhoto).fill("");
  isAddAddress = false;
  onReloadBooking: any = null;

  goBack() {
    this.$router.push("/booking-v2");
  }

  get maxPhoto() {
    return flags.flag_max_photo_for_weight_adjustment.getValue();
  }

  get filteredShipmentIdData() {
    return this.shipmentIdData
      .sort(this.sortShipmentList)
      .map(this.filterShipmentList)
      .filter((shipment) => !!shipment.data.length);
  }

  async onScanShipment(shipmentId = "", callBack: (error: any) => void) {
    await this.scanShipment(shipmentId, callBack, false);
  }

  async onScanInstant(shipmentId = "", callBack: (error: any) => void) {
    await this.scanShipment(shipmentId, callBack, true);
  }

  async scanShipment(shipmentId = "", callBack: (error: any) => void, fromInstant: boolean) {
    if (!this.shipmentId) return;
    if (this.shipmentIdData.find((e: ShipmentDataProps) => e.shipmentId === shipmentId || e.data.find(data => data.shipmentAlgoId === shipmentId))) {
      playNotification("error");
      return;
    }
    this.isLoadingScan = true;
    MainAppController.showLoading();
    if (shipmentId.startsWith("TKP")) {
      await this.onScanPrefixTKP(shipmentId, fromInstant);
    } else {
      await this.onScanPrefixNonTKP(shipmentId, fromInstant);
    }
  }

  get clientIdForCourierRecommendation() {
    return FlagsMedusa.client_id_courrier_recommendation_config.getValue();
  }

  async onScanPrefixTKP(shipmentId: string, fromInstant: boolean) {
    try {
      const shipment = await CreateBookingV3Controller.getShipmentDetailFromMiddleware({ ticketCode: shipmentId })
      this.onValidationPrefixTKP(shipmentId, shipment, fromInstant);
    } catch(err) {
      playNotification("error");
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Penambahan Shipment ID Gagal !")
      );
    } finally {
      MainAppController.closeLoading();
      this.shipmentId = "";
      this.isLoadingScan = false;
    }
  }

  async onScanPrefixNonTKP(shipmentId: string, fromInstant: boolean) {
    try {
      const resp = await CreateBookingV3Controller.getShipmentIdList({
        id: shipmentId,
        limit: 100,
        page: 1
      });
      this.onValidationPrefix(shipmentId, resp, fromInstant);
    }  catch(err) {
      playNotification("error");
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Penambahan Shipment ID Gagal !")
      );
    } finally {
      MainAppController.closeLoading();
      this.shipmentId = "";
      this.isLoadingScan = false;
    }
  }

  addShipentIdData(shipmentId: string, shipmentData: ShipmentId[]) {
    if (shipmentId.startsWith("G")){
      const algoIdsToRemove = new Set(shipmentData.map(item => item.shipmentAlgoId));
      this.shipmentIdData = this.shipmentIdData.filter(
        (data: ShipmentDataProps) => !algoIdsToRemove.has(data.shipmentId)
      );
    }
    this.shipmentIdData.unshift({
      shipmentId: shipmentId,
      data: shipmentData.map((d, i) => {
        this.lastNumber = this.lastNumber + 1;
        return new ShipmentIdTable({
          ...d,
          id: new Date().getTime() + i,
          no: this.lastNumber,
          isLoading: false,
          isDeleted: false,
          isInstant: d.isInstantBooking,
          error: null
        });
      })
    });
  }

  onBookingShipment(shipmentId = "", id = 0) {
    const shipmentTable = this.shipmentIdData.flatMap(group => group.data).find(shipmentId => shipmentId.id === id)
    if (!shipmentTable) return
    if (shipmentId.startsWith("TKP")) {
      if (this.checkBookingData(shipmentTable, true) || this.checkCommodity(shipmentTable)) {
        this.onEditShipment(shipmentId, id)
        return
      }
      this.addBookingCorporate(shipmentTable, this.mapPayloadBookingCorporate(shipmentTable));
    } else {
      if (this.checkBookingData(shipmentTable, false) || this.checkCommodity(shipmentTable)) {
        this.onEditShipment(shipmentId, id)
        return
      }
      this.addShipmentBooking(shipmentTable, this.mappingPayloadBookingShipment(shipmentTable));
    }
  }

  async onBookingFromModal(payload: AddShipmentBookingV2, shipmentTable: ShipmentIdTable, type = "", isAddAddress: boolean) {
    switch (type) {
      case "book-print-later":
        await this.onCreateBookingFromModal(payload, shipmentTable, isAddAddress);
        break;
      case "book-print-thermal":
        await this.bookPrintThermal(payload, shipmentTable, isAddAddress);
        break;
      case "book-print-thermal-pdf":
        await this.bookPrintDoc(0, true, payload, shipmentTable, isAddAddress);
        break;
      case "book-print-pdf":
        await this.bookPrintDoc(1, false, payload, shipmentTable, isAddAddress);
        break;
      default:
        await this.onCreateBookingFromModal(payload, shipmentTable, isAddAddress);
        break;
    }
  }

  onCreateBookingFromModal(payload: AddShipmentBookingV2, shipmentTable: ShipmentIdTable, isAddAddress: boolean) {
    if (shipmentTable.shipmentAlgoId.startsWith("TKP")) {
      return this.addBookingCorporate(shipmentTable, payload, true);
    } else {
      return this.addShipmentBooking(shipmentTable, payload, true, isAddAddress);
    }
  }


  async bookPrintThermal(payload: AddShipmentBookingV2, shipmentTable: ShipmentIdTable, isAddAddress: boolean) {
    const book = await this.onCreateBookingFromModal(payload, shipmentTable, isAddAddress);
    if (!book) {
      return;
    }
    this.printThermal(book.data.stt[0].stt_id, book.data.stt[0].stt_no);
  }

  async bookPrintDoc(type: number, autoPrint = false, payload: AddShipmentBookingV2, shipmentTable: ShipmentIdTable, isAddAddress: boolean) {
    const book = await this.onCreateBookingFromModal(payload, shipmentTable, isAddAddress);
    if (!book) {
      return;
    }
    await this.printDoc(book.data.stt[0].stt_id, book.data.stt[0].stt_no, type, autoPrint);
  }

  async printDoc(sttId: any, sttNo: any, type: number, autoPrint: boolean) {
    const print = await this.generatePrintData(sttId, sttNo);
    if (print) {
      await this.loadToPdf(
        type,
        false,
        autoPrint
      );
    }
  }

  onEditShipment(shipmentId = "", id = 0) {
    const shipmentTable = this.shipmentIdData.flatMap(group => group.data).filter(item => !item.STT?.sttNo)
    const index = shipmentTable.findIndex(item => item.id === id)
    if (index > 0 && index !== -1) {
      const selectedItem = shipmentTable.splice(index, 1)
      shipmentTable.unshift(selectedItem[0])
    }
    this.shipmentList = shipmentTable;
    this.selectedIndex = 0;
    this.isAddAddress = false;
    this.isBookingShipment = true;
  }

  onDeleteShipment(shipmentId = "", id = 0) {
    this.shipmentIdData = this.shipmentIdData.map(group => ({
      ...group,
      data: group.data.filter(item => item.id !== id)
    }))
    .filter(group => group.data.length > 0)
  }

  onAddAddress(shipmentId = "") {
    const shipmentToAdd = this.shipmentIdData.find(item => item.shipmentId === shipmentId)
    if (shipmentToAdd) {
      shipmentToAdd.data.unshift(
        new ShipmentIdTable({
          id: new Date().getTime() + shipmentToAdd.data.length,
          uniqueId: new Date().getTime() + Math.random(),
          shipmentId: shipmentId,
          shipmentAlgoId: shipmentId 
        })
      )
    }
  }

  async onPrintSttShipment(sttId = 0, sttNo = "", type: "thermal-resi" | "thermal-pdf" | "print-basic") {
    if (!sttId) return
    switch (type) {
      case "thermal-resi":
        this.printThermal(sttId, sttNo);
        break;
      case "thermal-pdf":
        await this.printDoc(sttId, sttNo, 0, true);
        break;
      case "print-basic":
        await this.printDoc(sttId, sttNo, 1, false);
        break;
    }
  }

  async onPrintAll(type: "thermal-resi" | "thermal-pdf" | "print-basic") {
    const refs: any = this.$refs;
    const listSttId = this.shipmentIdData
      .flatMap(group => group.data.map(item => String(item.STT?.sttNo)))
      .filter(sttNo => sttNo !== undefined && sttNo !== "");
    refs['shipment-status-header']?.togglePanel(null);
    if (!listSttId.length) return;
    this.resetResiListData();
    await this.getListSttTable(listSttId.toString())
    switch (type) {
      case "thermal-resi":
        this.printThermalListStt();
        break;
      default:
        await this.printDocListStt(type);
        break;
    }
  }

  // utils
  sortShipmentList(a: ShipmentDataProps, b: ShipmentDataProps) {
    if (this.filter.isAscending) return a.data[0].id - b.data[0].id;
    return b.data[0].id - a.data[0].id;
  }

  filterShipmentList(shipment: ShipmentDataProps, _index = 0) {
    if (this.filter.isFailedBooking) {
      return {
        ...shipment,
        data: shipment.data.filter((data) => !!data.error)
      };
    }

    if (this.filter.isNotBooked) {
      return {
        ...shipment,
        data: shipment.data.filter((data) => !data.STT?.sttNo && !data.error)
      };
    }

    if (this.filter.isSuccessBooking) {
      return {
        ...shipment,
        data: shipment.data.filter((data) => !!data.STT?.sttNo)
      };
    }

    return shipment;
  }

  isBookingShipment = false;
  selectedIndex = 0;
  shipmentList: ShipmentIdTable[] = []
  get dataProfile() {
    return AccountController.accountData;
  }
  
  get originDistrict() {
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

  mapPayloadBookingCorporate(shipment: ShipmentId | ShipmentIdTable) {
    return new AddShipmentBookingV2({
        sttClient: Number(shipment.shipmentSttClientId),
        stt: new ShipmentSttDetail({
          sttNo: "",
          sttShipmentId: shipment.shipmentAlgoId,
          sttNoRefExternal: this.mapShipmentNoRefExt(shipment),
          sttTaxNumber: "",
          sttGoodsEstimatePrice: shipment.shipmentGoodsPriceEstimation,
          sttGoodsStatus: shipment.shipmentGoodsStatus,
          sttOriginCityId: this.originDistrict.cityCode,
          sttOriginDistrictId: this.originDistrict.code,
          sttDestinationCityId: shipment.shipmentDestinationCity?.code,
          sttDestinationDistrictId: shipment.shipmentDestinationDistrict?.code,
          sttSenderName: shipment.shipmentSenderName,
        sttSenderPhone: shipment.senderPhoneInstantBooking,
          sttSenderAddress: shipment.shipmentSenderAddress,
          sttRecipientName: shipment.shipmentRecipientName,
          sttRecipientAddress: shipment.shipmentRecipientAddress,
          sttRecipientAddressType: "home",
          sttRecipientPhone: shipment.recipientPhoneInstantBooking,
          sttInsuranceType: shipment.shipmentInsurance,
          sttProductType: shipment.shipmentProduct,
          sttCommodityCode: "GEN",
          sttClientSttId: Number(shipment.shipmentSttClientId),
          sttVendorSttId: 0,
          sttIsCod: shipment.shipmentIsCod,
          sttIsWoodpacking: shipment.shipmentIsWoodpacking,
          sttPieces: this.mappingSttPieces(shipment),
          sttPiecePerPack: 0,
          sttNextCommodity: "",
          sttCodAmount: shipment.codAmount,
          postalCodeDestination: shipment.postalCodeDestination
        }),
        otherShipperTicketCode: shipment.dataRaw?.other_shipper_ticket_code
      }
    )
  }

  async bookingShipmentCorporate(payload: AddShipmentBookingV2) {
    try {
      const res = await BookingController.addBookingCorporateV2(payload)
      return res;
    } catch (err) {
      const shipmentTable = this.shipmentIdData
        .flatMap((group) => group.data)
        .find(
          (shipmentId) => shipmentId.shipmentAlgoId === payload.stt.sttShipmentId
        ) as ShipmentIdTable;
      this.updateShipmentTableErrorData(err, shipmentTable);
      throw err
    }
  }

  async addInstantBooking(id: string, shipment: ShipmentId) {
    try {
      const res = await ShipmentBookingController.addInstantBooking(
        new ShipmentInstantBooking({
          shipmentPackageId: shipment.shipmentPacketId,
          stt: {
            sttNo: "",
            sttShipmentId: shipment.shipmentAlgoId,
            sttTaxNumber: "",
            sttGoodsEstimatePrice: shipment.shipmentGoodsPriceEstimation,
            sttGoodsStatus: shipment.shipmentGoodsStatus,
            sttNoRefExternal: shipment.shipmentBookingId.startsWith("TSLP") ? shipment.shipmentBookingId : "",
            sttOriginCityId: this.originDistrict.cityCode,
            sttDestinationCityId: shipment.shipmentDestinationCity?.code,
            sttOriginDistrictId: this.originDistrict.code,
            sttDestinationDistrictId: shipment.shipmentDestinationDistrict?.code,
            sttSenderName: shipment.shipmentSenderName,
            sttSenderPhone: shipment.senderPhoneInstantBooking,
            sttSenderAddress: shipment.shipmentSenderAddress,
            sttRecipientName: shipment.shipmentRecipientName,
            sttRecipientPhone: shipment.recipientPhoneInstantBooking,
            sttRecipientAddress: shipment.shipmentRecipientAddress,
            sttProductType: shipment.shipmentProduct,
            sttCommodityCode: shipment.shipmentCommodityCode || "GEN",
            sttInsuranceType: shipment.shipmentInsurance,
            sttIsDo: shipment.isDO,
            sttIsCod: shipment.shipmentIsCod,
            sttIsDfod: shipment.shipmentIsDfod,
            sttCodFee: shipment.codFee,
            sttCodAmount: shipment.codAmount,
            sttPieces: this.mappingSttPieces(shipment),
            postalCodeDestination: shipment.postalCodeDestination,
            addressReceiverType: "home",
            sttWoodpacking: shipment.shipmentIsWoodpacking
          },
          districtOrigin: {
            id: this.originDistrict.id,
            code: this.originDistrict.code,
            name: this.originDistrict.name,
            ursaCode: this.originDistrict.ursaCode,
            city: {
              id: this.originDistrict.cityId,
              code: this.originDistrict.cityCode,
              name: this.originDistrict.cityName
            }
          },
          districtDestination: {
            id: shipment.shipmentDestinationDistrict.id,
            code: shipment.shipmentDestinationDistrict.code,
            name: shipment.shipmentDestinationDistrict.name,
            ursaCode: shipment.shipmentDestinationDistrict.ursa_code,
            isCod: shipment.shipmentDestinationDistrict.is_cod,
            status: shipment.shipmentDestinationDistrict.status,
            type: shipment.shipmentDestinationDistrict.type,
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
              districtCode: this.dataProfile.account_type_detail?.partnerLocation
                ?.district_code
            },
            partnerLocationList: []
          },
          isNewForm: true
        })
      )
      return new ShipmentIdSTT({
        shipmentAlgoId: id,
        sttId: res.sttId,
        sttNo: res.sttNumber,
        sttProductType: shipment.shipmentProduct,
        sttTotalAmount: res.totalAfterDiscount,
        sttPieces: this.mappingSttPieces(shipment),
        sttChargeableWeight: res.chargeableWeight
      })
    } catch (err) {
      const shipmentTable = this.shipmentIdData
        .flatMap((group) => group.data)
        .find(
          (shipmentId) => shipmentId.shipmentAlgoId === shipment.shipmentAlgoId
        ) as ShipmentIdTable;
      this.updateShipmentTableErrorData(err, shipmentTable);
      return null
    }
  }

  mappingSttPieces(shipment: any) {
    return shipment.shipmentGoodDetail.length
      ? shipment.shipmentGoodDetail.map((pieces: any) => ({
          stt_piece_length: pieces.shipment_goods_length,
          stt_piece_width: pieces.shipment_goods_width,
          stt_piece_height: pieces.shipment_goods_height,
          stt_piece_gross_weight: pieces.shipment_goods_weight
        }))
      : [];
  }

  isIncludesJumbopack(res: ShipmentId[]) {
    return res.filter(
      (key: any) =>
        key.shipmentProduct.toLowerCase() === "jumbopack" ||
        key.shipmentProduct.toLowerCase() === "jumbopackh2h"
    );
  }

  get isPartnerPcu() {
    return this.dataProfile.isPartnerPcu
  }

  showValidationJumbopack(res: any) {
    playNotification("error");
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Penambahan Shipment ID Gagal !",
        message: `Shipment ID <strong>“${res[0].shipmentId || res[0].shipmentAlgoId || res[0].shipmentPacketId}”</strong> hanya bisa diproses oleh POS PCU karena pengiriman menggunakan product Jumbopack. Silahkan hubungi pengirim ${res[0].shipmentSenderName}, ${res[0].shipmentSenderPhoneOriginal} untuk melakukan pengembalian.`,
        textSuccess: "OK",
        onSubmit: () => MainAppController.closeMessageModal(),
        image: "circle-error",
        idButtonSubmit: "add_shipment_pop_up_button_error_partner_not_pcu"
      })
    );
  }

  showErrorCODREJ() {
    playNotification("error");
    MainAppController.showErrorMessage(
      new ErrorMessageEntities({
        title: "Shipment ID CODREJ",
        message: `Silahkan update STT pengiriman ke <strong>Custom Status</strong>
        <strong>RTS/RTSHQ</strong> melalui akun <strong>konsolidator/sub 
        konsolidator</strong> untuk generate STT pengembalian`,
        type: SPECIAL_ERROR
      })
    );
  }

  showErrorDestinationPos() {
    playNotification("error");
    MainAppController.showErrorMessage(
      new ErrorMessageEntities({
        title: "Booking Gagal",
        message: `Kota asal shipment id harus sesuai dengan 
        wilayah kota POS Anda.`,
        type: FAILED_ERROR
      })
    );
  }

  mapSuccessScan(item: ShipmentId) {
    return {
      ...item,
      shipmentSenderPhone: item.shipmentSenderPhone.replace(/\+/g, ""),
      shipmentRecipientPhone: item.shipmentRecipientPhone.replace(
        /\+/g,
        ""
      ),
      shipmentProductTemp: item.shipmentProduct,
      shipmentGoodDetail: item.shipmentGoodDetail.map((pieces: any) => ({
          ...pieces,
          shipment_goods_length: pieces.shipment_goods_length || 10,
          shipment_goods_width: pieces.shipment_goods_width || 10,
          shipment_goods_height: pieces.shipment_goods_height || 10
        }))
    }
  }

  async onValidationPrefixTKP(id: string, shipmentIdList: ShipmentIdList, fromInstant: boolean) {
    if (fromInstant) {
      playNotification("success");
      this.onInstantBookingTKP(id, shipmentIdList);
    } else {
      if (this.isIncludesJumbopack(shipmentIdList.data).length && !this.isPartnerPcu) {
        this.showValidationJumbopack(shipmentIdList.data);
        return
      }
      playNotification("success");
      const newShipmentData = await this.mapShipmentDataTKP(shipmentIdList);
      this.addShipentIdData(id, newShipmentData);
    }
  }

  async onInstantBookingTKP(id: string, shipmentIdList: ShipmentIdList) {
    const newShipmentData = await this.mapShipmentDataTKP(shipmentIdList);
    this.addShipentIdData(id, newShipmentData);

    for (const shipment of newShipmentData) { 
      if (this.checkBookingData(shipment, true)) continue;
      if (this.isIncludesJumbopack(shipmentIdList.data).length && !this.isPartnerPcu) continue;
      const res = await this.bookingShipmentCorporate(this.mapPayloadBookingCorporate(shipment));
      if (!res) continue;
      const stt = new ShipmentIdSTT({
        shipmentAlgoId: id,
        sttId: res.sttId,
        sttNo: res.sttNumber,
        sttProductType: shipment.shipmentProduct,
        sttTotalAmount: res.totalAfterDiscount,
        sttPieces: this.mappingSttPieces(shipment),
        sttChargeableWeight: res.chargeableWeight
      });
      this.shipmentIdData = this.shipmentIdData.map((item: ShipmentDataProps) => {
        const updatedData = item.data.map((dataItem) => {
          if (dataItem.uniqueId === shipment.uniqueId) {
            return {
              ...dataItem,
              STT: stt,
              isInstantBooking: !!stt
            };
          }
          return dataItem;
        })
        return {
          ...item,
          data: updatedData 
        };
      })
    }
  }

  async mapShipmentDataTKP(shipmentIdList: ShipmentIdList) {
    const newShipmentData = [];
    for (const el of shipmentIdList.data) {
      try {
        MainAppController.showLoading();
        const district = await LocationController.getDistrictClient({
          id: el.shipmentDestinationCityKR,
          args: new DistrictClientRequest({
            clientId: this.clientIdForCourierRecommendation
          })
        });
        newShipmentData.push(
          new ShipmentId({
            ...el,
            shipmentDestinationCity: {
              code: district.cityCode,
            },
            shipmentDestinationDistrict: {
              code: district.code
            },
            shipmentSttClientId: this.clientIdForCourierRecommendation,
            shipmentSenderPhone: el.shipmentSenderPhone.replace(/\+/g, ""),
            shipmentRecipientPhone: el.shipmentRecipientPhone.replace(/\+/g, "")
          })
        );
      } catch (error) {
        newShipmentData.push(
          new ShipmentId({
            ...el,
            shipmentSttClientId: this.clientIdForCourierRecommendation
          })
        );
      } finally {
        MainAppController.closeLoading();
      }
    }
    return newShipmentData
  }

  async onValidationPrefix(id: string, shipmentIdList: ShipmentIdList, fromInstant: boolean) {
    if (fromInstant && !this.isShipmentAPAS(id)) {
      playNotification("success");
      this.onInstantBookingNonTKP(id, shipmentIdList)
    } else {
      const posCity = AccountController.accountData.account_type_detail.cityCode
      const validationOriginDistrict = shipmentIdList.data[0].shipmentOriginCity !== posCity || !shipmentIdList.data[0].shipmentOriginCity
      const validationBukaSend = id.startsWith("B1") || id.startsWith("B2")
      if (id.startsWith("ACR") || id.startsWith("CCR")) {
        this.showErrorCODREJ();
      } else if (validationBukaSend && validationOriginDistrict) {
        this.showErrorDestinationPos();
      } else if (this.isIncludesJumbopack(shipmentIdList.data).length && !this.isPartnerPcu) {
        this.showValidationJumbopack(shipmentIdList.data);
      } else {
        playNotification("success");
        const newData = shipmentIdList.data.map(item => ({...this.mapSuccessScan(item)}));
        this.addShipentIdData(id, newData)
      }
    }
  }

  async onInstantBookingNonTKP(id: string, shipmentIdList: ShipmentIdList) {
    const newData = shipmentIdList.data.map(item => ({...this.mapSuccessScan(item)}));
    this.addShipentIdData(id, newData);

    for (const shipment of shipmentIdList.data) { 
      if (this.checkBookingData(shipment, false)) continue;
      if (this.isIncludesJumbopack(shipmentIdList.data).length && !this.isPartnerPcu) continue;
      const stt = await this.addInstantBooking(id, shipment);
      if (!stt) continue;
      this.shipmentIdData = this.shipmentIdData.map((item: ShipmentDataProps) => {
        const updatedData = item.data.map((dataItem) => {
          if (dataItem.uniqueId === shipment.uniqueId) {
            return {
              ...dataItem,
              STT: stt,
              isInstantBooking: !!stt
            };
          }
          return dataItem;
        })
        return {
          ...item,
          data: updatedData 
        };
      })
    }
  }

  checkEligible(shipment: ShipmentId) {
    const sender = 
      !shipment.shipmentSenderName ||
      !shipment.shipmentSenderAddress ||
      !shipment.shipmentSenderPhone
    const receiverData =
      !shipment.shipmentRecipientName ||
      !shipment.shipmentRecipientAddress ||
      !shipment.shipmentRecipientPhone;
    const destinationDistrictData =
      shipment.shipmentDestinationDistrict &&
      shipment.shipmentDestinationDistrict.id !== 0;
    const detailProduct = !shipment.shipmentProduct;
    return sender || receiverData || !destinationDistrictData || detailProduct
  }

  checkShipmentGoodDetail(shipment: ShipmentId, isTKP: boolean) {
    const shipmentGoodDetail =
      shipment.shipmentGoodDetail.length > 0 && isTKP ? this.checkPieceDataKr(shipment.shipmentGoodDetail) : this.checkPieceData(shipment.shipmentGoodDetail);
    return !shipmentGoodDetail
  }

  checkPieceData(data: any) {
    const errorPieces: Array<any> = [];
    for (const el of data) {
      if (
        el.shipment_goods_weight !== 0 &&
        el.shipment_goods_length !== 0 &&
        el.shipment_goods_width !== 0 &&
        el.shipment_goods_height !== 0
      ) {
        errorPieces.push(true);
      } else {
        errorPieces.push(false);
      }
    }
    const checkPieces = errorPieces.every((item: any) => item);
    return !!checkPieces;
  }

  checkPieceDataKr(data: any) {
    const errorPieces: Array<any> = [];
    for (const el of data) {
      if (el.shipment_goods_weight !== 0) {
        errorPieces.push(true);
      } else {
        errorPieces.push(false);
      }
    }
    const checkPieces = errorPieces.every((item: any) => item);
    return !!checkPieces;
  }

  isShipmentAPAS(shipmentId: string) {
    return (
      shipmentId.slice(0, 2) === "AP" || shipmentId.slice(0, 2) === "AS"
    );
  }

  enabledCommodityT1B1B2(shipmentIdTable: ShipmentIdTable | ShipmentId) {
    const prefix = shipmentIdTable.shipmentAlgoId;
    return (
      prefix.startsWith("T1") ||
      prefix.startsWith("B1") ||
      prefix.startsWith("B2")
    );
  }

  shipmentC1Cod(shipmentIdTable: ShipmentIdTable | ShipmentId) {
    return (
      shipmentIdTable.shipmentAlgoId.startsWith(
        FlagsFeatureShipmentC1.feature_shipment_c1.getValue()
      ) && shipmentIdTable.shipmentIsCod
    );
  }

  get convertedArr() {
    return this.listKGs.map((key: any) => ({
      stt_piece_length: key.dimension.length,
      stt_piece_width: key.dimension.width,
      stt_piece_height: key.dimension.height,
      stt_piece_gross_weight: Number(
        key.grossWeight.toString().replace(",", ".")
      ),
      stt_piece_volume_weight: key.volumeWeight
    }));
  }

  get manualBooking(): any {
    return BookingController.manualBooking;
  }

  isCourierRecommendation(shipment: ShipmentIdTable | ShipmentId) {
    return !!shipment.dataRaw?.ticket_code;
  }

  mapShipmentNoRefExt(shipment: ShipmentIdTable | ShipmentId) {
    return this.isCourierRecommendation(shipment)
      ? shipment.dataRaw?.ticket_code
      : shipment.shipmentBookingId.startsWith(
          "TSLP"
        )
      ? shipment.shipmentBookingId
      : shipment.STT?.sttNoRefExternal || "";
  }

  payloadCommodityCode(shipmentIdTable: ShipmentIdTable | ShipmentId) {
    const commodityCode: any = shipmentIdTable.shipmentCommodityName;
    let payload;
    if (typeof commodityCode === "object") {
      payload = commodityCode.code;
    } else {
      payload = shipmentIdTable.shipmentCommodityCode;
    }
    return payload;
  }

  mappingPayloadBookingShipment(shipmentTable: ShipmentIdTable | ShipmentId) {
    return new AddShipmentBookingV2({
        sttClient: Number(shipmentTable.shipmentSttClientId),
        stt: new ShipmentSttDetail({
          sttNo: !this.manualBooking.sttManual.id
            ? ""
            : this.manualBooking.sttManual.id,
          sttShipmentId: shipmentTable.shipmentAlgoId,
          sttNoRefExternal: this.mapShipmentNoRefExt(shipmentTable),
          sttTaxNumber: shipmentTable.shipmentNpwpNumber,
          sttGoodsEstimatePrice: Number(shipmentTable.shipmentGoodsPriceEstimation
            .toString()
            .replace(/[.]/g, "")),
          sttGoodsStatus: shipmentTable.shipmentGoodsStatus,
          sttOriginCityId: this.originDistrict.cityCode,
          sttOriginDistrictId: this.originDistrict.code,
          sttDestinationCityId: shipmentTable.shipmentDestinationCity?.code,
          sttDestinationDistrictId: shipmentTable.shipmentDestinationDistrict?.code,
          sttSenderName: shipmentTable.shipmentSenderName,
          sttSenderPhone: `${shipmentTable.shipmentSenderPhoneCode.substring(1)}${
            shipmentTable.shipmentSenderPhone
          }`,
          sttSenderAddress: shipmentTable.shipmentSenderAddress,
          sttRecipientName: shipmentTable.shipmentRecipientName,
          sttRecipientAddress: shipmentTable.shipmentRecipientAddress,
          sttRecipientAddressType: shipmentTable.sttRecipientAddressType,
          sttRecipientPhone:  `${shipmentTable.shipmentRecipientPhoneCode.substring(1)}${
            shipmentTable.shipmentRecipientPhone
          }`,
          sttInsuranceType: shipmentTable.shipmentInsurance,
          sttProductType: shipmentTable.shipmentProduct,
          sttCommodityCode: this.payloadCommodityCode(shipmentTable),
          sttClientSttId: Number(shipmentTable.shipmentSttClientId),
          sttVendorSttId: 0,
          sttIsCod: shipmentTable.shipmentIsDfod
            ? true
            : shipmentTable.shipmentIsCod,
          sttIsWoodpacking: shipmentTable.shipmentIsWoodpacking,
          sttPieces: this.mappingSttPieces(shipmentTable),
          sttPiecePerPack: Number(shipmentTable.piecePerPack || 0),
          sttNextCommodity: shipmentTable.nextCommodity || "",
          sttCodAmount: shipmentTable.shipmentIsDfod ||
            shipmentTable.codDfodValue === "non-cod"
              ? 0
              : Number(
                  shipmentTable.codAmount
                    .toString()
                    .replace(/[.]/g, "")
                ),
          postalCodeDestination: shipmentTable.postalCodeDestination,
          sttIsDfod: shipmentTable.shipmentIsDfod,
          codHandling: this.shipmentC1Cod(shipmentTable)
            ? shipmentTable.shipmentCodHandling
            : "",
          sttIsSaveSender: false,
          sttIsSaveReceiver: false,
          sttIsDo: shipmentTable.isDO,
          isMixpack: false,
          sttCodFee: Number(
            shipmentTable.codFee
              .toString()
              .replace(/[.]/g, "")
          ),
          discountFavoritePercentage: this.isShipmentAPAS(shipmentTable.shipmentAlgoId)
            ? shipmentTable.discountFavoritePercentage
            : 0,
        }),
        shipmentPackageId: shipmentTable.shipmentPacketId,
        otherShipperTicketCode: shipmentTable.dataRaw?.other_shipper_ticket_code,
        sttWeightAttachFiles: this.storageImages.filter(key => key !== "")
      }
    )
  }

  async addShipmentBooking(shipmentTable: ShipmentIdTable | ShipmentId, payload: AddShipmentBookingV2, fromModal = false, isAddAddress = false) {
    if (MainAppController.loadingModal) return;
    MainAppController.showLoading();
    try {
      const resp = await ShipmentBookingController.addShipmentBookingV2(payload);
      if (fromModal) {
        this.isBookingShipment = this.shipmentList.length > 1 ? true : false;
        if (this.shipmentList.length > 1) {
          this.shipmentList.splice(this.selectedIndex, 1)
        } else {
          this.shipmentList = [];
        }
      }
      this.updateShipmentTableData(resp, shipmentTable, isAddAddress);
      // for validation show/hide amount on success modal
      this.successShipmentId = shipmentTable.shipmentId || shipmentTable.shipmentAlgoId;
      this.handleModalSuccess(resp, shipmentTable.shipmentAlgoId);
      return resp
    } catch(err) {
      const errorType = err.response ? err.response.data.message.error_type || err.response.data.message.id : ""
      this.modalFailedBookingData = {
        error: !err.response
          ? ""
          : err.response.status > 500
          ? "SYSTEM"
          : errorType,
        balance: err.response?.data?.message.balance || 0,
        price: err.response?.data?.message.price || 0
      }
      this.onReloadBooking = () => {
        this.addShipmentBooking(shipmentTable, payload, fromModal, isAddAddress)
        this.onCloseFailedBooking()
      };
      this.isShowModalFailedBooking = true;
      if (err.response?.status < 500 ) this.updateShipmentTableErrorData(err, shipmentTable);
    } finally {
      MainAppController.closeLoading();
    }
  }

  async addBookingCorporate(shipmentTable: ShipmentIdTable | ShipmentId, payload: AddShipmentBookingV2, fromModal = false) {
    if (MainAppController.loadingModal) return;
    MainAppController.showLoading();
    try {
      const resp = await this.bookingShipmentCorporate(payload);
      if (!resp) return
      if (fromModal) {
        this.isBookingShipment = this.shipmentList.length > 1 ? true : false;
        if (this.shipmentList.length > 1) {
          this.shipmentList.splice(this.selectedIndex, 1)
        } else {
          this.shipmentList = [];
        }
        this.selectedIndex =  0;
      }
      this.updateShipmentTableData(resp, shipmentTable, false)
      this.handleModalSuccess(resp, shipmentTable.shipmentAlgoId);
      return resp
    } catch(err) {
      const errorType = err.response ? err.response.data.message.error_type || err.response.data.message.id : ""
      this.modalFailedBookingData = {
        error: !err.response
          ? ""
          : err.response.status > 500
          ? "SYSTEM"
          : errorType,
        balance: err.response?.data?.message.balance || 0,
        price: err.response?.data?.message.price || 0
      }
      this.onReloadBooking = () => {
        this.addBookingCorporate(shipmentTable, payload, fromModal)
        this.onCloseFailedBooking()
      };
      this.isShowModalFailedBooking = true;
      if (err.response?.status < 500) this.updateShipmentTableErrorData(err, shipmentTable);
    } finally {
      MainAppController.closeLoading();
    }
  }

  successShipmentId = ""

  get hideTariffSuccessBooking() {
    return !isCustomerApps(this.modalSuccessBookingData.shipmentId);
  }

  handleModalSuccess(resp: ResponsePayload, shipmentId = "") {
    this.isShowModalSuccessBooking = true;
    this.modalSuccessBookingData = new SuccessBooking({
      codAmount: resp.data.cod_amount,
      codFee: resp.data.cod_fee,
      destinationCityName: resp.data.destination_city_name,
      destinationDistrictName: resp.data.destination_district_name,
      estimateSla: resp.data.estimate_sla,
      estimationDate: resp.data.estimation_date,
      isCod: resp.data.is_cod,
      isDfod: resp.data.is_dfod,
      listDiscount: resp.data.list_discount,
      recipientName: resp.data.recipient_name,
      stt: resp.data.stt.map((stt: any) => new STT({
        sttRecipientName: stt.stt_recipient_name,
        sttNo: stt.stt_no,
        sttId: stt.stt_id,
        chargeableWeight: stt.chargeable_weight,
        sttDestinationDistrictName: resp.data.destination_district_name,
        productType: stt.product_type,
        totalAfterDiscount: stt.total_after_discount,
        totalBeforeDiscount: stt.total_before_discount
      })),
      shipmentId
    })
  }

  updateShipmentTableData(resp: ResponsePayload, shipmentIdTable: ShipmentIdTable | ShipmentId, isAddAddress: boolean) {
    const stt = new ShipmentIdSTT({
      shipmentAlgoId: shipmentIdTable.shipmentAlgoId,
      sttId: resp.sttId,
      sttNo: resp.sttNumber,
      sttProductType: shipmentIdTable.shipmentProduct,
      sttTotalAmount: resp.totalAfterDiscount,
      sttPieces: this.mappingSttPieces(shipmentIdTable),
      sttChargeableWeight: resp.chargeableWeight,
      sttIsCod: resp.data.is_cod,
      sttIsDfod: resp.data.is_dfod
    })
    if (isAddAddress) {
      const targetGroup = this.shipmentIdData.find(item => item.shipmentId === shipmentIdTable.shipmentAlgoId);
      if (!targetGroup) return
      targetGroup.data.push(
        new ShipmentIdTable({
          ...shipmentIdTable,
          id: new Date().getTime(),
          STT: stt,
          isInstantBooking: !!stt,
          error: null
        })
      )
    } else {
      this.shipmentIdData = this.shipmentIdData.map((item: ShipmentDataProps) => {
        const updatedData = item.data.map((dataItem) => {
          if (dataItem.uniqueId === shipmentIdTable.uniqueId) {
            return {
              ...dataItem,
              STT: stt,
              isInstantBooking: !!stt,
              error: null
            };
          }
          return dataItem;
        })
        return {
          ...item,
          data: updatedData 
        };
      })
    }
  }

  updateShipmentTableErrorData(error: any, shipmentIdTable: ShipmentIdTable | ShipmentId) {
    const errorMessage =
      error.response.data.message.short_id || error.response.data.message.id;
    this.shipmentIdData = this.shipmentIdData.map((item: ShipmentDataProps) => {
      const updatedData = item.data.map((dataItem) => {
        if (dataItem.uniqueId === shipmentIdTable.uniqueId) {
          return {
            ...dataItem,
            error: errorMessage
          };
        }

        return dataItem;
      });
      return {
        ...item,
        data: updatedData
      };
    });
  }

  onCloseSuccessBooking() {
    this.isShowModalSuccessBooking = false;
    this.successShipmentId = "";
    if (this.isBookingShipment) {
      const refs: any = this.$refs;
      refs['modal-shipment']?.onSuccessProcees();
    }
  }

  onCloseFailedBooking() {
    this.isShowModalFailedBooking = false;
  }

  async printPDFOnSuccessBooking(sttId: any, sttNo: any) {
    const print = await this.generatePrintData(sttId, sttNo);
    if (print) {
      await this.loadToPdf(0, false, true);
    }
  }

  async loadToPdf(
    type: number,
    withInvoice = false,
    autoPrint = false,
    isBookInstan = false
  ) {
    await this.generateReceipt(
      this.printData(),
      type,
      autoPrint,
      isBookInstan
    );
    const validateInter = this.printData().sttProductType.toLowerCase() === "interpack" || this.printData().sttProductType.toLowerCase() === "interpackmaxi"
    if (
      validateInter &&
      withInvoice
    ) {
      this.printInterpack(this.printData());
    }
  }
  
  async generateReceipt(
    printData: PrintDataEntitas,
    type = 0,
    autoPrint = false,
    isBookInstan = false
  ) {
    /* barcode */
    const barcode = document.createElement("img");
    JsBarcode(barcode, printData.sttNo, {
      textAlign: "left",
      displayValue: false,
      fontSize: 16
    });

    /* vendor ref code */
    let vendorRefCode: any = "";
    if (printData.sttVendorRefferenceNo) {
      vendorRefCode = document.createElement("img");
      JsBarcode(vendorRefCode, printData.sttVendorRefferenceNo, {
        textAlign: "left",
        displayValue: false,
        fontSize: 16
      });
    }

    if (type === 0) {
      await generateThermalPDFV2(
        "shipment",
        AccountController.accountData.account_type,
        printData,
        barcode.src,
        vendorRefCode?.src,
        printData.sttElexysNo || printData.sttNo,
        printData.sttVendorRefferenceNo,
        logoBlack,
        this.printData().sttShipmentId,
        true,
        this.$i18n.locale,
        autoPrint,
        isBookInstan
      );
    } else {
      await generatePDFV2(
        "shipment",
        AccountController.accountData.account_type,
        printData,
        barcode.src,
        vendorRefCode?.src,
        printData.sttElexysNo || printData.sttNo,
        printData.sttVendorRefferenceNo,
        logoBlack,
        this.printData().sttShipmentId,
        true,
        this.$i18n.locale
      );
    }
  }

  async printThermal(sttId: any, sttNo: any) {
    const print = await this.generatePrintData(sttId, sttNo);

    if (print) {
      const accountType = AccountController.accountData.account_type;
      const payload = payloadOfThermalData(
        this.printData(),
        AccountController.accountData.account_type
      ).map((item: ThermalReceiptData) => ({
        ...item,
        isHubToHub: this.printData().isHubToHub,
        sttBookedForName: this.printData().sttBookedForName,
        otherShipperTicketCode: this.printData().otherShipperTicketCode,
        sttIsCodRetail:
          this.bookingTypePayload(this.printData()) === "manual" &&
          (accountType === "partner" || accountType === "internal") &&
          item.sttIsCod
      }));
      downloadFilePrn(payload, this.$i18n.locale);
      if (
        this.printData().sttProductType.toLowerCase() === "interpack"
      ) {
        this.printInterpack(this.printData());
      }
    }
  }

  async generatePrintData(sttId: any, sttNo: any) {
    return BookingController.getPrintDataByStt(
      new PrintDetailRequest({
        sttNo: sttNo,
        id: sttId,
        accountType:
          AccountController.accountData.account_type === "partner"
            ? AccountController.accountData.account_type_detail.type
            : AccountController.accountData.account_type
      })
    );
  }

  printData(): PrintDataEntitas {
    return BookingController.generatePrintData;
  }

  bookingTypePayload(printData: PrintDataEntitas) {
    let type = "client";
    if (printData.sttReverseJourneyShipmentId.match(/^ARA|^ARB|^AP|^AS/)) {
      type = "manual";
    }
    if (printData.sttShipmentId) {
      type = "shipment";
    }

    if (!printData.sttShipmentId && printData.sttClientId === 0) {
      type = "manual";
    }
    return type;
  }


  async printInterpack(headerData: PrintDataEntitas) {
    const logo = await import("@/app/ui/assets/images/logo-lion-parcel.png");
    const locales = AccountController.accountData.account_type_detail.countryCode?.toLowerCase();
    generateCommercialInvoiceV2(
      headerData,
      logo.default,
      locales === "my" ? "my" : undefined
    );
  }

  // bulk print
  resiListData: Array<PrintDataEntitas> = [];

  resetResiListData() {
    this.resiListData = [];
  }

  async getListSttTable(listStt: string) {
    const params = {
      page: 1,
      limit: 50,
      destinationCityId: 0,
      userType: "",
      bookedBy: "",
      bookedType: "",
      fromDate: "",
      endDate: "",
      sttNumber: listStt
    }
    MainAppController.showLoading();
    try {
      const res = await CreateBookingV3Controller.getListStt(params)
      const list: Array<any> = [];
      for (const [index, item] of res.data.entries()) {
        try {
          await this.generatePrintData(item.sttId, item.sttNo);
          list.push(this.printData());
          this.resiListData = list;
        } catch (err) {
          MainAppController.showErrorMessage(
            parsingErrorResponse(err, "Penarikan Data Gagal", () => {
              MainAppController.closeErrorMessage();
              this.getListSttTable(listStt);
            })
          );
        }
      }
    } finally {
      MainAppController.closeLoading();
    }
  }

  printThermalListStt() {
    const payloadPushed: any[] = [];
    const accountType = AccountController.accountData.account_type;
    this.resiListData.forEach((item, index) => {
      if (item) {
        payloadPushed.push(
          payloadOfThermalData(item, accountType).map(e => ({
            ...e,
            isHubToHub: item.isHubToHub,
            sttBookedForName: item.sttBookedForName,
            otherShipperTicketCode: item.otherShipperTicketCode,
            sttIsCodRetail:
              !item.sttShipmentId &&
              !item.sttClientId &&
              (accountType === "partner" || accountType === "internal") &&
              e.sttIsCod
          }))
        );

        if (index === this.resiListData.length - 1) {
          new Promise(resolve => {
            MainAppController.showLoading();
            setTimeout(resolve.bind(null, null), 1);
          }).then(() => {
            const payloadResult = flatten(payloadPushed);
            downloadFilePrn(payloadResult, "id", true);
            MainAppController.closeLoading();
          });
        }
      }
    });
  }

  async printDocListStt(type: string) {
    const listSttPieces: any = [];

    this.resiListData.forEach((item, index) => {
      if (item) {
        const barcode = document.createElement("img");
        const vendorBarcode = document.createElement("img");
        JsBarcode(barcode, item.sttNo, {
          textAlign: "left",
          displayValue: false,
          fontSize: 16
        });
        if (item.sttVendorRefferenceNo) {
          // vendor ref code
          JsBarcode(vendorBarcode, item.sttVendorRefferenceNo, {
            textAlign: "left",
            displayValue: false,
            fontSize: 16
          });
        }

        item.sttPieces.forEach(e => {
          listSttPieces.push({
            ...e,
            ...item,
            barcode: barcode.src,
            vendorRefCode: vendorBarcode.src
          });
        });

        barcode.remove();
        vendorBarcode.remove();
      }
    });

    if (listSttPieces.length) {
      new Promise(function(resolve) {
        MainAppController.showLoading();
        setTimeout(resolve.bind(null, null), 1);
      }).then(() => {
        const accountType = AccountController.accountData.account_type;
        if (type === "thermal-pdf") {
          generateThermalPDF(accountType, listSttPieces, []);
        } else {
          generatePDF(accountType, listSttPieces, []);
        }

        MainAppController.closeLoading();
      });
    }
  }

  // check data

  checkBookingData(shipment: ShipmentIdTable | ShipmentId, isTKP: boolean) {
    return (
      (isTKP ? shipment.STT : shipment.STT?.sttId !== 0) ||
      this.checkEligible(shipment) || 
      this.checkShipmentGoodDetail(shipment, isTKP)
    )
  }

  checkCommodity(shipment: ShipmentIdTable | ShipmentId) {
    return !shipment.shipmentCommodityCode;
  }
}
</script>

<style scoped></style>
