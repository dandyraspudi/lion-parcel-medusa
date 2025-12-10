<template>
  <ModalForm
    :onClose="onClose"
    :onSubmit="onOpenSave"
    :isLoading="isLoading"
    :title="'Download List STT'"
    :isScroll="false"
    v-show="ModalShow"
    :buttonTitle="'Download'"
  >
    <template #content>
      <div class="space-y-2">
        <div class="text-12px text-gray-lp-500 w-10/12">
          Sebelum mendownload daftar manual STT, pastikan kembali daftar
          client/partner sudah benar dan sesuai dengan status masing-masing.
        </div>
      </div>
      <div class="flex w-full mt-8">
        <DataWrapper label="Nama Client/Partner" class="w-6/12 mt-4">
          <Select
            :dataSelect="dataClientOrPartner"
            :onOpenSelect="onOpenStatusSelect"
            :onCloseSelect="onCloseStatusSelect"
            :onChooseSelect="onSelectStatus"
            :value="nameClientOrPartner"
            :isOpenMenu="selectClientOrPartner"
            :class="'w-48'"
          />
        </DataWrapper>
        <DataWrapper label="Status" class="w-6/12 mt-4">
          <Select
            :dataSelect="statusDataRenewal"
            :onOpenSelect="onOpenStatusSelectRenewal"
            :onCloseSelect="onCloseStatusSelectRenewal"
            :onChooseSelect="onSelectStatusRenewal"
            :value="statusNameRenewal"
            :isOpenMenu="statusSelectRenewal"
            :class="'w-48'"
          />
        </DataWrapper>
      </div>
    </template>
  </ModalForm>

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
</template>
<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
@Options({
  components: {
    Title,
    ModalForm
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    },
    isLoading: {
      default: false,
      type: Boolean
    },
    ModalShow: {
      default: false,
      type: Boolean
    }
  }
})
export default class extends Vue {
  // Select Client/Par
  selectClientOrPartner = false;
  nameClientOrPartner = "";
  dataClientOrPartner = [
    { name: "Semua Client/Pa...", value: "" },
    { name: "Blibli", value: "Blibli" },
    { name: "Zalora", value: "Zalora" },
    { name: "POS Zebra", value: "POS Zebra" }
  ];
  onOpenStatusSelect() {
    this.selectClientOrPartner = true;
  }
  onCloseStatusSelect() {
    this.selectClientOrPartner = false;
  }
  onSelectStatus(name: string) {
    this.nameClientOrPartner = name;
    this.onCloseStatusSelect();
  }

  // status renewal
  statusSelectRenewal = false;
  statusNameRenewal = "";
  statusDataRenewal = [
    { name: "Semua Status", value: "" },
    { name: "Used", value: "used" },
    { name: "Unused", value: "unused" }
  ];
  onOpenStatusSelectRenewal() {
    this.statusSelectRenewal = true;
  }
  onCloseStatusSelectRenewal() {
    this.statusSelectRenewal = false;
  }
  onSelectStatusRenewal(name: string) {
    this.statusNameRenewal = name;
    this.onCloseStatusSelectRenewal();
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
}
</script>
