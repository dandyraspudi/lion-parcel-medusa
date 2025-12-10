<template>
  <DetailLayout
    :onBack="goBack"
    scrollSidebar
    custom-class="px-0 pb-6"
    :title="$route.meta.name"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #top-right>
      <div class="inline-flex">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onShowModalConfirm"
          :disabled="!isFormValid"
        />
      </div>
    </template>
    <template #data>
      <div class="grid grid-cols-4 gap-x-6 gap-y-6 mr-10">
        <DataWrapper class="col-span-2" label="Tipe Akun" asterisk>
          <lp-input
            v-model="form.ctufAccountType"
            placeholder="ID Konfigurasi"
            disabled
            disableBackground
          />
        </DataWrapper>
        <DataWrapper class="col-span-2" label="Nama POS" asterisk>
          <div class="mt-1.5">
            <MultipleSelectSearch
              modal-title="Nama POS"
              option-name="name"
              @focus="filterPos"
              @filter="filterPos"
              @change="onChangeFilterPos"
              :options="listPos"
              v-model="searchPartner"
              keyName="name"
              keyValue="id"
              placeholder="Ketik atau pilih nama pos"
              :isLoading="isLoadingPartner"
              showReset
              able-to-delete-in-modal
              customDisplayAll="Semua POS"
            />
          </div>
        </DataWrapper>
        <DataWrapper class="col-span-4" label="Biaya Top Up" asterisk>
          <lp-input
            v-model="form.ctufTopUpFee"
            prefix="Rp"
            :format="formatRupiah"
            @keydown.space.prevent
            placeholder="Jumlah biaya top up"
            @change="onChangeTopupFee"
            :errorIcon="false"
            :error="isErrorTopupFee"
            :errorCaption="`Minimum biaya top up ${minimumValue}. Cek & atur ulang`"
          />
        </DataWrapper>
        <DataWrapper class="col-span-4" label="Status Konfigurasi Biaya Top Up">
          <div class="space-y-2 pt-2">
            <div class="text-12px font-normal text-gray-lp-500 max-w-md">
              Klik tombol di bawah ini untuk mengaktifkan atau menonaktifkan status
            </div>
            <Toggle v-model="isActive" />
          </div>
        </DataWrapper>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper label="Status">
        <ChipsV2 class="pt-2" :label="detailData.data.topupFeeStatus" />
      </DataWrapper>
      <DataWrapper
        label="Terakhir Diubah"
        :value="detailData.data.formatCreatedAt"
        :caption="detailData.data.topupFeeCreatedBy"
      />
      <DataWrapper
        class="capitalize"
        label="Tanggal Dibuat"
        :value="detailData.data.formatUpdatedAt"
        :caption="detailData.data.topupFeeUpdatedBy"
      />
      <LpButton
        v-show="isEditAble"
        title="Ubah"
        customClass="w-1/2"
        @click="goToEdit"
        outline
        textColor="red-lp-100"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { formatInputMoney, formatPrice } from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { TopupFeeConfigurationController } from "@/app/ui/controllers/TopupFeeConfigurationController";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import { RequestListPartner } from "@/data/payload/api/PartnerApiRequest";
import { TopupFeeConfigRequest } from "@/data/payload/api/TopupFeeConfigRequest";
import { ApiStateData } from "@/domain/entities/Api";
import { LastBalanceData } from "@/domain/entities/LastBalance";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { flags } from "@/feature-flags";
import debounce from "lodash/debounce";
import { Options, Vue } from "vue-class-component";

@Options({
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  },
  components: {
    DetailLayout,
  },
})
export default class CreateTopupFeeConfiguration extends Vue {
  mounted() {
    this.fetchDetail();
  }

  get id() {
    return this.$route.params.id;
  }

  form = new TopupFeeConfigRequest();
  isLoadingPartner = false;
  searchPartner: Array<any> = [];
  listPos: any = [];
  isActive = false;
  isErrorTopupFee = false;

  onChangeTopupFee(value: any) {
    value = +value.replaceAll(".", "");
    this.isErrorTopupFee = value < flags.flag_minimum_top_up_fee.getValue();
  }

  get minimumValue() {
    return formatPrice(flags.flag_minimum_top_up_fee.getValue());
  }

  onChangeFilterPos() {
    const includesAll =
      this.searchPartner.filter((key: any) => key.id === "all").length > 0;
    this.form.ctufIsAllPos = includesAll;
    this.form.ctufPartnerIds = includesAll
      ? []
      : this.searchPartner.map((key: any) => key.id);
  }

  goBack() {
    this.$router.push(`/finance/top-up-and-cashback/top-up-fee/${this.id}`);
  }

  get isFormValid() {
    return (
      !this.isErrorTopupFee &&
      this.form.ctufAccountType &&
      this.form.ctufTopUpFee !== 0 &&
      this.searchPartner.length
    );
  }

  async onGetListPartner(search: string) {
    try {
      this.isLoadingPartner = true;
      this.listPos = await TopupFeeConfigurationController.getListPartner(
        new RequestListPartner({
          version: "v2",
          search,
          type: "pos",
          limit: 10,
          countryCode: "ID",
          status: "not-banned",
        })
      );
      this.listPos = [
        {
          id: "all",
          name: "Semua POS",
        },
        ...this.listPos.data.map((key: LastBalanceData) => {
          return {
            id: key.idClientPartner,
            name: key.nameClientPartner,
          };
        }),
      ];
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Mendapatkan List Partner!", () =>
          this.onGetListPartner(search)
        )
      );
    } finally {
      this.isLoadingPartner = false;
    }
  }

  filterPos = debounce((search: string) => {
    if (search.length > 2 || !search) this.onGetListPartner(search);
  }, 250);

  onShowModalConfirm() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: "Simpan Perubahan “Konfigurasi Biaya Top Up”?",
        message:
          "Pastikan kembali konfigurasi biaya top up yang diperbarui sudah benar dan sesuai",
        textSuccess: "Ya",
        textCancel: "Tidak",
        onClose: () => MainAppController.closeMessageModal(),
        onSubmit: () => this.onSubmit(),
        image: "badge-confirmation-general",
      })
    );
  }

  async onSubmit() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    const payload = new TopupFeeConfigRequest({
      ctufAccountType: this.form.ctufAccountType,
      ctufIsAllPos: this.form.ctufIsAllPos,
      ctufPartnerIds: this.form.ctufPartnerIds,
      ctufStatus: this.isActive ? "active" : "inactive",
      ctufTopUpFee: +this.form.ctufTopUpFee.toString().replaceAll(".", ""),
    });
    try {
      await TopupFeeConfigurationController.updateConfig({id: this.id, payload});
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Konfigurasi Biaya Top Up Berhasil Diperbarui!",
          message: "Perubahan konfigurasi biaya top up telah Tersimpan",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success",
        })
      );
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Konfigurasi Biaya Top Up Gagal Diperbarui!")
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  formatRupiah(value: string) {
    if (!value) return value;
    return formatInputMoney(value.replace(/[\D]+/g, ""));
  }

  // route logic
  leavePageConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;

  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }

  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.answerLeavingPage = true;
    this.goBack();
  }

  apiDetailData = new ApiStateData();
  detailData = new ResponsePayloadV2();

  async fetchDetail() {
    try {
      MainAppController.showLoading();
      this.apiDetailData.loading = true;
      this.detailData = await TopupFeeConfigurationController.getDetailTopupFeeConfiguration(
        this.id
      );
      this.searchPartner = this.detailData.data.topupFeeIsAllPos ? [{ "id": "all", "name": "Semua POS" }] : this.detailData.data.topupFeePartners;
      this.form.ctufAccountType = this.detailData.data.topupFeeAccountType;
      this.form.ctufTopUpFee = this.formatRupiah(
        this.detailData.data.topupFee.toString()
      );
      this.isActive = this.detailData.data.topupFeeStatus === "active";
      this.onChangeFilterPos();
      this.form.ctufIsAllPos = this.detailData.data.topupFeeIsAllPos;
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType =
        parsingErrorResponse(error).type === "internet-error"
          ? "internet"
          : parsingErrorResponse(error).type;
    } finally {
      MainAppController.closeLoading();
      this.apiDetailData.loading = false;
    }
  }
}
</script>
