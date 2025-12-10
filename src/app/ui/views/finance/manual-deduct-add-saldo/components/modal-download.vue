<template>
  <div class="font-montserrat download-csv">
    <div
      class="
        justify-end
        items-center
        flex
        overflow-hidden
        fixed
        inset-0
        z-40
        outline-none
        focus:outline-none
      "
    >
      <div
        class="relative w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">Download Transaksi</div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                alt="close"
                @click="onClose"
              />
            </div>
          </div>
          <div class="px-8 py-4 overflow-auto h-screen pb-10">
            <p
              class="text-12px xxl:text-14px font-montserrat font-normal opacity-50"
            >
              Isi kolom dibawah dengan benar dan sesuai untuk pengunduhan data
              transaksi.
            </p>
            <div class="mt-4">
              <div class="flex flex-col my-4">
                <div
                  class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  Tipe Transaksi
                </div>
                <Select
                  :dataSelect="transactionTypeData"
                  :onOpenSelect="onOpenTransactionTypeSelect"
                  :onCloseSelect="onCloseTransactionTypeSelect"
                  :onChooseSelect="onSelectTransactionType"
                  :value="transactionTypeName"
                  :isOpenMenu="transactionTypeSelect"
                  isDefaultBlack
                  class="text-12px xxl:text-14px my-2 z-20"
                  style="width: 22rem"
                  :longTrim="30"
                />
              </div>
              <div class="flex flex-col my-4">
                <div
                  class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  Tipe Akun
                </div>
                <Select
                  :dataSelect="typeData"
                  :onOpenSelect="onOpenTypeSelect"
                  :onCloseSelect="onCloseTypeSelect"
                  :onChooseSelect="onSelectType"
                  :value="typeName"
                  :isOpenMenu="typeSelect"
                  class="text-12px xxl:text-14px my-2"
                  style="width: 22rem"
                  :longTrim="30"
                  :isDisabled="isAccountTypeDisabled"
                />
              </div>
              <div class="flex flex-col my-4">
                <div
                  class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  Nama Client/Partner
                </div>
                <SelectSearch
                  :isDisabled="!typeName"
                  placeholder="Pilih client/partner"
                  v-model="clientNameDisplay"
                  :options="clientNameList"
                  @filter="onSearchClientName"
                  keyName="name"
                  keyValue="id"
                  :isLoading="isLoadingPartnerClient"
                  class="my-2"
                  style="width: 22rem"
                />
              </div>
              <div class="flex flex-col my-4">
                <div
                  class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  Dibuat oleh
                </div>
                <SelectSearch
                  placeholder="Pilih"
                  v-model="createdByName"
                  :options="listActor"
                  @filter="fetchActors"
                  keyName="createdName"
                  keyValue="createdId"
                  :isLoading="isLoadingActors"
                  class="my-2"
                  style="width: 22rem;"
                />
              </div>
              <div class="flex flex-col my-4">
                <div
                  class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  Tanggal Transaksi
                </div>
                <time-range-picker
                  default="7 hari terakhir"
                  class="mr-4 my-2"
                  :startDate="startDate"
                  :endDate="endDate"
                  @select="setDateRange"
                  style="margin-right:0; width: 22rem"
                  :minDate="minDate"
                  :maxDate="maxDate"
                  @dayClick="setDay"
                  @cancelRangePick="cancelRangePick"
                  showOptions="custom, hari ini, 7 hari terakhir, 30 hari terakhir"
                  :isOptionDisabled="!isStartDate"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="
          w-5/12
          z-20
          absolute
          bottom-0
          items-center
          flex flex-row
          rounded-b-md
          text-xs
          bg-gray-lp-700
          justify-end
          px-8
          py-4
        "
        :style="`${isShowRunningText ? 'bottom: 16px;' : ''}`"
      >
        <button-outline
          custom="bg-white px-12 border border-red-lp-500 text-red-lp-500 mr-4"
          title="Batal"
          @click="onClose"
        />
        <button-fill
          custom="px-12 bg-red-lp-200"
          title="Download"
          @click="onDownloadReport"
          :isDisabled="isDisabled"
        />
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>
  <!-- Modal Success -->
  <Modal
    v-show="openModalSuccess"
    :onSubmit="onCloseModalSuccess"
    title="Perubahan Disimpan"
    :message="`Pengunduhan Berhasil`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import { ClientController } from "@/app/ui/controllers/ClientController";
import { ManualDeductAddSaldoController } from "@/app/ui/controllers/ManualDeductAddSaldoController";
import debounce from "lodash/debounce";
import { PosController } from "@/app/ui/controllers/PosController";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';

@Options({
  components: {},
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    }
  }
})
export default class ModalDownload extends Vue {
  mounted() {
    this.onSearchClientName("");
    this.fetchActors("");
  }

  fetchActors = debounce((search: string) => {
    return ClientController.getListOfActor(search);
  }, 250);

  get listActor() {
    return ClientController.actors;
  }

  get isLoadingActors() {
    return ClientController.isLoadingActor;
  }
  // Modal Success after Save
  get openModalSuccess() {
    return ManualDeductAddSaldoController.isOpenModalSuccess;
  }
  onCloseModalSuccess() {
    ManualDeductAddSaldoController.setOpenModalSuccess(false);
    ManualDeductAddSaldoController.setOpenModalDownload(false);
  }

  get isDisabled() {
    return !this.typeName || !this.clientNameDisplay || !this.createdByName;
  }

  // Client Name
  clientNameDisplay = "";
  clientNameValue = 0;
  onSearchClientName = debounce((value: string) => {
    ClientController._onGetListPartner({
      page: 1,
      limit: 10,
      search: value,
      partnerType: this.typeName === "partner" ? "pos" : "",
      type: this.typeName,
      isBranch: false,
      isParent: this.typeName !== "partner"
    });
  }, 250);

  get clientNameList() {
    const tmp: Array<any> = [{ id: 0, name: "ALL", code: "ALL" }];
    return [...tmp, ...ClientController.clientPartnerData];
  }

  get isLoadingPartnerClient() {
    return PosController.isLoading;
  }

  // Account type
  typeName = "";
  typeData = [
    { name: "Pilih Client/Partner", value: "" },
    { name: "Client", value: "client" },
    { name: "Partner", value: "partner" }
  ];
  get isAccountTypeDisabled() {
    return (
      this.transactionTypeName === "stt_deduct_adjustment_saldo_cod" ||
      this.transactionTypeName === "stt_add_adjustment_saldo_cod"
    );
  }

  typeSelect = false;

  onOpenTypeSelect() {
    this.typeSelect = true;
  }

  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  onSelectType(_: string, value: string) {
    ClientController.setClientPartnerData([]);
    this.clientNameDisplay = "";
    this.typeName = value;
    this.onCloseTypeSelect();
    this.onSearchClientName("");
  }

  // tipe transaksi
  transactionTypeName = "";
  transactionTypeData = [
    { name: "ALL", value: "" },
    {
      name: "Rekonsiliasi Pengurangan saldo",
      value: "stt_deduct_adjustment_saldo"
    },
    {
      name: "Rekonsiliasi Penambahan saldo",
      value: "stt_add_adjustment_saldo"
    },
    {
      name: "Rekonsiliasi Pengurangan Penghasilan COD",
      value: "stt_deduct_adjustment_saldo_cod"
    },
    {
      name: "Rekonsiliasi Penambahan Penghasilan COD",
      value: "stt_add_adjustment_saldo_cod"
    }
  ];

  transactionTypeSelect = false;

  onOpenTransactionTypeSelect() {
    this.transactionTypeSelect = true;
  }

  onCloseTransactionTypeSelect() {
    this.transactionTypeSelect = false;
  }
  onSelectTransactionType(_: string, value: string) {
    this.transactionTypeName = value;
    if (
      value === "stt_deduct_adjustment_saldo_cod" ||
      value === "stt_add_adjustment_saldo_cod"
    ) {
      this.onSelectType(this.typeData[1].name, this.typeData[1].value);
    }
    this.onCloseTransactionTypeSelect();
  }

  // created by
  createdByName: any = "";

  // time range picker
  minDate: any = null;
  maxDate: any = null;
  tempStartDate: any = null;
  tempEndDate: any = null;
  isStartDate = true;
  setDay(day: any) {
    if (this.isStartDate) {
      this.tempStartDate = this.startDate;
      this.tempEndDate = this.endDate;
      ManualDeductAddSaldoController.setPeriodeStart(null);
      ManualDeductAddSaldoController.setPeriodeEnd(null);
      this.minDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() - 89)
      );
      this.maxDate = new Date(
        new Date(day.id).setDate(new Date(day.id).getDate() + 89)
      );
      this.isStartDate = false;
    } else {
      this.endDate && (this.isStartDate = true);
    }
  }

  cancelRangePick() {
    if (!this.isStartDate) {
      this.minDate = null;
      this.maxDate = null;
      this.isStartDate = true;
      ManualDeductAddSaldoController.setPeriodeStart(this.tempStartDate);
      ManualDeductAddSaldoController.setPeriodeEnd(this.tempEndDate);
      this.tempStartDate = null;
      this.tempEndDate = null;
    }
  }

  get startDate() {
    return ManualDeductAddSaldoController.periodeStart;
  }

  get endDate() {
    return ManualDeductAddSaldoController.periodeEnd;
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }

  setDateRange(value: Array<any>) {
    this.minDate = null;
    this.maxDate = null;
    ManualDeductAddSaldoController.setPeriodeStart(value[0]);
    ManualDeductAddSaldoController.setPeriodeEnd(value[1]);
  }

  onDownloadReport() {
    const actor: any = this.clientNameDisplay;
    ManualDeductAddSaldoController.getDeductReports({
      adjustmentType: this.transactionTypeName,
      actorType: this.typeName === "partner" ? "pos" : this.typeName,
      actorId: actor.id,
      startDate: this.startDate
        ? new Date(this.startDate).toLocaleDateString("fr-CA")
        : "",
      endDate: this.endDate
        ? new Date(this.endDate).toLocaleDateString("fr-CA")
        : "",
      createdBy: Number(this.createdByName.createdId)
    });
  }
}
</script>

<style scoped>
.download-csv ::v-deep(.time-range-picker-content) {
  transform: scale(0.8);
  top: 5px;
  left: -63px;
}

.download-csv ::v-deep(#time-range-picker) {
  width: 269px;
}
</style>
