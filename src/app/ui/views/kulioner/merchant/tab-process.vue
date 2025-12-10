<template>
  <div class="p-2.5" v-if="isLoadingMerchants">
    <!-- tab process skeleton -->
    <div
      class="flex gap-4 p-3 bg-white rounded-tr-xl rounded-tl-xl"
      aria-label="Proses Pengolahan"
    >
      <router-link
        v-for="tab in tabs"
        :key="tab.routeName"
        :to="{
          name: tab.routeName,
          params: { id: $route.params.id },
          query: $route.query
        }"
      >
        <Skeleton width="158px" height="32px" />
      </router-link>
    </div>

    <!-- summary card skeleton -->
    <div class="px-2.5 bg-white rounded-bl-xl rounded-br-xl pb-3">
      <div
        class="bg-white border-t border-gray-lp-2100 flex flex-row gap-3 items-center pt-3"
      >
        <Skeleton width="100%" height="64px" />
        <Skeleton width="100%" height="64px" />
        <Skeleton width="100%" height="64px" />
        <Skeleton width="100%" height="64px" />
      </div>
    </div>

    <!-- merchant skeleton -->
    <div
      class="flex-1 min-h-0 overflow-y-auto pb-4"
      :class="[{ 'pb-16': status === 'ORDPRC' && merchants.length }]"
    >
      <CardListKulionerMerchant
        v-model="merchants"
        :status="status"
        :loading="isLoadingMerchants"
        :skeletonCount="5"
      />
    </div>
  </div>
  <template v-else>
    <div class="flex flex-col h-full p-2.5">
      <!-- tab process -->
      <div
        class="flex gap-4 p-3 bg-white rounded-tr-xl rounded-tl-xl"
        aria-label="Proses Pengolahan"
      >
        <router-link
          v-for="tab in tabs"
          :key="tab.count"
          :to="{
            name: tab.routeName,
            params: { id: $route.params.id }
          }"
          v-slot="{ isActive }"
        >
          <button
            class="text-gray-lp-300 text-xs font-semibold border-gray-lp-1400 py-2 align-middle rounded-lg border bg-white"
            :class="[
              { 'text-red-lp-100 bg-red-lp-50': isActive },
              { 'border-pink-lp-300': isActive }
            ]"
            style="width: 158px;"
          >
            {{ tab.label }}
            <span v-if="tab.count !== undefined" class="ml-1 text-xs">
              ({{ tab.count }})
            </span>
          </button>
        </router-link>
      </div>
      <div class="px-2.5 bg-white rounded-bl-xl rounded-br-xl pb-3">
        <div
          class="bg-white border-t border-gray-lp-2100 flex flex-row gap-3 items-center"
        >
          <SummaryCard
            variant="value"
            label="Total transaksi"
            icon="currency-rp"
            :value="totalTransactionCompleted"
            linearClass="linear-green"
            iconColor="text-green-lp-400"
          />
          <SummaryCard
            variant="progress"
            label="Total merchant"
            icon="kulioner-merchant"
            :completed="totalMerchantCompleted"
            :total="totalMerchant"
          />
          <SummaryCard
            variant="progress"
            label="Total produk"
            icon="kulioner-product"
            :completed="totalProductCompleted"
            :total="totalProduct"
          />
          <SummaryCard
            variant="progress"
            label="Total item"
            icon="kulioner-item"
            :completed="totalActualPieces"
            :total="totalPieces"
          />
        </div>
      </div>
      <div
        class="flex-1 min-h-0 overflow-y-auto pb-4"
        :class="[{ 'pb-16': !!merchants.length }]"
        v-if="merchants.length"
      >
        <CardListKulionerMerchant
          v-model="merchants"
          :merchantData="merchantsOld"
          :merchantTransaction="merchantsTransaction"
          :status="status"
          @update:modelValue="updateModelValue"
          @update="getOrderList"
        />
      </div>
      <EmptyState
        v-else
        class="bg-white mt-2 h-full rounded-xl"
        icon="noData_empty"
        customHeaderMessage="Belum ada pesanan"
        customMessage="Jika sudah ada pesanan, maka akan muncul di sini secara otomatis."
      />
    </div>
  </template>
  <Transition name="kulioner-footer">
    <FooterListKulioner
      v-if="merchants.length"
      :status="status"
      :merchantData="merchants"
      :selected="eligibleOrderIds"
      :shipmentIds="eligibleOrderIds.map((item) => item.orderShipmentId)"
      :canBeProcessed="canBeProcessed"
      @refetch="getOrderList"
      @close="getOrderList"
      @onSuccesOrder="getOrderList"
      isMerchant
    />
  </Transition>
</template>
<script lang="ts">
import { KulionerController } from "@/app/ui/controllers/KulionerController";
import { KulionerListRequest } from "@/data/payload/api/KulionerApiRequest";
import { Options, Vue } from "vue-class-component";
import { KulionerMerchant, KulionerOrder } from "@/domain/entities/Kulioner";
import CardListKulionerMerchant from "../components/card-list-kulioner-merchant.vue";
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";
import ModalProcessOrder from "../components/modal-process-order.vue";
import FooterListKulioner from "../components/FooterListKulioner.vue";
import SummaryCard from "../components/summary-card.vue";
import { computeKulionerTotals } from "@/app/ui/views/kulioner/utils/totals";

interface Tab {
  label: string;
  count: number;
  routeName: string;
  status: string;
}

@Options({
  components: {
    CardListKulionerMerchant,
    ModalProcessOrder,
    FooterListKulioner,
    SummaryCard,
  }
})
export default class MerchantTabProcess extends Vue {
  isLoadingMerchants = true;
  merchantsOld: KulionerMerchant[] = [];
  merchantsTransaction: KulionerMerchant[] = [];
  merchants: KulionerMerchant[] = [];
  orderIds: KulionerOrder[] = [];
  eligibleOrderIds: KulionerOrder[] = [];
  canBeProcessed = false;

  mounted() {
    this.getOrderList();
  }

  tabs: Tab[] = [
    {
      label: "Diproses",
      count: 0,
      routeName: "kulioner-merchant-tab-cycle-processed",
      status: "ORDPRC"
    },
    {
      label: "Belum diproses",
      count: 0,
      routeName: "kulioner-merchant-tab-cycle-unprocessed",
      status: "ORDWTC"
    }
  ];

  isActiveCycle(name: string) {
    return String(this.$route.name) === String(name);
  }

  get cycleIds() {
    return KulionerController.cycles
      .find((cycle) => {
        return cycle.cutOffTime === (this.$route.params.id as string);
      })
      ?.id.join(",");
  }

  get totalMerchantCompleted() {
    return this.computedTotals.totalMerchantCompleted;
  }

  get totalMerchant() {
    return this.computedTotals.totalMerchant;
  }

  get totalProduct() {
    return this.computedTotals.totalProduct;
  }

  get totalProductCompleted() {
    return this.computedTotals.totalProductCompleted;
  }

  get totalPieces() {
    return this.computedTotals.totalPieces;
  }

  get totalActualPieces() {
    return this.computedTotals.totalActualPieces;
  }

  // price multiple by quantity
  get totalTransaction() {
    return formatPriceRP(this.computedTotals.totalTransaction);
  }

  // price multiply by actual quantity
  get totalTransactionCompleted() {
    return formatPriceRP(
      computeKulionerTotals(this.merchantsTransaction).totalTransactionCompleted
    );
  }

  // Aggregate totals once for re-use across getters
  get computedTotals() {
    return computeKulionerTotals(this.merchantsOld);
  }

  get status() {
    return (this.$route.name as string).includes("unprocessed")
      ? "ORDWTC"
      : "ORDPRC";
  }

  async getOrderList() {
    await this.$nextTick();
    try {
      this.isLoadingMerchants = true;
      await this.getOrderSummary();
      const resp = await KulionerController.getKulionerMerchantList(
        new KulionerListRequest({
          viewAs: "MERCHANT",
          cycleId: this.cycleIds,
          status: this.status
        })
      );
      this.merchants = resp.data.orders.map((merchant) => {
        return new KulionerMerchant({
          ...merchant,
          products: merchant.products
            .sort((a, b) => (a === b ? -1 : 1))
            .map((product) => ({
              ...product,
              actualQuantity: product.isQuantityUpdated
                ? product.actualQuantity
                : product.quantity
            }))
        });
      });
      this.merchantsTransaction = this.merchants;
      this.merchantsOld = resp.data.orders;
      this.orderIds = resp.data.orderIds.map(
        (id) =>
          new KulionerOrder({
            orderShipmentId: id
          })
      );
      this.eligibleOrderIds = resp.data.eligibleOrderIds.map(
        (id) =>
          new KulionerOrder({
            orderShipmentId: id
          })
      );
      this.canBeProcessed = resp.data.canBeProcessed;
    } catch (error) {
      console.error("Error fetching order list:", error);
    } finally {
      this.isLoadingMerchants = false;
    }
  }

  async getOrderSummary() {
    const resp = await KulionerController.getListSummaryStatus(
      new KulionerListRequest({
        viewAs: "MERCHANT",
        cycleId: this.cycleIds
      })
    );
    this.tabs = this.tabs.map((tab) => {
      return {
        ...tab,
        count: resp[tab.status] || 0
      };
    });
  }

  updateModelValue(data: KulionerMerchant[]) {
    this.merchants = data;
  }
}
</script>
<style scoped>
.linear-green {
  background: linear-gradient(90deg, #d2ffef 0%, #ffffff 100%);
  border: 1px solid rgba(192, 235, 207, 1);
}

.linear-red {
  background: linear-gradient(90deg, #ffc3c5 0%, #ffffff 100%);
  border: 1px solid rgba(255, 209, 209, 1);
}
</style>
