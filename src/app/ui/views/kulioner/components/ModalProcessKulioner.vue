<template>
  <div>
    <ModalV2
      v-if="modelValue"
      width="w-9/12"
      :isCustomTitle="true"
      :id="`${$attrs.id}`"
      :scrollable="true"
      :isSpaceTop="false"
      :isNoPaddingBottom="true"
      :onClose="closeModal"
    >
      <template #custom-title>
        <div class="title-modal">
          Konfirmasi pesanan
        </div>
      </template>
      <template #content>
        <TableV2
          :isSpaceTop="false"
          :columns="columns"
          :borderTop="false"
          :data="dataKulioner"
          :borderBottom="false"
          :hidePagination="true"
          :isNoPaddingBottom="true"
          borderRowColor="#EBEBEB"
        />
      </template>
      <template #footer>
        <div class="flex justify-end" :fontSize="14">
          <LpButton title="Terima" textColor="white" @click="onUpdate" :loading="isLoadingBtn" />
        </div>
      </template>
    </ModalV2>
  </div>
  <ModalFailedAcceptOrder
    v-model="openModalFailedAcceptOrder"
    @retry="onUpdate"
    @close="() => $emit('refetch')"
  />
  <ModalSuccessAcceptOrder
    v-model="openModalSuccessAcceptOrder"
    @close="() => $emit('refetch')"
    @print="onPrintOrder"
  />
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { KulionerController } from "@/app/ui/controllers/KulionerController";
import { KulionerConfirmOrderRequest } from "@/data/payload/api/KulionerApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import ModalSuccessAcceptOrder from "./modal-success-accept-order.vue";
import ModalFailedAcceptOrder from "./modal-failed-accept-order.vue";
import { KulionerOrder } from '@/domain/entities/Kulioner';
import generatePrintReceipt  from "./receipt"
import {
  ErrorMessageEntities,
} from "@/domain/entities/MainApp";

class Props {
  // data array dari list kulioner
  data = prop<KulionerOrder[]>({
    default: [],
    type: Array,
  });
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
  });
}

@Options({
  // emit jika proses berhasil, close modal
  emits: ["success", "failed", "onClose"],
  components: {
    ModalSuccessAcceptOrder,
    ModalFailedAcceptOrder
  }
})
export default class ModalProcessKulioner extends Vue.with(Props) {
  openModalSuccessAcceptOrder = false;
  openModalFailedAcceptOrder = false;

  columns = [
    {
      name: "No",
      styleHead: "table-process-kulioner-no",
      render: (item: any, index: any) => {
        return `<div class="font-semibold text-center text-gray-lp-300">${index + 1}</div>`;
      },
    },
    {
      name: "Order ID",
      styleHead: "table-process-kulioner-order-id",
      render: (item: KulionerOrder) => {
        return `<div class="font-semibold text-gray-lp-300">${item.orderId}</div>`;
      },
    },
    {
      name: "Merchant",
      styleHead: "table-process-kulioner-merchant",
      render: (item: KulionerOrder) => {
        return `${item.merchants.map((merchant) => `
          <div class="text-gray-lp-300">
            <div class="font-medium break-all">
              ${merchant.name || '-'}
            </div>
            <div class="text-gray-lp-600">
              ${merchant.address || '-'}
            </div>
          </div>
        `).join('')}`;
      },
    },
    {
      name: "Penerima",
      styleHead: "table-process-kulioner-recipient",
      render: (item: KulionerOrder) => {
        return `<div class="font-medium text-gray-lp-300">${item.recipientName} (${this.maskingPhoneNumber(item.recipientPhoneNumber)})</div>`;
      },
    },
    {
      name: "Total kuantitas",
      styleHead: "table-process-kulioner-quantity",
      render: (item: KulionerOrder) => {
        const totalQuantity = item.merchants.reduce((acc, curr) => {
          return acc + curr.totalQuantity
        }, 0)
        return `<div class="font-medium text-gray-lp-300">${totalQuantity}</div>`;
      },
    },
  ];

  maskingPhoneNumber(phoneNumber: string) {
    return phoneNumber ? phoneNumber.replace(/(\d{4})$/, "****") : '-';
  }

  onCloseModal() {
    this.$emit("onClose");
  }

  closeModal() {
    this.$emit("update:modelValue", false);
  }

  get dataKulioner() {
    return this.data;
  }

  isLoadingBtn = false;
  async onUpdate() {
    this.openModalSuccessAcceptOrder = false;
    this.openModalFailedAcceptOrder = false;
    MainAppController.showLoading();
    this.isLoadingBtn = true;
    
    try {
      const idKulioner = this.data.map((item) => item.id);

      await KulionerController.updateKulioner(
        new KulionerConfirmOrderRequest({ id: idKulioner })
      );

      this.$emit('success', this.data);
      this.openModalSuccessAcceptOrder = true;
    } catch (error) {
      const err = error as any;

      if (err.response.status === 400) {
        this.$emit('failed', this.data);
        this.openModalFailedAcceptOrder = true;
      } else if (err.response.status === 500) {
        MainAppController.showErrorMessage(
          new ErrorMessageEntities({
            type: "error-token-ngen",
            title: "Pesanan gagal diterima",
            message: 'Terjadi gangguan sistem. Klik "Coba lagi" untuk memproses ulang.',
            buttonSuccessText: "Coba lagi",
            onTryAgain: () => this.onUpdate(),
          })
        );
      }
    } finally {
      this.isLoadingBtn = false;
      this.onCloseModal();
      MainAppController.closeLoading();
    }
  }

  async onPrintOrder() {
    MainAppController.showLoading();

    const res = await Promise.allSettled(
      this.data.map(
        async (item) => await KulionerController.getKulionerDetail(item.id)
      )
    );
    const successData = res.filter(
      (e) => e.status === "fulfilled"
    ) as PromiseFulfilledResult<KulionerOrder>[];
    const results = successData.map((e) => e.value);
    await generatePrintReceipt(results);

    MainAppController.closeLoading();
  }
}
</script>

<style scoped>
.title-modal {
  color: #4d4d4d;
  font-size: 20px;
  font-weight: 600;
}

::v-deep #modal-confirm-accept-order > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div {
  border-radius: 12px;
}

::v-deep #modal-confirm-accept-order > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.px-8.py-4.rounded-t.border-b.border-gray-lp-400.mb-2 {
  padding: 18.5px 24px;
}

::v-deep #modal-confirm-accept-order th {
  border-radius: unset;
  border: 1px solid theme('colors.gray-lp.1600');
  border-collapse: collapse;
  padding: 16px;
}

::v-deep #modal-confirm-accept-order table {
  border: 1px solid theme('colors.gray-lp.1600');
  border-collapse: collapse;
  font-size: 16px;
}

::v-deep #modal-confirm-accept-order td {
  border: 1px solid theme('colors.gray-lp.1600');
  border-collapse: collapse;
  padding: 16px;
  font-size: 16px !important;
}

::v-deep #modal-confirm-accept-order #table-parent { 
  overflow-x: hidden; 
  overflow-y: auto;
}

::v-deep #modal-confirm-accept-order .table-process-kulioner-no {
  font-size: 16px;
  width: 55px;
}

::v-deep #modal-confirm-accept-order .table-process-kulioner-order-id {
  font-size: 16px;
  width: 140px;
}

::v-deep #modal-confirm-accept-order .table-process-kulioner-merchant {
  font-size: 16px;
  width: 400px;
}

::v-deep #modal-confirm-accept-order .table-process-kulioner-recipient {
  font-size: 16px;
  width: 300px;
}

::v-deep #modal-confirm-accept-order .table-process-kulioner-quantity {
  font-size: 16px;
  width: 150px;
}

::v-deep #modal-confirm-accept-order .content {
  padding: 8px 24px;
}

::v-deep #modal-confirm-accept-order > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div {
  width: 1100px;
}

::v-deep #modal-confirm-accept-order > div.justify-center.items-center.py-6.flex.overflow-hidden.fixed.inset-0.z-40.outline-none.focus\:outline-none > div > div.text-xs.mt-2.bg-gray-lp-700.rounded-b-md.px-8.py-6 {
  box-shadow: unset !important;
  padding: 16px 24px;
  padding-top: 0px;
  background: white;
}
</style>
