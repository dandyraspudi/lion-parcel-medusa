<template>
  <PageDetailLazyLoad v-if="isLoading === true" :onBack="goBack" />
  <div v-else class="h-full overflow-y-auto">
    <div
      class="py-4 flex flex-row justify-start items-center border-b border-gray-lp-400"
    >
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="back"
      />
      <div class="font-semibold text-20px mr-4 text-black-lp-200">
        {{ dataDetail.name }}
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchBalanceData"
    />
    <div v-else class="flex flex-row py-6 h-full">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">ID Limit Rules</div>
          <div class="my-2 text-black-lp-300">{{ dataDetail.id }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Nama Limit Rules</div>
          <div class="my-2 text-black-lp-300 capitalize">
            {{ dataDetail.name }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Deskripsi</div>
          <div class="my-2 text-black-lp-300 w-3/4 break-words">
            {{ dataDetail.description }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Applied to</div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ dataDetail.appliedTo }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Min. Balance Saldo</div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ minBalance }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Batas Limit</div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ limit }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Min. Withdraw Amount
          </div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ minWithdrawAmount }}
          </div>
        </div>


        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Min. Balance Saldo (RM)</div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ minBalanceMY }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Batas Limit (RM)</div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ limitMY }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Min. Withdraw Amount (RM)
          </div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ minWithdrawAmountMY }}
          </div>
        </div>


        <div v-if="dataDetail.appliedTo === 'Pos'" class="py-3">
          <div class="font-semibold text-black-lp-300">
            COD Delivery Partner
          </div>
          <div class="my-2 text-black-lp-300 w-3/4">
            {{ dataDetail.isCodDelivery ? "Yes" : "No" }}
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Status Limit Rules</div>
          <div class="my-1 text-black-lp-300">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'bg-green-lp-300'
                      : 'bg-red-lp-600'
                  } ${
                    dataDetail.status.toLowerCase() === 'active'
                      ? 'text-green-lp-200'
                      : 'text-red-lp-500'
                  }`
                "
              >
                <span class="capitalize">
                  {{ dataDetail.status.toLowerCase() }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="my-1 text-black-lp-300">{{ createdAt }}</div>
          <div class="text-gray-lp-500">{{ createdBy }}</div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="my-1 text-black-lp-300">{{ updateAt }}</div>
          <div class="text-gray-lp-500">{{ updateBy }}</div>
        </div>
        <div class="py-3 inline-flex">
          <button-fill
            v-if="isEditAble"
            @click="() => goEdit(id)"
            title="Edit"
            class="px-8 bg-red-lp-300"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { BalanceLimitController } from "@/app/ui/controllers/BalanceLimitController";
import {
  checkRolePermission,
  formatDate,
  formatPriceIDR,
  formatPriceRM
} from "@/app/infrastructures/misc/Utils";
import { FINANCE_BALANCE_LIMIT } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {}
})
export default class Detail extends Vue {
  async created() {
    this.fetchBalanceData();
  }

  //Loading
  get isLoading() {
    return BalanceLimitController.isLoadingDetail;
  }

  get id() {
    return this.$route.params.id;
  }

  get isEditAble() {
    return checkRolePermission(FINANCE_BALANCE_LIMIT.EDIT);
  }

  fetchBalanceData() {
    this.getDetailBalanceData(this.$route.params.id);
  }

  getDetailBalanceData(id: any) {
    return BalanceLimitController.getBalanceDetail({ id });
  }

  //Error
  get isError() {
    return BalanceLimitController.isError;
  }

  //Error Cause
  get errorCause() {
    return BalanceLimitController.errorCause;
  }

  createdAt = "";
  createdBy = "";
  updateAt = "";
  updateBy = "";

  limit = "";
  minBalance = "";
  minWithdrawAmount = "";

  limitMY = "";
  minBalanceMY = "";
  minWithdrawAmountMY = "";

  get dataDetail() {
    const detail = BalanceLimitController.balanceDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updatedAt === "0001-01-01T00:00:00Z" || detail.updatedAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updateBy = detail.updatedBy;
    this.limit = formatPriceIDR(detail.limit);
    this.minBalance = formatPriceIDR(detail.minBalance);
    this.minWithdrawAmount = formatPriceIDR(detail.minimumWithdrawAmount);

    this.limitMY = formatPriceRM(detail.limitMY);
    this.minBalanceMY = formatPriceRM(detail.minBalanceMY);
    this.minWithdrawAmountMY = formatPriceRM(detail.minimumWithdrawAmountMY);
    return detail;
  }

  goBack() {
    this.$router.push(`/finance/balance-limit`);
  }

  item = {
    status: "active"
  };

  // to Edit page
  goEdit(id: string) {
    this.$router.push(`/finance/balance-limit/${id}/edit`);
  }
}
</script>
