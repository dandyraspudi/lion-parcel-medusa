<template>
  <PageDetailLazyLoad v-if="isLoading === true" :onBack="goBack" />
  <div v-else class="h-full overflow-y-auto">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="goBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Limit Rules
        </div>
      </div>
      <div class="inline-flex">
        <button-fill
          v-if="!isError"
          title="Simpan"
          @click="onOpenSave"
          class="px-8 bg-red-lp-300"
        />
      </div>
    </div>
    <ErrorMessage
      v-if="isError"
      :errorType="errorCause"
      :onTryAgain="fetchBalanceData"
    />
    <div v-else class="flex flex-row h-screen py-6">
      <div class="w-2/3 px-4 text-12px xxl:text-14px overflow-y-auto">
        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full mr-4">
            <div class="font-semibold text-black-lp-300">Nama Limit Rules</div>
            <input
              type="text"
              :placeholder="dataDetail.name"
              :class="
                `py-2 xxl:py-3 px-4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
        </div>

        <div class="flex flex-row w-3/4">
          <div class="py-3 w-full mr-4">
            <div
              class="font-semibold text-black-lp-300 flex flex-row space-x-2"
            >
              <p>Deskripsi</p>
              <p class="text-gray-500">(Optional)</p>
            </div>
            <div class="inline-block relative w-full">
              <textarea
                v-model="dataDetail.description"
                @input="e => inputDescription(e.target.value)"
                cols="70"
                rows="7"
                maxlength="1000"
                placeholder="Tulis deskripsi balance limit rule disini"
                :class="
                  `focus:border-red-lp-100
            py-1.5 xxl:py-3 px-4 rounded border focus:outline-none focus:shadow my-1
            text-black-lp-300 w-full ${isDisabled && 'bg-white'}`
                "
              />
              <div
                class="pointer-events-none absolute inset-y-0 right-0 flex items-end px-2 py-4 text-gray-700"
              >
                <p class="text-12px text-gray-lp-500">
                  {{ dataDetail.description.length }}/1000
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div
              class="font-semibold text-black-lp-300 flex-row flex space-x-2"
            >
              <p>Applied to</p>
              <img
                @mouseenter="openTooltip"
                @mouseleave="closeTooltip"
                :src="
                  isOpenTooltip
                    ? require('@/app/ui/assets/svg/info-red.svg')
                    : require('@/app/ui/assets/svg/info.svg')
                "
                alt=""
              />
            </div>
            <Tooltip
              v-if="isOpenTooltip"
              title="Applied to"
              message="Apabila salah satu account type sudah memiliki balance limit rules & statusnya aktif, account type tsb tidak dapat dipilih lagi saat pembuatan limit rules"
              footer=""
              :isArrowBottom="true"
              style="width: 300px; margin-left: 300px; margin-top: -150px"
            />
            <div class="inline-block relative w-full">
              <input
                type="text"
                :placeholder="dataDetail.appliedTo"
                :class="
                  `focus:border-red-lp-100
            py-2 my-1.5 xxl:py-3 px-4 rounded border focus:outline-none focus:shadow
            text-black-lp-300 w-full ${isDisabled && 'bg-white'}`
                "
                :disabled="isDisabled"
              />
            </div>
          </div>
        </div>

        <div class="flex flex-row w-3/4">
          <DataWrapper label="Min. Balance Saldo" class="w-6/12 pr-6">
            <lp-input
              prefix="IDR"
              v-model="minBalance"
              :format="formatRupiah"
              @keydown.space.prevent
              placeholder="100,000,000"
              maxLength="15"
            />
          </DataWrapper>
          <DataWrapper label="Min. Balance Saldo (RM)" class="w-6/12 pr-12">
            <lp-input
              prefix="RM"
              v-model="minBalanceMY"
              :format="formatRinggit"
              @keydown.space.prevent
              placeholder="100,000,000"
              maxLength="15"
            />
          </DataWrapper>
        </div>

        <div
          v-if="dataDetail.appliedTo === 'Pos'"
          class="flex flex-row w-3/4 py-3 relative"
        >
          <CheckboxV2
            label="COD Delivery Partner"
            hint="(Opsional)"
            :textSize="14"
            keyName="CODDeliveryPartnerAdd"
            :value="dataDetail.isCodDelivery"
            @update:value="onCheckedCODDeliveryPartner"
          />
        </div>

        <div class="flex flex-row w-3/4">
          <div class="py-3 w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300 pb-1.5">
              Batas Limit (IDR)
            </div>
            <Select
              :dataSelect="typeData"
              :onOpenSelect="onOpenTypeSelect"
              :onCloseSelect="onCloseTypeSelect"
              :onChooseSelect="onSelectType"
              :value="typeName"
              :isOpenMenu="typeSelect"
              class="w-full z-10"
            />
          </div>

          <div class="py-3 w-1/2 mr-4">
            <div class="font-semibold text-black-lp-300 pb-1.5">
              Batas Limit (RM)
            </div>
            <Select
              :dataSelect="typeDataMY"
              :onOpenSelect="onOpenTypeSelectMY"
              :onCloseSelect="onCloseTypeSelectMY"
              :onChooseSelect="onSelectTypeMY"
              :value="typeNameMY"
              :isOpenMenu="typeSelectMY"
              class="w-full z-10"
            />
          </div>
        </div>

        <div class="flex flex-row w-3/4">
          <DataWrapper label="Min. Withdraw Amount" class="w-6/12 pr-6">
            <lp-input
              prefix="IDR"
              v-model="minWithdrawAmount"
              :format="formatRupiah"
              @keydown.space.prevent
              placeholder="100,000,000"
              maxLength="15"
            />
          </DataWrapper>
          <DataWrapper label="Min. Withdraw Amount (RM)" class="w-6/12 pr-12">
            <lp-input
              prefix="RM"
              v-model="minWithdrawAmountMY"
              :format="formatRinggit"
              @keydown.space.prevent
              placeholder="100,000,000"
              maxLength="15"
            />
          </DataWrapper>
        </div>

        <div
          class="flex flex-col h-full text-12px border-t border-gray-lp-400 my-6 py-6"
        >
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">
              Status Limit Rules
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </div>
          </div>
          <div
            class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300"
          >
            <div
              @click="() => onOpenRoute()"
              :class="
                `toggle-switch inline-block cursor-pointer ${
                  isRoute() ? 'toggle-active bg-red-lp-100' : 'bg-gray-lp-200'
                }`
              "
            >
              <div class="toggle-knob bg-white inline-block"></div>
            </div>
            <div class="ml-4">
              Limit Rules {{ isRoute() ? "Aktif" : "Tidak Aktif" }}
            </div>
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
                    isRoute() ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${isRoute() ? 'text-green-lp-200' : 'text-red-lp-500'}`
                "
              >
                {{ isRoute() ? "Active" : "Inactive" }}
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
      </div>
    </div>
  </div>

  <!-- Modal Route -->
  <Modal
    v-show="openRoute"
    :onClose="onCloseRoute"
    :onSubmit="changeRoute"
    :title="isRoute() ? 'Non-aktifkan Limit Rules' : 'Aktifkan Limit Rules'"
    :message="
      isRoute()
        ? 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.'
        : 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod'
    "
    image="warning"
    :textSuccess="isRoute() ? 'Non-aktifkan' : 'Aktifkan'"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="openModalSuccess"
    :onSubmit="onCloseModalSuccess"
    title="Perubahan Disimpan"
    :message="`${messageSuccess}`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave()"
    :onSubmit="_onEdit"
    :onClose="onCloseSave"
    title="Konfirmasi Perubahan Detail Limit Rules"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Limit Rules “${dataDetail.name}”`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import router from "@/app/ui/router";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import {
  formatDate,
  formatInputMoney,
  formatPriceWithoutCurrency,
  formatInputMoneyWithDecimal
} from "@/app/infrastructures/misc/Utils";
import { BalanceLimitController } from "@/app/ui/controllers/BalanceLimitController";

@Options({
  components: {
    Input,
    Tooltip
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.openSave() && !this.openModalSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      BalanceLimitController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  created() {
    this.fetchBalanceData();
  }

  goBack() {
    this.$router.back();
  }

  id() {
    return this.$route.params.id;
  }

  item = {
    status: "Active"
  };

  //Loading
  get isLoading() {
    return BalanceLimitController.isLoadingDetail;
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

  limit: any = 0;
  minBalance: any = 0;
  minWithdrawAmount: any = 0;

  limitMY: any = 0;
  minBalanceMY: any = 0;
  minWithdrawAmountMY: any = 0;

  get dataDetail() {
    const detail = BalanceLimitController.balanceDetail;
    this.createdAt = formatDate(detail.createdAt);
    this.createdBy = detail.createdBy;
    this.updateAt =
      detail.updatedAt === "0001-01-01T00:00:00Z" || detail.updatedAt === null
        ? formatDate(detail.createdAt)
        : formatDate(detail.updatedAt);
    this.updateBy = detail.updatedBy;
    this.typeName = detail.limit;
    this.minBalance = formatPriceWithoutCurrency(detail.minBalance);
    this.minWithdrawAmount = formatPriceWithoutCurrency(
      detail.minimumWithdrawAmount
    );

    // ringgit
    this.typeNameMY = detail.limitMY;
    this.minBalanceMY = formatPriceWithoutCurrency(detail.minBalanceMY);
    this.minWithdrawAmountMY = formatPriceWithoutCurrency(
      detail.minimumWithdrawAmountMY
    );
    return detail;
  }

  // batas Limit dropdown
  typeSelect = false;
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  typeName = 0;
  limitValue = this.dataDetail.limit;
  onSelectType(name: string, value: number) {
    this.onCloseTypeSelect();
    this.typeName = value;
    this.limitValue = value;
  }

  typeData = [
    { name: "50.000", value: 50000 },
    { name: "100.000", value: 100000 },
    { name: "200.000", value: 200000 }
  ];

  isDisabled = true;

  // Toggle Route
  openRoute = false;
  setRoute(bool: boolean) {
    this.openRoute = bool;
  }
  onOpenRoute(e: any) {
    this.isRoute()
      ? this.setRoute(true)
      : BalanceLimitController.setRoute(true);
    this.filterInput(e);
  }
  onCloseRoute() {
    this.openRoute = false;
  }
  isRoute() {
    return BalanceLimitController.isRoute;
  }
  changeRoute() {
    BalanceLimitController.setRoute(!this.isRoute());
    this.openRoute = false;
    this.messageSuccess = `Detail Limit Rules "${this.dataDetail.name}" berhasil diubah`;
    this.openSuccess = true;
  }

  get description() {
    return BalanceLimitController.description;
  }

  inputDescription(value: any) {
    BalanceLimitController.setDescription(value);
  }

  setMinBalanceValue(value: any) {
    BalanceLimitController.setMinBalance(value);
  }

  // Modal Success after Save
  get openModalSuccess() {
    return BalanceLimitController.openModalSuccess;
  }
  onCloseModalSuccess() {
    router.push(`/finance/balance-limit/${this.id()}`);
  }

  // Modal Success
  messageSuccess = `Detail Limit Rules "${this.dataDetail.name}" berhasil diubah`;
  openSuccess = false;

  // Save data
  openSave() {
    return BalanceLimitController.openModal;
  }
  onOpenSave() {
    BalanceLimitController.setOpenModal(true);
  }
  onCloseSave() {
    BalanceLimitController.setOpenModal(false);
  }

  _onEdit() {
    this.onCloseSave();
    BalanceLimitController.editBalance({
      limitId: Number(this.id()),
      limitDescription: this.description,
      limitMinBalance: Number(this.minBalance.replace(".", "")),
      limitBorder: this.typeName,
      status: this.isRoute() ? "active" : "inactive",
      limitMinimumWithdrawAmount: Number(
        this.minWithdrawAmount.replace(".", "")
      ),
      isCodDelivery: !!this.dataDetail.isCodDelivery,
      limitMinBalanceMY: Number(this.minBalanceMY.replace(".", "").replace(",", ".")),
      limitBorderMY: this.typeNameMY,
      limitMinimumWithdrawAmountMY: Number(
        this.minWithdrawAmountMY.replace(".", "").replace(",", ".")
      ),
    });
  }

  typeSelectMY = false;
  onOpenTypeSelectMY() {
    this.typeSelectMY = true;
  }
  onCloseTypeSelectMY() {
    this.typeSelectMY = false;
  }
  typeNameMY = 0;
  limitValueMY = this.dataDetail.limitMY;
  onSelectTypeMY(name: string, value: number) {
    this.onCloseTypeSelectMY();
    this.typeNameMY = value;
    this.limitValueMY = value;
  }

  typeDataMY = [
    { name: "15.7", value: 15.7 },
    { name: "31.3", value: 31.3 },
    { name: "62.5", value: 62.5 }
  ];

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

  filterInput(e: any) {
    e.target.value = e.target.value.replace(/\D+/g, "");
  }

  isOpenTooltip = false;

  openTooltip() {
    this.isOpenTooltip = true;
  }

  closeTooltip() {
    this.isOpenTooltip = false;
  }

  formatRupiah(value: any) {
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  onCheckedCODDeliveryPartner(value: any) {
    this.dataDetail.isCodDelivery = value;
  }

  formatRinggit(value: any) {
    return formatInputMoneyWithDecimal(value);
  }

}
</script>

<style>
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
</style>
