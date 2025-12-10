<template>
  <DetailLayout
    :onBack="goBack"
    :loading="isLoading"
    title="Edit Configurable Price"
    full-page
    :vertical-separator="false"
  >
    <template #top-right>
      <div>
        <div class="inline-flex" v-if="isValidated">
          <button-fill
            @click="onOpenModalConfirmation"
            title="Simpan"
            class="px-8 bg-red-lp-300"
          />
        </div>
        <div class="inline-flex" v-else>
          <button
            class="cursor-not-allowed text-white bg-gray-lp-600 px-8 text-12px xxl:text-14px py-2 xxl:py-3 font-bold rounded-md focus:outline-none"
          >
            Simpan
          </button>
        </div>
      </div>
    </template>
    <template #data>
      <div class="px-6 w-6/12">
        <DataWrapper label="Nama Harga">
          <lp-input disabled v-model="dataDetail.configurablePriceName" />
        </DataWrapper>
      </div>
      <hr />
      <div class="px-6 w-full">
        <div
          class="flex flex-no-wrap font-semibold text-12px xxl:text-14px mb-6 pr-4"
        >
          <div class="w-40">
            Status Terakhir
          </div>
          <div class="w-32">
            Jumlah Refund
          </div>
          <div class="w-24 mr-3">Refund<br />Penalty (%)</div>
          <div class="w-48">
            Perhitungan
          </div>
          <div class="w-32">Refund<br />Asuransi (%)</div>
          <div class="w-48">
            Pengecualian Kota Asal
          </div>
        </div>
        <div
          v-for="(configRefund, index) in dataDetail.configurableRefund"
          :key="index"
          class="flex flex-no-wrap items-center border-t py-3"
          :class="[{ 'px-2': !configRefund.refundRemarks }]"
        >
          <div class="flex flex-col">
            <div
              v-if="!!configRefund.refundRemarks"
              class="w-full bg-gray-lp-1000 p-3 mb-6"
            >
              {{ configRefund.refundSttLastStatus }}
            </div>
            <div
              v-for="(childConfig, i) of configRefund.remarks"
              :key="`child-${i}`"
              class="flex flex-row items-center"
              :class="[
                { 'px-2': childConfig.refundRemarks },
                {
                  'config-child':
                    configRefund.remarks.length > 1 &&
                    i == configRefund.remarks.length - 1
                }
              ]"
            >
              <div class="w-40">
                {{
                  childConfig.refundRemarks ?? childConfig.refundSttLastStatus
                }}
              </div>
              <div class="w-24 mr-8">
                <lp-input
                  :format="formatFloat"
                  v-model="childConfig.refundAmount"
                  :error="
                    errorRefundAmount[
                      configRefund.remarks.length === 1 ? index : i
                    ]
                  "
                  @change="
                    event =>
                      validateRefundAmount(
                        event,
                        configRefund.remarks.length === 1 ? index : i
                      )
                  "
                  placeholder="e.g 20"
                  min="0"
                  max="100"
                  suffix="%"
                  :error-icon="false"
                />
              </div>
              <div class="w-24 mr-3">
                {{ calculateRefundPenalty(childConfig.refundAmount) }}
              </div>
              <div class="w-48">
                {{ refundQuantifierParser(childConfig.refundQuantifier) }}
              </div>
              <div class="w-32">
                {{ childConfig.refundAmountInsurance }}
              </div>
              <div class="w-64">
                <city-exclude
                  v-model="childConfig.refundOriginCityExcludeDetail"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr />
      <div class="px-6 w-6/12 pb-6">
        <div class="font-semibold text-black-lp-300">
          Status Harga
        </div>
        <div class="my-1 text-gray-lp-500 max-w-md">
          Klik tombol dibawah untuk mengaktifkan pengaturan harga.
        </div>
        <div
          class="flex flex-row pt-3 text-12px xxl:text-14px items-center text-black-lp-300"
        >
          <div
            @click="() => onOpenStatus()"
            :class="
              `toggle-switch inline-block cursor-pointer ${
                isStatusActive
                  ? 'toggle-active bg-red-lp-100'
                  : 'bg-gray-lp-200'
              }`
            "
          >
            <div class="toggle-knob bg-white inline-block"></div>
          </div>
          <div class="ml-4">
            {{ isStatusActive ? "Aktif" : "Tidak Aktif" }}
          </div>
        </div>
      </div>
    </template>
  </DetailLayout>

  <!-- Modal Confirmation status -->
  <Modal
    v-show="openStatus"
    :on-close="onCloseStatus"
    :on-submit="changeStatus"
    :title="contentOpenStatus.title"
    :message="contentOpenStatus.message"
    :image="contentOpenStatus.image"
    :textSuccess="contentOpenStatus.button"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :on-submit="onCloseSuccess"
    title="Perubahan Berhasil Disimpan !"
    :message="
      `Detail Harga “${dataDetail.configurablePriceName}” berhasil diubah.`
    "
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :on-submit="handlerClose"
    :on-close="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openModalConfirmation"
    :on-submit="onEdit"
    :on-close="onCloseModalConfirmation"
    title="Konfirmasi Perubahan"
    :message="
      `Anda yakin ingin menyimpan perubahan detail Harga “${dataDetail.configurablePriceName}” ?`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import CityExclude from "@/app/ui/components/city-exclude/index.vue";
import { RefundConfigurationController } from "@/app/ui/controllers/RefundConfigurationController";
import { ConfigurableRefund } from "@/domain/entities/RefundConfiguration";

@Options({
  components: {
    DetailLayout,
    CityExclude
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      this.handleOpenSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  mounted() {
    this.fetchDetail();
  }

  get dataDetail() {
    return RefundConfigurationController.refundConfigurationDetail;
  }
  get isStatusActive() {
    return this.dataDetail.configurablePriceStatus.toLowerCase() === "active";
  }
  refundQuantifierParser(val: string) {
    return val
      .split(",")
      .map(item => {
        if (item === "base_rate") return "Base Tariff";
        if (item === "shipping_surcharge") return "Surcharge";
        return item;
      })
      .join(" + ");
  }
  calculateRefundPenalty(refundAmount: any) {
    return (
      100 - Number(refundAmount.toString().replace(",", "."))
    ).toLocaleString("id");
  }

  async onEdit() {
    // to do logic on edit
    const configRefund: ConfigurableRefund[] = [];
    this.dataDetail.configurableRefund.forEach(item => {
      item.remarks.forEach(child => {
        configRefund.push(child);
      });
    });

    this.onCloseModalConfirmation();
    const resp = await RefundConfigurationController.onEditRefundConfiguration({
      configPriceId: this.dataDetail.configurablePriceId,
      configPriceStatus: this.dataDetail.configurablePriceStatus,
      configPriceDescription: this.dataDetail.configurablePriceDescription,
      configurableRefund: configRefund
    });
    this.handleOpenSuccess(resp.success);
  }
  get isValidated() {
    for (const configRefund of this.dataDetail.configurableRefund) {
      for (const childConfigRefund of configRefund.remarks) {
        if (childConfigRefund.refundOriginCityExcludeDetail.length === 0) {
          return false;
        }
        if (
          childConfigRefund.refundOriginCityExcludeDetail.find(
            (item: any) => item.code === "-" || item.code === ""
          )
        ) {
          return childConfigRefund.refundOriginCityExcludeDetail.length > 1;
        }
      }
    }
    return !this.errorRefundAmount.includes(true);
  }

  openSuccess = false;
  handleOpenSuccess(value: boolean) {
    this.openSuccess = value;
  }
  onCloseSuccess() {
    this.goBack();
  }
  goBack() {
    this.$router.push(
      `/tarif/configurable-price/refund-config/${this.$route.params.id}`
    );
  }

  // Save data
  openModalConfirmation = false;
  onOpenModalConfirmation() {
    this.openModalConfirmation = true;
  }
  onCloseModalConfirmation() {
    this.openModalConfirmation = false;
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }
  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  // Toggle Status
  openStatus = false;
  onOpenStatus() {
    this.openStatus = true;
  }
  onCloseStatus() {
    this.openStatus = false;
  }
  changeStatus() {
    this.onCloseStatus();
    if (this.isStatusActive) {
      this.dataDetail.configurablePriceStatus = "inactive";
    } else {
      this.dataDetail.configurablePriceStatus = "active";
    }
  }
  get contentOpenStatus() {
    if (this.isStatusActive) {
      return {
        title: "Konfirmasi Penonaktifan",
        message: `Anda yakin ingin menonaktifkan Harga “${this.dataDetail.configurablePriceName}” ?`,
        button: "Non-aktifkan",
        image: "warning"
      };
    }
    return {
      title: "Konfirmasi Pengaktifan",
      message: `Anda yakin ingin mengaktifkan Harga “${this.dataDetail.configurablePriceName}” ?`,
      button: "Aktif",
      image: "are-you-sure"
    };
  }

  get id(): any {
    return this.$route.params.id;
  }

  fetchDetail() {
    RefundConfigurationController.getDetailData(this.id);
  }
  get isLoading() {
    return RefundConfigurationController.isLoading;
  }

  formatFloat(value: string) {
    return value
      .replace(/[^0-9.,]/, "")
      .replace(/\./g, ",")
      .replace(/,,/g, ",")
      .replace(/,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
  }
  errorRefundAmount: Array<boolean> = [];
  validateRefundAmount(value: string, index: number) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0 || value === "") {
      this.errorRefundAmount[index] = true;
      return;
    }
    this.errorRefundAmount[index] = Number(value) > 100;
  }
}
</script>

<style scoped>
.textarea-address {
  @apply pt-4 pl-4 pr-3 rounded border border-gray-lp-400 my-1.5;
}

.textarea-address:focus-within {
  @apply outline-none shadow;
}

.textarea-inside {
  min-height: 80px;
  max-height: 100%;
}

/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}

::v-deep .config-child:has(.select) {
  margin-bottom: 50px;
}
</style>
