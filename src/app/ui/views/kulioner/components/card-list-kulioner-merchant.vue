<template>
  <div class="my-2 flex flex-col gap-y-2">
    <!-- Skeleton state -->
    <div v-if="loading" class="flex flex-col gap-3">
      <div
        v-for="n in skeletonCount"
        :key="n"
        class="rounded-xl border border-gray-lp-1400 bg-white p-4 flex flex-col gap-4 animate-pulse"
      >
        <div class="flex justify-between items-start gap-6">
          <div class="flex flex-col gap-2 w-full">
            <Skeleton height="18px" width="35%" />
            <Skeleton height="14px" width="55%" />
          </div>
          <div class="flex flex-col items-end gap-2 w-40">
            <Skeleton height="16px" width="80%" />
            <Skeleton height="16px" width="60%" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton v-for="i in 3" :key="i" height="32px" width="100%" />
        </div>
      </div>
    </div>
    <!-- Data state -->
    <Accordion
      v-else
      id="accordion-kulioner-merchant"
      multiple
      :activeIndex="[0]"
      class="flex flex-col gap-y-2"
    >
      <AccordionTab v-for="(item, index) in this.modelValue" :key="item.id">
        <template #header>
          <div
            class="flex items-center w-full ml-auto justify-between gap-x-6 pr-4 font-montserrat"
          >
            <div class="flex flex-col gap-y-1">
              <div
                class="flex items-center gap-x-2 text-black-lp-100 font-semibold text-base"
              >
                {{ item.name }}
                <span class="font-normal"> ({{ item.phoneNumber }}) </span>

                <Badge
                  id="merchant-badge"
                  :value="getBadgeStatus(merchantData[index]).label"
                  :severity="getBadgeStatus(merchantData[index]).severity"
                />
              </div>

              <span class="text-sm font-normal">
                {{ item.address }}
                <a
                  :href="`https://www.google.com/maps?q=${item.latLon}`"
                  class="text-red-lp-100 underline font-semibold"
                  target="_blank"
                  @click="$event => $event.stopPropagation()"
                >
                  Lihat lokasi
                </a>
              </span>
            </div>

            <div class="flex items-center justify-end gap-x-6">
              <div class="flex flex-col gap-y-1 text-right">
                <span>Total item dibeli</span>

                <span class="text-base text-right font-bold">
                  <span class="text-green-lp-400">
                    {{ computeKulionerTotals([merchantData[index]]).totalActualPieces }}
                  </span>
                  <span class="text-gray-lp-800"
                    >/{{ computeKulionerTotals([merchantData[index]]).totalPieces }}</span
                  >
                </span>
              </div>

              <div class="flex flex-col gap-y-1 text-right">
                <span>Total harga</span>

                <span class="text-base text-right font-bold text-red-lp-100">
                  {{
                    formatPriceRP(
                      computeKulionerTotals([merchantTransaction[index]]).totalTransactionCompleted
                    )
                  }}
                </span>
              </div>

              <button
                class="border border-red-lp-100 rounded-md p-2.5 flex items-center justify-center pointer-events-auto"
                @click="onPrintReceipt($event, item)"
              >
                <Icons name="download-new" class="w-4 text-red-lp-100" />
              </button>
            </div>
          </div>
        </template>

        <div class="m-0 font-montserrat flex flex-col gap-y-3">
          <div class="overflow-hidden rounded-xl border border-gray-lp-1400">
            <table class="w-full">
              <thead
                class="bg-gray-lp-1000 text-sm font-bold border-b border-gray-lp-1400"
              >
                <th class="rounded-tl-xl py-2.5 w-3/12">
                  <span class="px-3 flex justify-start">
                    Nama Produk
                  </span>
                </th>
                <th class="py-2.5 w-2/12">
                  <span
                    class="border-l border-gray-lp-600 px-3 flex justify-start"
                  >
                    Total item
                  </span>
                </th>
                <th class="py-2.5 w-2/12">
                  <span
                    class="border-l border-gray-lp-600 px-3 flex justify-start"
                  >
                    Harga satuan
                  </span>
                </th>
                <th class="py-2.5 w-3/12">
                  <span
                    class="border-l border-gray-lp-600 px-3 flex justify-start"
                  >
                    Total yang dibeli
                  </span>
                </th>
                <th class="rounded-tr-xl py-2.5 w-2/12">
                  <span
                    class="border-l border-gray-lp-600 px-3 flex justify-end"
                  >
                    Subtotal
                  </span>
                </th>
              </thead>
              <tbody
                :class="{
                  'bg-gray-lp-1000': item.isPurchased
                }"
              >
                <tr
                  v-for="(product, index) in item.products"
                  :key="index"
                  class="border-t border-gray-lp-200"
                >
                  <td class="text-left px-3 py-3">
                    <div class="flex items-center gap-2">
                      <img
                        v-if="product.thumbnail"
                        :src="`${product.thumbnail}`"
                        class="w-8 h-8 object-cover rounded-md"
                        :alt="`Product ${product.name}`"
                      />
                      <p class="text-base">
                        {{ product.name }}
                      </p>
                    </div>
                  </td>
                  <td class="text-left px-3 py-3">
                    {{ product.quantity }}
                  </td>
                  <td class="text-left px-3 py-3">
                    {{ formatPriceRP(product.price) }}
                  </td>
                  <td class="text-left px-3 py-3">
                    <span v-if="item.isPurchased">
                      {{ product.actualQuantity }}
                    </span>
                    <div v-else class="flex items-center gap-x-3">
                      <div
                        class="flex max-w-max items-center gap-x-2 rounded-lg border border-gray-lp-2100 px-3 py-2"
                        :class="[
                          {
                            'bg-gray-lp-100':
                              status !== 'ORDPRC' || product.isQuantityUpdated
                          }
                        ]"
                      >
                        <button
                          :class="{
                            'text-red-lp-100': product.actualQuantity,
                            'text-gray-lp-600 cursor-not-allowed':
                              status !== 'ORDPRC' ||
                              !product.actualQuantity ||
                              product.isQuantityUpdated
                          }"
                          @click="onDecrease(product)"
                          :disabled="
                            !product.actualQuantity ||
                              status !== 'ORDPRC' ||
                              product.isQuantityUpdated
                          "
                        >
                          <span class="w-3 pi pi-minus" />
                        </button>

                        <input
                          type="text"
                          v-model="product.actualQuantity"
                          :disabled="
                            status !== 'ORDPRC' || product.isQuantityUpdated
                          "
                          @input="onInputQuantity($event, product)"
                          placeholder="0"
                          class="w-8 outline-none text-center"
                          :class="[
                            {
                              'text-gray-lp-600 cursor-not-allowed':
                                status !== 'ORDPRC' || product.isQuantityUpdated
                            }
                          ]"

                        />
                        <button
                          :class="{
                            'text-red-lp-100': product.actualQuantity,
                            'text-gray-lp-600 cursor-not-allowed':
                              status !== 'ORDPRC' ||
                              product.actualQuantity >= product.quantity ||
                              product.isQuantityUpdated
                          }"
                          @click="onIncrease(product)"
                          :disabled="
                            status !== 'ORDPRC' ||
                              product.actualQuantity >= product.quantity ||
                              product.isQuantityUpdated
                          "
                        >
                          <span class="w-3 pi pi-plus" />
                        </button>
                      </div>

                      <div class="flex items-center gap-x-1.5 relative">
                        <Checkbox
                          class="kulioner-product-stock-empty"
                          :modelValue="
                            product.actualQuantity === 0 && product.stockEmpty
                          "
                          :inputId="`stockEmpty-${index}`"
                          :binary="true"
                          :disabled="
                            status !== 'ORDPRC' || product.isQuantityUpdated
                          "
                          @update:modelValue="
                            onUpdateStockEmpty($event, product)
                          "
                        />
                        <label
                          :for="`stockEmpty-${index}`"
                          class="text-sm text-black-lp-100"
                        >
                          Stok habis
                        </label>
                      </div>
                    </div>
                  </td>
                  <td class="text-right px-3 py-3 font-semibold">
                    {{ formatPriceRP(product.price * product.actualQuantity) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div
            v-if="status === 'ORDPRC' && !item.isPurchased"
            class="flex items-center gap-x-4 justify-end"
          >
            <div class="flex items-center gap-x-1.5 relative">
              <Checkbox
                :model-value="isAllStockEmpty(item)"
                @update:modelValue="onSetAllStockEmpty($event, item, index)"
                inputId="allStockEmpty"
                :binary="true"
              />
              <label for="allStockEmpty" class="text-sm text-black-lp-100 relative">
                Semua stok habis
              </label>
            </div>

            <LpButton
              color="red-lp-100"
              textColor="white"
              title="Update pesanan"
              @click="onOpenUpdateMerchantOrder(item)"
            />
          </div>
        </div>
      </AccordionTab>
    </Accordion>

    <ModalUpdateOrder
      v-model="openDownload"
      :merchantData="selectedMerchant"
      :summaryData="summaryMerchant"
      @close="openDownload = false"
      @action="onDownload"
    />
  </div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import Skeleton from "primevue/skeleton";
import Badge from "primevue/badge";
import {
  KulionerMerchant,
  KulionerOrder,
  KulionerProduct,
  KulionerUpdateMerchantOrderSummary,
  UpdateMerchantOrderRequest
} from "@/domain/entities/Kulioner";
import {
  formatPriceRP,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import Checkbox from "primevue/checkbox";
import ModalUpdateOrder from "./modal-update-order.vue";
import { KulionerController } from "@/app/ui/controllers/KulionerController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import {
  KulionerListRequest,
  KulionerUpdateMerchantOrderRequest
} from "@/data/payload/api/KulionerApiRequest";
import { computeKulionerTotals } from "../utils/totals";
import { generateSingleMerchantReceipt } from "./receipt";

class Props {
  modelValue = prop<KulionerMerchant[]>({
    default: () => [],
    required: true
  });
  merchantData = prop<KulionerMerchant[]>({
    default: () => [],
    required: true
  });
  merchantTransaction = prop<KulionerMerchant[]>({
    default: () => [],
    required: true
  });
  status = prop<string>({
    default: "",
    type: String
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  skeletonCount = prop<number>({
    default: 3,
    type: Number
  });
}

@Options({
  components: {
    Accordion,
    AccordionTab,
    Badge,
    Checkbox,
    ModalUpdateOrder,
    Skeleton
  },
  emits: ["update:modelValue", "update"]
})
export default class CardListKulionerMerchant extends Vue.with(Props) {
  computeKulionerTotals = computeKulionerTotals;
  mounted() {
    const data = this.modelValue.map(
      (merchant) =>
        new KulionerMerchant({
          ...merchant,
          products: merchant.products.map(
            (product) =>
              new KulionerProduct({
                ...product
              })
          )
        })
    );
    this.$emit("update:modelValue", data);
  }

  getBadgeStatus(item: KulionerMerchant): { label: string; severity: string } {
    const { totalActualPieces, totalPieces } = computeKulionerTotals([item]);

    if (!totalActualPieces && item.products.every((e) => e.isQuantityUpdated)) {
      return {
        label: "Stok habis",
        severity: "danger"
      };
    }

    if (
      totalActualPieces < totalPieces &&
      totalActualPieces &&
      item.products.every((e) => e.isQuantityUpdated)
    ) {
      return {
        label: `Sudah dibeli ${totalActualPieces}/${totalPieces}`,
        severity: "warning"
      };
    }
    if (
      totalActualPieces === totalPieces &&
      totalActualPieces &&
      item.products.every((e) => e.isQuantityUpdated)
    ) {
      return {
        label: `Sudah dibeli ${totalActualPieces}/${totalPieces}`,
        severity: "success"
      };
    }

    return {
      label: "Belum dibeli",
      severity: "info"
    };
  }
  isAllStockEmpty(item: KulionerMerchant): boolean {
    return item.products
      .filter((p) => !p.isQuantityUpdated)
      .every((e) => e.actualQuantity === 0 && e.stockEmpty);
  }
  onSetAllStockEmpty(value: boolean, item: KulionerMerchant, index: number) {
    this.modelValue[index] = new KulionerMerchant({
      ...item,
      products: item.products.map((item: KulionerProduct) => {
        if (!item.isQuantityUpdated) {
          return new KulionerProduct({
            ...item,
            actualQuantity: 0,
            totalPrice: 0,
            stockEmpty: true
          });
        }
        return item;
      })
    });
    this.$emit("update:modelValue", this.modelValue);
  }

  formatPriceRP = formatPriceRP;

  onDecrease(item: KulionerProduct) {
    if (item.actualQuantity) {
      item.actualQuantity -= 1;
      item.totalPrice = item.actualQuantity * item.price;

      this.$emit("update:modelValue", this.modelValue);
    }

    if (!item.actualQuantity) {
      item.stockEmpty = true;
    }
  }

  onInputQuantity(event: Event, item: KulionerProduct) {
    const value = Number((event.target as HTMLInputElement).value) || 0;

    item.actualQuantity = value > item.quantity ? item.quantity : value < 0 ? 0 : value;
    item.totalPrice = item.actualQuantity * item.price;

    if (!item.actualQuantity) {
      item.stockEmpty = true;
    }
    
    this.$emit("update:modelValue", this.modelValue);
  }

  onIncrease(item: KulionerProduct) {
    if (item.actualQuantity < item.quantity) {
      item.actualQuantity += 1;
      item.totalPrice = item.actualQuantity * item.price;

      this.$emit("update:modelValue", this.modelValue);
    }
  }

  openDownload = false;
  selectedMerchant = new KulionerMerchant();
  summaryMerchant = new KulionerUpdateMerchantOrderSummary();

  get cycleIds() {
    return (
      KulionerController.cycles.find((cycle) => {
        return cycle.cutOffTime === (this.$route.params.id as string);
      })?.id || KulionerController.cycles[0].id
    );
  }

  mappingSummaryUpdateData(item: KulionerMerchant) {
    const productsWithDiff = item.products.map((p) => ({
      ...p,
      diffQuantity: p.quantity - p.actualQuantity
    }));
    this.summaryMerchant = new KulionerUpdateMerchantOrderSummary({
      mustBuy: productsWithDiff.reduce((sum, p) => sum + p.quantity, 0),
      wasBuy: productsWithDiff.reduce((sum, p) => sum + p.actualQuantity, 0),
      notBuy: productsWithDiff.reduce((sum, p) => sum + p.diffQuantity, 0)
    });
  }
  onOpenUpdateMerchantOrder(item: KulionerMerchant) {
    this.selectedMerchant = item;
    this.mappingSummaryUpdateData(item);
    this.openDownload = true;
  }
  async onDownload() {
    try {
      this.openDownload = false;
      MainAppController.showLoading();
      await KulionerController.updateMerchantOrder(
        new KulionerUpdateMerchantOrderRequest({
          cycleId: this.cycleIds,
          merchantId: this.selectedMerchant.id,
          products: this.selectedMerchant.products
            .filter((p) => !p.isQuantityUpdated)
            .map(
              (item) =>
                new UpdateMerchantOrderRequest({
                  id: item.id,
                  quantity: item.actualQuantity
                })
            )
        })
      );
      this.$emit("update");
      this.openDownload = false;
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Update pesanan gagal!", this.onDownload)
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  onUpdateStockEmpty(value: boolean, item: KulionerProduct) {
    if (!value && !item.actualQuantity) return;
    if (value) {
      item.stockEmpty = true;
      item.actualQuantity = 0;
    }
    this.$emit("update:modelValue", this.modelValue);
  }

  async onPrintReceipt(event: Event, item: KulionerMerchant) {
    try {
      MainAppController.showLoading();
      event.stopPropagation();
      await this.$nextTick();
      await KulionerController.getKulionerMerchantList(
        new KulionerListRequest({
          viewAs: "MERCHANT",
          cycleId: this.cycleIds.join(","),
          status: this.status,
        })
      );
      await generateSingleMerchantReceipt(item);
    } catch (error) {
      console.log("error", error);
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal download pesanan", () => this.onPrintReceipt(event, item))
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>

<style>
#accordion-kulioner-merchant .p-accordion-header-link {
  display: flex;
  flex-direction: row-reverse;
  border-top-left-radius: 0.75rem; /* rounded-t-xl */
  border-top-right-radius: 0.75rem;
  background: #ffffff;
  outline: none;
}

/* When expanded */
#accordion-kulioner-merchant .p-accordion-header-link[aria-expanded="true"] {
  border-bottom-left-radius: 0; /* rounded-b-none */
  border-bottom-right-radius: 0;
  transition: all 0.3s ease-in-out;
}

/* When collapsed */
#accordion-kulioner-merchant .p-accordion-header-link[aria-expanded="false"] {
  border-bottom-left-radius: 0.75rem; /* rounded-b-xl */
  border-bottom-right-radius: 0.75rem;
  transition: all 0.3s ease-in-out;
}

/* Remove outline on focus/active */
#accordion-kulioner-merchant .p-accordion-header-link:focus,
#accordion-kulioner-merchant .p-accordion-header-link:active {
  outline: none;
  box-shadow: none; /* PrimeVue adds box-shadow for focus */
}

#accordion-kulioner-merchant .p-accordion-content {
  border-bottom-left-radius: 0.75rem; /* rounded-b-xl */
  border-bottom-right-radius: 0.75rem;
}

#accordion-kulioner-merchant .pi-chevron-down:before,
#accordion-kulioner-merchant .pi-chevron-right:before {
  color: var(--red-lp-100, #ed1c24);
}

#accordion-kulioner-merchant .pi-chevron-right {
  transition: transform 0.2s ease-in-out;
  transform: rotate(90deg);
}

#accordion-kulioner-merchant .pi-chevron-down {
  transition: transform 0.2s ease-in-out;
  transform: rotate(-180deg);
}

/* Badge variants */
#merchant-badge.p-badge.p-badge-success {
  font-family: var(--font-montserrat, Montserrat, sans-serif);
  font-weight: 500;
  color: var(--green-lp-400, #1b9e5a);
  background: var(--green-lp-300, #d2f4e4);
}

#merchant-badge.p-badge.p-badge-info {
  font-family: var(--font-montserrat, Montserrat, sans-serif);
  font-weight: 500;
  color: var(--black-lp-300, #4b5563);
  background: var(--gray-lp-200, #f3f4f6);
}

#merchant-badge.p-badge.p-badge-warning {
  font-family: var(--font-montserrat, Montserrat, sans-serif);
  font-weight: 500;
  background-color: #fff7d5;
  color: var(--yellow-lp-100, #d97706);
}

#merchant-badge.p-badge.p-badge-danger {
  font-family: var(--font-montserrat, Montserrat, sans-serif);
  font-weight: 500;
  color: var(--red-lp-100, #ed1c24);
  background: var(--red-lp-600, #ffe2e2);
}

.kulioner-product-stock-empty.p-checkbox.p-component.p-checkbox-disabled {
  @apply bg-gray-lp-200 border-gray-lp-400;
  
  border-color: #E0E0E0 !important;
}

</style>
