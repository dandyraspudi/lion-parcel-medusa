<template>
  <div
    class="overflow-auto relative"
    style="max-height: calc(calc(100vh/var(--viewport-scale)) - 300px);"
  >
    <table class="booking-shipment-table-parent relative">
      <thead class="py-2 border-t border-b border-gray-lp-1400">
        <tr>
          <th class="w-9 sticky top-0 bg-white">
            <div class="text-sm font-bold w-8 pl-3 text-left py-2 col">
              No
            </div>
          </th>
          <th class="w-50 sticky top-0 bg-white">
            <div
              class="flex flex-col gap-0 text-sm text-left pl-4 w-50 py-2 row-center"
            >
              <div class="font-bold text-black-lp-100 leading-none">
                No. shipment/booking ID
              </div>
              <div class="text-gray-lp-600 font-normal leading-none">
                No. STT
              </div>
            </div>
          </th>
          <th class="w-44 sticky top-0 bg-white">
            <div
              class="flex flex-col gap-1 text-sm text-left pl-4 w-44 py-2 row-center"
            >
              <div class="font-bold text-black-lp-100 leading-none">
                Jenis pengiriman
              </div>
              <div class="text-gray-lp-600 font-normal leading-none">
                Berat dikenakan biaya
              </div>
            </div>
          </th>
          <th class="w-32 sticky top-0 bg-white">
            <div
              class="flex flex-col gap-1 text-sm text-left pl-4 pr-3 w-28 py-2 row-center"
            >
              <div class="font-bold text-black-lp-100 leading-none">
                Berat/Koli
              </div>
              <div class="text-gray-lp-600 font-normal leading-none">
                Dimensi
              </div>
            </div>
          </th>
          <th class="w-28 sticky top-0 bg-white">
            <div class="text-sm font-bold w-28 pl-4 text-left py-2">
              Total tarif
            </div>
          </th>
          <th class="w-44 sticky top-0 bg-white">
            <div class="text-sm font-bold pl-4 text-left py-2">
              Status Booking
            </div>
          </th>
          <th class="w-64 sticky top-0 bg-white">
            <div
              class="text-sm font-bold pl-4 pr-3 text-right py-2 justify-end"
              style="justify-content: end;"
            >
              Atur
            </div>
          </th>
        </tr>
      </thead>
      <transition-group class="overflow-hidden" tag="tbody" name="list">
        <template v-if="shipmentData.length">
          <tr v-for="(group, groupIdx) in shipmentData" :key="group.shipmentId">
            <td :colspan="99">
              <table class="w-full booking-shipment-table">
                <tbody>
                  <tr v-if="isRenderHeadGroup(group.shipmentId)">
                    <td :colspan="99" style="height: 100%;">
                      <div
                        class="flex flex-row justify-between items-center rounded-tl-xl rounded-tr-xl bg-gray-lp-1000 py-2 px-3 border-t border-l border-r border-gray-lp-1400"
                      >
                        <div
                          class="font-bold"
                          :class="[
                            { 'text-blue-lp-300': isApAs(group.shipmentId) },
                            { 'text-aqua-lp-500': !isApAs(group.shipmentId) }
                          ]"
                        >
                          {{ group.shipmentId }}
                        </div>
                        <div
                          v-if="isApAs(group.shipmentId)"
                          class="flex flex-row gap-2.5 items-center"
                        >
                          <div class="text-black-lp-100 font-bold">
                            Tambah alamat/pengirim
                          </div>
                          <button
                            style="background-color: #EABCBE;"
                            class="w-6 rounded-full text-red-lp-100 text-xl font-medium"
                            @click="addAddress(group.shipmentId)"
                          >
                            <img src="@/app/ui/assets/svg/+.svg" alt="add" />
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr
                    v-for="(item, index) in group.data"
                    :key="item.id"
                    :class="[
                      { 'last-child': index === group.data.length - 1 },
                      { 'non-group': !isRenderHeadGroup(group.shipmentId) }
                    ]"
                  >
                    <td class="w-9 mt-2">
                      <div
                        class="w-9 pl-3 col text-black-lp-100"
                        style="justify-content: flex-start;align-items: center;"
                      >
                        {{
                          totalAllItems.length - (indexOffset(groupIdx) + index)
                        }}
                      </div>
                    </td>
                    <td class="w-50">
                      <div class="w-50 flex flex-col gap-1 pl-4 text-sm col">
                        <div
                          class="flex flex-row gap-1 items-center leading-none"
                        >
                          <div
                            class="text-sm text-black-lp-100 leading-none flex flex-row items-center gap-1"
                            style="height: 17px;"
                          >
                            {{ item.shipmentId || item.STT?.shipmentAlgoId || item.shipmentAlgoId }}
                            <img
                              v-if="renderDeliveryType(item)"
                              style="height: 9px;"
                              :src="renderDeliveryType(item)"
                              alt=""
                            />
                          </div>
                        </div>
                        <div
                          style="height: 17px;"
                          class="text-gray-lp-800 leading-none"
                        >
                          {{ item.STT?.sttNo || "-" }}
                        </div>
                      </div>
                    </td>
                    <td class="w-44">
                      <div class="w-44 flex flex-col gap-1 pl-4 text-sm col">
                        <template
                          v-if="
                            item.STT?.sttProductType || item.shipmentProduct
                          "
                        >
                          <div
                            class="flex flex-row gap-1 items-center leading-none"
                          >
                            <div
                              class="text-sm text-black-lp-100 leading-none"
                              style="height: 17px;"
                            >
                              {{
                                mapProductTypeName(
                                  item.STT?.sttProductType ||
                                    item.shipmentProduct
                                )
                              }}
                            </div>
                          </div>
                          <div
                            style="height: 17px;"
                            class="text-gray-lp-800 leading-none"
                          >
                            <template v-if="item.STT?.sttChargeableWeight">
                              {{ item.STT.sttChargeableWeight }}kg
                            </template>
                            <template v-else>
                              -
                            </template>
                          </div>
                        </template>
                        <template v-else>
                          -
                        </template>
                      </div>
                    </td>
                    <td class="w-32">
                      <div class="flex flex-col gap-1 pl-4 text-sm w-full col">
                        <template v-if="item.STT?.sttProductType">
                          <div
                            class="flex flex-row gap-1 items-center leading-none"
                          >
                            <div
                              class="text-sm text-black-lp-100 leading-none"
                              style="height: 17px;"
                            >
                              {{
                                item.STT?.sttPieces.reduce(
                                  (prev, curr) =>
                                    prev + curr.stt_piece_gross_weight,
                                  0
                                )
                              }}kg/{{ item.STT?.sttPieces.length }}koli
                            </div>
                          </div>
                          <div
                            class="text-gray-lp-800 leading-none w-full"
                            style="height: 17px;"
                          >
                            {{ item.STT.sttPieces[0].stt_piece_length }}
                            x
                            {{ item.STT.sttPieces[0].stt_piece_width }}
                            x
                            {{ item.STT.sttPieces[0].stt_piece_height }}
                            cm
                          </div>
                        </template>
                        <template v-else-if="item.shipmentGoodDetail.length">
                          <div
                            class="flex flex-row gap-1 items-center leading-none"
                          >
                            <div
                              class="text-sm text-black-lp-100 leading-none"
                              style="height: 17px;"
                            >
                              {{
                                item.shipmentGoodDetail.reduce(
                                  (prev, curr) =>
                                    prev + curr.shipment_goods_weight,
                                  0
                                )
                              }}kg/{{ item.shipmentGoodDetail.length }}koli
                            </div>
                          </div>
                          <div
                            class="text-gray-lp-800 leading-none w-full"
                            style="height: 17px;"
                          >
                            {{
                              item.shipmentGoodDetail[0].shipment_goods_length
                            }}
                            x
                            {{
                              item.shipmentGoodDetail[0].shipment_goods_width
                            }}
                            x
                            {{
                              item.shipmentGoodDetail[0].shipment_goods_height
                            }}
                            cm
                          </div>
                        </template>
                        <template v-else>
                          -
                        </template>
                      </div>
                    </td>
                    <td class="w-28">
                      <div class="w-28 flex flex-col gap-1 pl-4 text-sm col">
                        <template v-if="item.STT?.sttProductType">
                          <div
                            class="flex flex-row gap-1 items-center leading-none"
                          >
                            <div
                              class="text-sm text-black-lp-100 leading-none"
                              style="height: 17px;"
                            >
                              {{
                                item.STT.sttTotalAmount
                                  ? isCA(item.shipmentId)
                                    ? formatPrice(item.STT.sttTotalAmount)
                                    : formatHidePrice
                                  : "-"
                              }}
                            </div>
                          </div>
                        </template>
                        <template v-else>
                          -
                        </template>
                      </div>
                    </td>
                    <td class="w-44">
                      <div class="w-44 flex flex-col gap-1 pl-4 text-sm col">
                        <div class="flex flex-row gap-1 items-center">
                          <div
                            class="text-sm px-2 rounded-2xl font-medium py-0.5"
                            :class="
                              mapBookingStatus(item.STT?.sttNo, item.error)
                                .class
                            "
                          >
                            {{
                              mapBookingStatus(item.STT?.sttNo, item.error).text
                            }}
                          </div>
                        </div>
                        <div v-if="item.error" class="text-sm text-red-lp-1500">
                          {{ item.error }}
                        </div>
                      </div>
                    </td>
                    <td class="w-64">
                      <div
                        class="w-full flex flex-row gap-2 pl-4 text-sm justify-end pr-3 col"
                      >
                        <template v-if="!!item.STT?.sttNo">
                          <LpButton
                            class="shipment-table-action-btn print"
                            title="Print"
                            color="red-lp-100"
                            textColor="red-lp-100"
                            outline
                            iconV2
                            icon="chevron-down"
                            iconColor="red-lp-100"
                            small
                            @click="togglePrintPanel($event, item.STT.sttId, item.STT.sttNo)"
                          />
                        </template>
                        <template v-else>
                          <LpButton
                            v-if="!item.error"
                            class="shipment-table-action-btn booking"
                            customClass="p-2"
                            title="Booking"
                            textColor="white"
                            small
                            @click="bookingShipment(item.shipmentId || item.shipmentAlgoId, item.id)"
                          />
                          <LpButton
                            v-if="!item.error"
                            class="shipment-table-action-btn"
                            customClass="p-2"
                            color="red-lp-100"
                            textColor="red-lp-100"
                            outline
                            icon="pencil-alt"
                            iconColor="red-lp-100"
                            small
                            @click="editShipment(item.shipmentId, item.id)"
                          />
                          <LpButton
                            class="shipment-table-action-btn"
                            customClass="p-2"
                            color="red-lp-100"
                            textColor="red-lp-100"
                            outline
                            icon="trash-red"
                            iconColor="red-lp-100"
                            small
                            @click="deleteShipment(item.shipmentId, item.id)"
                          />
                        </template>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </template>
        <template v-else>
          <tr>
            <td :colspan="99">
              <div class="py-12">
                <EmptyList
                  icon="ill_spot_search"
                  customHeaderMessage="Data tidak ditemukan"
                  customMessage="Pastikan filter yang Anda pilih sudah sesuai"
                />
              </div>
            </td>
          </tr>
        </template>
      </transition-group>
    </table>
  </div>
  <OverlayPanel
    ref="shipment-booking-print"
    style="font-family: Montserrat; padding: 0px;"
    class="shipment-booking-overlay"
  >
    <div class="flex flex-col text-sm">
      <button class="shipment-print-button-item" @click="print('thermal-resi')">
        <img
          class="w-6 h-6"
          src="@/app/ui/assets/svg/printer-red.svg"
          alt="print-receipt"
        />
        Print thermal resi PRN
      </button>
      <button class="shipment-print-button-item" @click="print('thermal-pdf')">
        <img
          class="w-6 h-6"
          src="@/app/ui/assets/svg/document-download-red.svg"
          alt="print-receipt"
        />
        Print thermal resi PDF
      </button>
      <button class="shipment-print-button-item" @click="print('print-basic')">
        <img
          class="w-6 h-6"
          src="@/app/ui/assets/svg/document-download-red.svg"
          alt="print-receipt"
        />
        Print resi A4 PDF
      </button>
    </div>
  </OverlayPanel>
</template>
<script lang="ts">
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";
import { ShipmentId } from "@/domain/entities/Booking";
import { ShipmentIdTable } from "@/domain/entities/CreateBookingV3";
import OverlayPanel from "primevue/overlaypanel";
import { Options, prop, Vue } from "vue-class-component";
import EmptyList from "@/app/ui/components/status-handler/index.vue";
import mapProductTypeName from "@/app/infrastructures/misc/common-library/ProductTypeNameMapper";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { isCustomerApps } from "@/app/ui/views/track-delivery/delivery-tab/modules";


export interface ShipmentDataProps {
  shipmentId: string;
  data: ShipmentIdTable[];
}

class Props {
  shipmentData = prop<ShipmentDataProps[]>({
    default: () => [],
    required: true
  });
}

@Options({
  components: {
    OverlayPanel,
    EmptyList
  }
})
export default class ShipmentTable extends Vue.with(Props) {
  sttToBePrinted = 0;
  sttNo = "";
  mapProductTypeName = mapProductTypeName;

  // getters
  get shipmentIdUniqueIds() {
    const ids: number[] = [];
    this.shipmentData.forEach((group) => {
      group.data.forEach((shipmentId) => {
        ids.push(shipmentId.id);
      });
    });

    return ids;
  }

  get totalAllItems() {
    return this.shipmentData.flatMap((s) => s.data);
  }

  // action methods
  togglePrintPanel(event: any, sttId = 0, sttNo = "") {
    (this.$refs["shipment-booking-print"] as any).toggle(event);
    this.sttToBePrinted = sttId;
    this.sttNo = sttNo;
  }

  // emits
  bookingShipment(shipmentId = "", id = 0) {
    this.$emit("bookingShipment", shipmentId, id);
  }

  editShipment(shipmentId = "", id = 0) {
    this.$emit("editShipment", shipmentId, id);
  }

  deleteShipment(shipmentId = "", id = 0) {
    this.$emit("deleteShipment", shipmentId, id);
  }

  addAddress(shipmentId = "") {
    this.$emit("addAddress", shipmentId);
  }

  print(printType = "print-basic") {
    this.$emit("print", this.sttToBePrinted, this.sttNo, printType);
  }

  // Utils
  formatPrice(price = 0) {
    return formatPriceRP(price);
  }

  isCA(shipmentId = ""): boolean {
    return isCustomerApps(shipmentId);
  }

  get formatHidePrice() {
    return !this.isAccountForeign ? "Rp••••••" : "RM••••••";
  }
   get isAccountForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  isRenderHeadGroup(shipmentId = "") {
    return /^(AS|AP|G)/.test(shipmentId);
  }
  isApAs(shipmentId = "") {
    return /^(AS|AP)/.test(shipmentId);
  }

  mapBookingStatus(sttNo = "", error: any = null) {
    if (sttNo) {
      return {
        class: "bg-green-lp-300 text-green-lp-400",
        text: "Berhasil"
      };
    }
    if (error) {
      return { class: "bg-red-lp-600 text-red-lp-100", text: "Gagal" };
    }

    return {
      class: "bg-gray-lp-200 text-gray-lp-300",
      text: "Belum dibooking"
    };
  }

  renderDeliveryType(shipment: ShipmentId) {
    const isCOD = [shipment.shipmentIsCod, shipment.STT?.sttIsCod].includes(
      true
    );
    const isDFOD = [shipment.shipmentIsDfod, shipment.STT?.sttIsDfod].includes(
      true
    );
    if (!isCOD) return false;
    if (isCOD && !isDFOD) return require("@/app/ui/assets/svg/cod-logo-2.svg");
    if (isCOD && isDFOD) return require("@/app/ui/assets/svg/new-dfod.svg");
    return false;
  }

  indexOffset(index = 0) {
    let count = 0;
    for (let k = 0; k < index; k++) {
      count += this.shipmentData[k].data.length;
    }
    return count;
  }
}
</script>
<style scoped>
.booking-shipment-table-parent {
  @apply w-full border-separate;
  border-spacing: 0px 8px;
}

.booking-shipment-table-parent > thead th div {
  @apply flex justify-start items-center;
}

.booking-shipment-table-parent > thead th div.row-center {
  @apply flex justify-start items-start;
}

.booking-shipment-table-parent tr th,
.booking-shipment-table tr td {
  /* @apply p-0; */
}

.booking-shipment-table td,
.booking-shipment-table-parent th {
  height: 54px;
}

.booking-shipment-table-parent th > div {
  @apply w-full h-full border-t border-b border-gray-lp-1400;
}

.booking-shipment-table tbody td div.col {
  @apply w-full h-full flex items-start justify-center border-b border-gray-lp-1400 py-2;
}

.booking-shipment-table tbody td div.col.center {
  @apply items-center;
}

.booking-shipment-table tbody td:first-child div.col {
  @apply border-l border-gray-lp-1400;
}

.booking-shipment-table tbody td:last-child div.col {
  @apply border-r border-gray-lp-1400;
}

.booking-shipment-table tbody td:last-child > div.col {
  @apply justify-end items-center flex flex-row;
}

.booking-shipment-table tbody tr.last-child td:first-child div.col {
  @apply rounded-bl-xl border-gray-lp-1400;
}

.booking-shipment-table tbody tr.last-child td:last-child div.col {
  @apply rounded-br-xl border-gray-lp-1400;
}

.booking-shipment-table tbody tr.non-group td div.col {
  @apply border-t border-gray-lp-1400;
}

.booking-shipment-table tbody tr.non-group td:first-child div.col {
  @apply rounded-tl-xl;
}

.booking-shipment-table tbody tr.non-group td:first-child div.col {
  @apply rounded-br-none;
}

.booking-shipment-table tbody tr.non-group td:last-child div.col {
  @apply rounded-tr-xl;
}

.list-move {
  transition: 0.5s;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s;
}

.list-leave-active {
  transition: all 0.2s;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
<style>
.shipment-booking-overlay .p-overlaypanel-content {
  padding: 0 !important;
}

.shipment-print-button-item {
  @apply flex flex-row items-center p-4 text-gray-lp-300 font-medium border-b border-gray-lp-400 gap-2;
}

.shipment-table-action-btn button {
  @apply p-2;
}

.shipment-table-action-btn span {
  @apply font-semibold;
}

.shipment-table-action-btn.booking button,
.shipment-table-action-btn.print button {
  @apply px-4;
}
</style>
