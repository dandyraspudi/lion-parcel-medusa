<template>
  <div>
    <div class="pb-6" v-if="listStt.length > 0">
      <div class="py-3">
        <hr />
      </div>
      <div class="py-3 flex items-end justify-between">
        <div class="flex gap-x-16">
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">Total STT</div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalStt }}
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">Total Koli</div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalSttPieces }}
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              Total Berat Kotor
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalSttGrossWeight }} Kg
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-semibold text-black-lp-300">
              Total Berat Dimensi
            </div>
            <div class="font-semibold text-20px text-red-lp-300">
              {{ totalSttVolumeWeight }} Kg
            </div>
          </div>
        </div>
        <div class="flex gap-x-4">
          <LpButton
            @click="openDeleteStt = true"
            outline
            iconLeft="delete"
            title="Hapus"
            textColor="red-lp-300"
          />
          <LpButton
            @click="togglePanel"
            :icon="
              $refs.op?.visible ? 'chevron-up-white' : 'chevron-down-white'
            "
            title="Process"
            textColor="white"
            :disabled="!isFormValid"
          />
          <OverlayPanel ref="op" appendTo="body" style="width: auto">
            <LpButton
              class="w-60"
              @click="onProcessDel(false)"
              flat
              dense
              iconLeft="delivery"
              title="Update DEL"
            />
            <hr />
            <LpButton
              class="w-full"
              @click="onProcessDel(true)"
              flat
              dense
              iconLeft="printer"
              title="Update & Print PDF"
            />
          </OverlayPanel>
        </div>
      </div>
      <div class="w-full relative">
        <TableV2
          :data="listStt"
          :columns="columns"
          :borderTop="false"
          :pagination="pagination"
          :is-hard-pagination="true"
          :is-quick-search="true"
          :is-sorting="true"
          pagination-style="v2"
          isRightFreeze
          :totalColumnFreeze="0"
          autoHeight
          :isPinnedScrollBottom="false"
        />
      </div>
    </div>
    <Dialog v-model="openDeleteStt">
      <UpdateDeliveryFormDeleteStt @close="onCloseDeleteStt" />
    </Dialog>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import OverlayPanel from "primevue/overlaypanel";
import UpdateDeliveryFormDeleteStt from "@/app/ui/views/incoming-process/update-delivery/update-delivery-form/update-delivery-form-delete-stt.vue";
import { UpdateDeliveryController } from "@/app/ui/controllers/UpdateDeliveryController";
import { ellipsisString, formatPrice } from "@/app/infrastructures/misc/Utils";
import { SttDetail } from "@/domain/entities/UpdateDelivery";

@Options({
  emits: ["process"],
  components: {
    OverlayPanel,
    UpdateDeliveryFormDeleteStt
  }
})
export default class UpdateDeliveryFormTableStt extends Vue {
  pagination = {
    page: 1,
    limit: 50
  };
  // panel button process
  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs.op.toggle(event);
  }
  get form() {
    return UpdateDeliveryController.form;
  }
  get isFormValid() {
    return (
      this.form.deliveredBy.id &&
      this.form.deliveredBy.type &&
      this.form.courier.driverId
    );
  }

  // get data needed
  get listStt() {
    return UpdateDeliveryController.form.listSttNoToUpdate;
  }
  get totalStt() {
    return this.listStt.length;
  }
  get calculatedStt() {
    return this.listStt.reduce(
      (a: any, b: any) => {
        return {
          totalPieces: a.totalPieces + b.sttPieces.length,
          totalGrossWeight: a.totalGrossWeight + b.sttGrossWeight,
          totalVolumeWeight: a.totalVolumeWeight + b.sttVolumeWeight
        };
      },
      {
        totalPieces: 0,
        totalGrossWeight: 0,
        totalVolumeWeight: 0
      }
    );
  }
  get totalSttPieces() {
    return this.calculatedStt.totalPieces;
  }
  get totalSttGrossWeight() {
    return this.formatDecimal(this.calculatedStt.totalGrossWeight);
  }
  get totalSttVolumeWeight() {
    return this.formatDecimal(this.calculatedStt.totalVolumeWeight);
  }
  formatDecimal(val: number) {
    return val.toLocaleString("id", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
  }

  // table
  columns = [
    {
      name: "No.",
      styleHead: "w-12 text-center whitespace-no-wrap",
      render: (item: SttDetail, index: number) => {
        return `<div class="text-black-lp-300">${index +
          1 +
          this.pagination.limit * (this.pagination.page - 1)}</div>`;
      }
    },
    {
      name: `No. STT`,
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `
        <div class="text-black-lp-300 flex flex-col">
          ${item.sttNo}
          ${
            item.sttNeedToRelabel
              ? `<div class="relabel-chips">
            Perlu relabel
          </div>`
              : ""
          }
        </div>`;
      }
    },
    {
      name: `No. Referensi`,
      styleHead: "w-40 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${item.sttNoRefExternal || "-"}</div>`;
      }
    },
    {
      name: "Pengiriman Ke",
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${item.sttDeliveryAttempt}</div>`;
      }
    },
    {
      name: "Biaya COD",
      styleHead: "w-28 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${
          item.sttCodAmount ? formatPrice(item.sttCodAmount) : "-"
        }</div>`;
      }
    },
    {
      name: "Dest.",
      styleHead: "w-20 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.sttDestinationCityCode}
                  </div>
                </div>`;
      }
    },
    {
      name: "Produk",
      styleHead: "w-32 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300 flex">
                  <div class="rounded px-2 py-0 bg-gray-lp-400">
                      ${item.sttProductType}
                  </div>
                </div>`;
      }
    },
    {
      name: "Komoditas",
      styleHead: "w-48 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${item.sttCommodityName}</div>`;
      }
    },
    {
      name: "Koli",
      styleHead: "w-20 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300 flex">
                  ${item.sttTotalPiece}
                </div>`;
      }
    },
    {
      name: "Berat Kotor",
      styleHead: "w-36 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${this.formatDecimal(
          item.sttGrossWeight
        )} Kg</div>`;
      }
    },
    {
      name: "Berat Dimensi",
      styleHead: "w-36 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${this.formatDecimal(
          item.sttVolumeWeight
        )} Kg</div>`;
      }
    },
    {
      name: "Berat Dikenakan Biaya",
      styleHead: "w-48 text-left whitespace-no-wrap",
      render: (item: SttDetail) => {
        return `<div class="text-black-lp-300">${this.formatDecimal(
          item.sttChargeAbleWeight
        )} Kg</div>`;
      }
    }
  ];

  // dialog delete stt
  openDeleteStt = false;
  onCloseDeleteStt() {
    this.openDeleteStt = false;
  }

  // on process del
  onProcessDel(withPrint: boolean) {
    const refs: any = this.$refs;
    refs.op.hide();
    this.$emit("process", withPrint);
  }
}
</script>
