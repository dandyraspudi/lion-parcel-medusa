<template>
  <div
    v-if="modelValue"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50 overflow-hidden"
  >
    <div
      class="relative bg-white text-gray-lp-300 max-w-full flex-col flex rounded-lg"
      style="max-height: 85vh"
    >
      <div class="flex flex-no-wrap h-full overflow-scroll">
        <div style="width: 940px" class="relative p-4 space-y-4">
          <div
            class="flex flex-row items-center justify-between border-b-2 sticky top-0 bg-white z-10 pb-2"
          >
            <div class="text-20px">
              Harus disetor
              <span class="font-bold">
                - {{ detailDataCourier.courierName }}
              </span>
            </div>
            <Icons name="close" class="w-5 cursor-pointer" @click="close" />
          </div>

          <div
            v-for="item in detailCourierPendingApproval"
            :key="item.dateGroup"
            class="rounded-2xl border border-gray-lp-1400 p-4 flex flex-row justify-between items-center"
          >
            <div class="text-black-lp-300 text-base font-semibold">
              {{ $moment(item.dateGroup).format("DD MMMM YYYY") }}
            </div>
            <div class="flex flex-row items-center space-x-6">
              <div
                class="text-red-lp-100 text-xl font-bold flex flex-row items-center space-x-2"
              >
                <span v-if="item.codAmount">
                  {{ formatPriceRp(item.codAmount) }}
                </span>

                <span v-if="item.codAmount && item.sttAmount">&</span>

                <template v-if="item.sttAmount">
                  <span>
                    {{ formatPriceWithoutCurrency(item.sttAmount) }} STT
                  </span>
                  <span class="text-base font-normal">
                    ({{ formatPriceWithoutCurrency(item.sttPieces) }} koli)
                  </span>
                </template>
              </div>
              <LpButton
                title="Setor harian"
                textColor="white"
                @click="() => postCourierDailyDeposit(item)"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import { Options, prop, Vue } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import { CodReconcileController } from "@/app/ui/controllers/CodReconcileController";
import {
  CourierDetailPendingReconcile,
  CourierDetailApiRequest,
} from "@/domain/entities/CodReconcile";
import { formatPriceWithoutCurrency } from "@/app/infrastructures/misc/Utils";
import { getHubData } from "@/app/infrastructures/misc/Cookies";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
  });
  detailDataCourier = prop<any>({
    default: null,
  });
  filterDate = prop<string>({
    default: "",
    type: String,
  });
}

@Options({
  emits: ["update:modelValue", "deposit", "close"],
})
export default class PopupSetorHarianKurir extends Vue.with(Props) {
  mounted() {
    this.getDetailCourier();
  }

  changeValue() {
    this.$emit("update:modelValue", false);
  }

  close() {
    this.changeValue();
    this.$emit("close", false);
  }

  formatPriceRp(value: number) {
    return formatPriceRP(value);
  }

  formatPriceWithoutCurrency(value: number) {
    return formatPriceWithoutCurrency(value);
  }

  detailCourierPendingApproval: CourierDetailPendingReconcile[] = [];
  async getDetailCourier() {
    try {
      MainAppController.showLoading();
      this.detailCourierPendingApproval = await CodReconcileController.getDetailCourierPendingReconcile({
      params: new CourierDetailApiRequest({
        filterDate: this.$moment(this.filterDate).format("YYYY-MM-DD"),
        driverPhone: String( this.detailDataCourier.courierPhone).replace(/^\+/, "")
      }),
      version: "v3",
      });
      this.detailCourierPendingApproval.sort((a, b) => {
        return (
          new Date(a.dateGroup).getTime() - new Date(b.dateGroup).getTime()
        );
      });
    } catch (error) {
      const message = (error as any)?.response?.data?.message;
      MainAppController.showErrorMessage(
        typeof message === "string"
          ? new ErrorMessageEntities({
              title: "Gagal Mengambil Detail Kurir",
              message,
            })
          : parsingErrorResponse(error)
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  postCourierDailyDeposit(data: CourierDetailPendingReconcile) {
    this.$emit("deposit", data);
    this.changeValue();
  }
}
</script>
