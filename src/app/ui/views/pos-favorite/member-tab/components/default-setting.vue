<template>
  <ModalForm
    v-show="modelValue"
    title="Default Discount Settings"
    :onClose="onCloseUpdate"
    modalWidth="w-2/5"
    :isFooter="false"
    :isScroll="false"
  >
    <template #content>
      <div class="flex flex-row py-4">
        <div class="w-13/20 px-6 space-y-6">
          <DataWrapper label="Diskon" class="col-span-2 w-1/2">
            <LpInput
              v-model="dataDetail.defaultDiscount"
              type="number"
              suffix="%"
              :error="dataDetail.defaultDiscount > 25"
              errorCaption="Maks. 25 %"
              :errorIcon="false"
            />
          </DataWrapper>
        </div>
        <div class="w-7/20 border-l border-gray-400 px-6">
          <DataWrapper
            label="Terakhir Diubah"
            :value="getUpdatedBy"
            :caption="dataDetail.updatedBy"
          />
        </div>
      </div>
      <div class="flex flex-row justify-end items-center space-x-4 py-8">
        <LpButton
          @click="onCloseUpdate"
          customClass="px-10 py-2"
          textColor="red-lp-300"
          title="Batal"
          outline
        />
        <LpButton
          :disabled="isDisabled"
          @click="onConfirm"
          customClass="px-10 py-2"
          textColor="white"
          title="Simpan"
        />
      </div>
    </template>
  </ModalForm>

  <Modal
    v-show="isConfirmation"
    :onSubmit="onSave"
    :onClose="onCloseConfirmation"
    title="Konfirmasi Perubahan"
    :message="`Anda yakin ingin menyimpan perubahan default discount ?`"
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />

  <Modal
    v-show="isSuccess"
    :onSubmit="onCloseSuccess"
    title="Perubahan Disimpan"
    :message="`Detail default discount berhasil diubah.`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import { PropType } from "@vue/runtime-core";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { PosFavoriteController } from "@/app/ui/controllers/PosFavoriteController";
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { getAgentCode } from "@/app/infrastructures/misc/Cookies";

@Options({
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
  },
  emits: ["update:modelValue"]
})
export default class UpdateModal extends Vue {
  props: any = this.$props;

  mounted() {
    this.getDetail();
  }

  getDetail() {
    PosFavoriteController.getDetailDefaultDiscount({
      agentCode: getAgentCode()
    });
  }

  get dataDetail() {
    return PosFavoriteController.detailDefaultDiscount;
  }

  get getUpdatedBy() {
    return formatDate(this.dataDetail.lastUpdateDate);
  }

  isConfirmation = false;
  onConfirm() {
    this.isConfirmation = true;
    this.props.onClose();
  }

  onCloseConfirmation() {
    this.isConfirmation = false;
    this.$emit("update:modelValue", true);
  }

  async onSave() {
    this.isConfirmation = false;
    await PosFavoriteController.editDefaultDiscount({
      agentCode: getAgentCode(),
      defaultDiscount: Number(this.dataDetail.defaultDiscount)
    });
    this.getDetail();
  }

  get isSuccess() {
    return PosFavoriteController.isSuccessEditDefaultDiscount;
  }

  onBack() {
    this.$emit("update:modelValue", true);
  }

  onCloseUpdate() {
    this.props.onClose();
  }

  onCloseSuccess() {
    PosFavoriteController.setSuccessEditDefaultDiscount(false);
  }

  // Quatifer
  get quantiferList() {
    return [
      {
        value: "",
        name: "Pilih"
      },
      {
        value: "Q-1001",
        name: "Shipping Surcharge"
      },
      {
        value: "Q-1002",
        name: "Publish Rate"
      },
      {
        value: "Q-1003",
        name: "Shipping Surcharge + Publish Rate"
      }
    ];
  }

  get isDisabled(): boolean {
    return (
      this.dataDetail.defaultDiscount > 25 ||
      !this.dataDetail.defaultDiscount ||
      !this.dataDetail.defaultDiscount
    );
  }
}
</script>
