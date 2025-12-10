<template>
  <ModalForm
    v-if="modelValue"
    title="Update POD/DEX"
    :onClose="onClose"
    modalWidth="w-1/2"
    :isFooter="false"
  >
    <template #content>
      <div class="grid gap-3 text-12px xxl:text-14px grid-cols-4 pt-6">
        <DataWrapper label="No. STT" class="col-span-2">
          <div class="my-1.5 text-black-lp-200">
            {{ detailData.sttNo }}
          </div>
        </DataWrapper>
        <DataWrapper label="Total Koli" class="col-span-2">
          <div class="my-1.5 text-black-lp-200">
            {{ detailData.totalPiece }}
          </div>
        </DataWrapper>
        <DataWrapper label="Berat Dikenakan Biaya" class="col-span-2">
          <div class="my-1.5 text-black-lp-200">
            {{ convertDecimalWithComma(detailData.chargeableWeight) }} Kg
          </div>
        </DataWrapper>
        <DataWrapper label="Biaya Cod" class="col-span-2">
          <div class="my-1.5 text-black-lp-200">
            {{ formatPrice(detailData.codAmount) }}
          </div>
        </DataWrapper>
        <div class="py-3 col-span-4">
          <hr />
        </div>
        <DataWrapper label="Produk" class="col-span-2">
          <div class="flex">
            <div
              class="text-12px xxl:text-14px my-2 bg-gray-lp-200 px-3 rounded text-black-lp-200"
            >
              {{ detailData.productName }}
            </div>
          </div>
        </DataWrapper>
        <DataWrapper label="Komoditas" class="col-span-2">
          <div class="text-12px xxl:text-14px my-2 text-black-lp-200">
            {{ detailData.commodityName }}
          </div>
        </DataWrapper>
        <DataWrapper label="Nama Penerima" class="col-span-2">
          <div class="text-12px xxl:text-14px my-2 text-black-lp-200">
            {{ detailData.recipientName }}
          </div>
        </DataWrapper>
        <DataWrapper label="Alamat Penerima" class="col-span-2">
          <div class="text-12px xxl:text-14px my-2 text-black-lp-200">
            {{ detailData.recipientAddress }}
          </div>
        </DataWrapper>
        <DataWrapper label="No. Telp Penerima" class="col-span-2">
          <div class="text-12px xxl:text-14px my-2 text-black-lp-200">
            {{ detailData.recipientPhoneNumber }}
          </div>
        </DataWrapper>
        <DataWrapper label="Info Kurir" class="col-span-2">
          <div class="text-12px xxl:text-14px my-2 text-black-lp-200">
            {{ detailData.courierName }} ({{ detailData.courierPhoneNumber }})
          </div>
        </DataWrapper>
      </div>
      <div class="py-6 col-span-4">
        <hr />
      </div>
      <div
        :class="
          `flex flex-row justify-between items-center space-y-4 ${
            sentSelect ? 'pb-20' : 'pb-8'
          }`
        "
      >
        <DataWrapper label="Terkirim" class="col-span-2">
          <Select
            :dataSelect="sentList"
            :onOpenSelect="() => onOpenSentSelect(true)"
            :onCloseSelect="() => onOpenSentSelect(false)"
            :onChooseSelect="onSelectSentType"
            :value="form.sentValue"
            :isOpenMenu="sentSelect"
            :isShowDefault="false"
            class="text-12px xxl:text-14px w-64 my-2"
          />
        </DataWrapper>
        <LpButton
          :disabled="!form.sentValue"
          @click="onConfirm"
          customClass="px-10 py-2"
          textColor="white"
          title="Update"
        />
      </div>
    </template>
  </ModalForm>

  <!-- Confirmation -->
  <ModalForm
    v-show="form.sentValue && isConfirm && !isModalConfirmationRtsHal"
    modalWidth="w-6/20"
    :isFooter="false"
    :isHeader="false"
    isScroll
  >
    <template #content>
      <div class="text-12px xxl:text-14px py-4 space-y-2">
        <img
          src="@/app/ui/assets/svg/warning.svg"
          class="w-36 mx-auto"
          alt="warning"
        />
        <div class="pb-2 space-y-2">
          <div class="font-semibold text-center text-black-lp-200">
            Konfirmasi Perubahan
          </div>
          <div class="text-center text-black-lp-300">
            {{
              form.sentValue === "yes"
                ? "Masukan nama penerima dan bukti pengiriman sebagai lampiran untuk perubahan status menjadi POD."
                : "Pilih alasan paket tidak terkirim dan masukan bukti pengiriman sebagai lampiran untuk perubahan status menjadi DEX. "
            }}
          </div>
        </div>
        <div v-if="form.sentValue === 'yes'">
          <DataWrapper label="Nama Penerima">
            <div class="mt-1">
              <LpInput
                v-model="form.receiverName"
                placeholder="Masukkan nama penerima"
              />
            </div>
          </DataWrapper>
          <DataWrapper label="Relasi">
            <Select
              :dataSelect="listRecipientRelation"
              :onOpenSelect="onOpenSelectRelation"
              :onCloseSelect="onCloseSelectRelation"
              :onChooseSelect="onSelectRelation"
              :isOpenMenu="isOpenSelectRelation"
              :value="form.relation"
              heightOptions="360px"
              class="text-12px xxl:text-14px w-full my-2"
            />
          </DataWrapper>
        </div>
        <DataWrapper v-else label="Alasan Tidak Terkirim">
          <div class="mt-1">
            <Select
              :dataSelect="reasonList"
              :onOpenSelect="() => onOpenReasonSelect(true)"
              :onCloseSelect="() => onOpenReasonSelect(false)"
              :onChooseSelect="onSelectReasonType"
              :value="form.reasonValue"
              :isOpenMenu="reasonSelect"
              :isShowDefault="false"
              heightOptions="360px"
              class="text-12px xxl:text-14px w-full my-2"
            />
          </div>
        </DataWrapper>
        <DataWrapper v-if="isOtherReason" label="Alasan Kendala" :fontSize="14">
          <LpInput
            v-model="form.remarks"
            type="textarea"
            placeholder="Jelaskan kendala secara singkat..."
            textAreaRows="1"
            :minLength="10"
            :maxLength="100"
            showMaxLength
            :format="onlyAcceptedSomeChar"
          />
        </DataWrapper>
        <DataWrapper label="Bukti Pengiriman" optional>
          <div class="mt-1">
            <UploadFile
              v-model:modelValue="form.file"
              v-model:isClear="modelValue"
              caption="JPG, PNG, PDF"
              allowed="image/jpeg, image/jpg, image/png, application/pdf"
              :isDraggable="false"
              :isMax="false"
              :changeCustom="true"
              customClass="py-4"
            />
          </div>
        </DataWrapper>
        <div class="flex flex-row justify-center space-x-4 py-2">
          <LpButton
            @click="onBack"
            customClass="px-10 py-2"
            textColor="red-lp-100"
            title="Kembali"
            outline
          />
          <LpButton
            :disabled="isDisableConfirm"
            @click="onUpdate"
            customClass="px-10 py-2 w-32"
            textColor="white"
            title="Update"
          />
        </div>
      </div>
    </template>
  </ModalForm>

  <!-- Confirmation RTS or HAL -->
  <ModalForm
    v-show="isModalConfirmationRtsHal"
    modalWidth="w-6/20"
    :isFooter="false"
    :isHeader="false"
    isScroll
  >
    <template #content>
      <div class="text-12px xxl:text-14px py-4 space-y-2">
        <img
          src="@/app/ui/assets/svg/badge-confirmation-general.svg"
          class="w-36 mx-auto"
          alt="badge-confirmation-general"
        />
        <div class="pb-2 space-y-2">
          <div class="font-semibold text-center text-black-lp-200">
            Ingin POD/DEX paket ini ?
          </div>
          <div class="text-center text-black-lp-300">
            STT ini sudah ditandai sebagai RTS/HAL
          </div>
        </div>
        <div class="flex flex-row justify-center space-x-4 py-2">
          <LpButton
            @click="onBackRtsHal"
            customClass="px-10 py-2"
            textColor="red-lp-100"
            title="Kembali"
            outline
          />
          <LpButton
            @click="onUpdateRts"
            customClass="px-10 py-2 w-32"
            textColor="white"
            title="Update"
          />
        </div>
      </div>
    </template>
  </ModalForm>

  <!-- Modal Success -->
  <Modal
    v-show="isSuccess"
    :onSubmit="onCloseUpdate"
    title="Perubahan Status Berhasil !"
    :message="
      form.sentValue === 'yes'
        ? 'Status STT berhasil diupdate menjadi POD. Nama penerima akan terlihat pada detail status paket.'
        : 'Status STT berhasil diupdate menjadi DEX. Alasan paket tidak terkirim akan terlihat pada detail status paket.'
    "
    image="image-modal-success"
    textSuccess="OK"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import { PropType } from "@vue/runtime-core";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import {
  convertDecimalWithComma,
  formatPriceIDR,
  isMigrateFromElexys,
  addPrefixGenesis
} from "@/app/infrastructures/misc/Utils";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonData } from "@/domain/entities/PodDex";
import {
  ReasonListDex,
  UpdatePodDexApiRequest
} from "@/data/payload/api/PodDexRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { RequestPriorityDeliveryController } from "@/app/ui/controllers/RequestPriorityDeliveryController";

@Options({
  emits: ["update:modelValue"],
  components: {
    ModalForm,
    UploadFile
  },
  props: {
    modelValue: {
      required: true
    },
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    }
  }
})
export default class Update extends Vue {
  get isMigrateElexys() {
    return isMigrateFromElexys();
  }

  get addPrefixGenesis() {
    return addPrefixGenesis();
  }

  get listRecipientRelation() {
    return [{name: 'Pilih relasi', value: ''}, ...PodDexController.listRecipientRelation.data];
  }

  isOpenSelectRelation = false;
  onOpenSelectRelation() {
    this.isOpenSelectRelation = true;
  }

  onCloseSelectRelation() {
    this.isOpenSelectRelation = false;
  }

  onSelectRelation(name: string, value: string) {
    this.onCloseSelectRelation();
    this.form.relationId = value;
    this.form.relation = name;
  }

  mounted() {
    this.getReasonList();
    PodDexController.getListPODRecipientRelation();
  }
  formatPrice(value: number): string {
    return formatPriceIDR(value);
  }
  // Success
  isSuccess = false;
  setSuccess(value: boolean) {
    this.setConfirm(false);
    this.isSuccess = value;
  }
  isModalConfirmationRtsHal = false
  async getDetailSttNo() {
    try {
      MainAppController.showLoading();
      const resp = await RequestPriorityDeliveryController.getDetailRpd(
        this.detailData.sttNo
      );
      if (/RTS|HAL/.test(resp.rpdRequestType)) {
        this.isModalConfirmationRtsHal = true
      }
    } catch (error) {
      console.log(error, "error")
    } finally {
      MainAppController.closeLoading();
      MainAppController.closeErrorMessage();
    }
  }
  async onUpdate() {
    if (!this.isDisableConfirm) {
      const isSuccess = await PodDexController.updatePodDex(
        new UpdatePodDexApiRequest({
          attachment: this.form.file,
          sttNo: this.detailData.sttNo,
          isDelivered: this.form.sentValue === "yes",
          receiverName: this.form.receiverName,
          notDeliveredReason: this.reasonCode,
          remarks: this.isOtherReason ? this.form.remarks : "",
          recipientRelation: this.form.relation,
          recipientRelationId: this.form.relationId
        })
      );
      this.setSuccess(isSuccess);
    }
  }
  // Confirm
  get isConfirm(): boolean {
    return PodDexController.isConfirm;
  }
  setConfirm(value: boolean) {
    PodDexController.setConfirm(value);
  }
  get isDisableConfirm(): boolean {
    if (this.isModalConfirmationRtsHal) {
      return false
    }
    return this.form.sentValue === "yes"
      ? !this.form.receiverName || !this.form.relationId || !this.form.relation
      : !this.form.reasonValue;
  }
  props: any = this.$props;
  async onConfirm() {
    if (this.form.sentValue) {
      await this.getDetailSttNo()
      this.setConfirm(true);
      this.getReasonList();
      this.props.onClose();
    }
  }
  onUpdateRts() {
    this.isModalConfirmationRtsHal = false
    this.setConfirm(true);
    this.props.onClose();
  }
  onBack() {
    this.onReset();
    this.$emit("update:modelValue", true);
  }
  onBackRtsHal() {
    this.isModalConfirmationRtsHal = false
    this.onReset();
    this.$emit("update:modelValue", true);
  }
  onReset() {
    this.form.sentValue = "";
    this.form.receiverName = "";
    this.form.reasonValue = "";
    this.form.remarks = "";
    this.form.file = "";
    this.form.relation = "";
    this.form.relationId = "";
    this.setConfirm(false);
  }
  onCloseUpdate() {
    this.onReset();
    this.setSuccess(false);
    PodDexController.setResetPodDexDetailData();
    PodDexController.fetchPodDexList();
  }
  // Sent
  get sentList() {
    return [
      {
        value: "",
        name: "Pilih"
      },
      {
        value: "yes",
        name: "Ya"
      },
      {
        value: "no",
        name: "Tidak"
      }
    ];
  }
  sentSelect = false;
  onOpenSentSelect(value: boolean) {
    this.sentSelect = value;
  }
  onSelectSentType(_: string, value: string) {
    this.form.sentValue = value;
    this.sentSelect = false;
  }
  form = {
    sentValue: "",
    reasonValue: "",
    remarks: "",
    receiverName: "",
    file: "",
    relation: "",
    relationId: ""
  };
  // Reson No Confirm
  getReasonList() {
    PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "DEX",
        reasonStatus: "active",
        sttNo: this.detailData.sttNo
      })
    );
  }
  get reasonList() {
    const res = [{ name: "Pilih alasan", value: "" }];
    PodDexController.reasonList.forEach((key: ReasonData) => {
      res.push({
        name: key.reasonDescription,
        value: key.reasonCode
      });
    });
    return res;
  }
  reasonSelect = false;
  onOpenReasonSelect(value: boolean) {
    this.reasonSelect = value;
  }
  reasonCode = "";
  onSelectReasonType(name: string, value: string) {
    this.form.reasonValue = name;
    this.reasonCode = value;
    this.reasonSelect = false;
  }
  get isOtherReason() {
    return this.form.reasonValue === "Kendala lainnya";
  }
  // Detail Data
  get detailData(): any {
    return PodDexController.podDexDetailData;
  }
  convertDecimalWithComma(value: number) {
    return convertDecimalWithComma(value, 2);
  }

  onlyAcceptedSomeChar(value: string) {
    const regex = /[^a-zA-Z0-9 ()'",.!?]/g;
    return value.replaceAll(regex, "");
  }
}
</script>
