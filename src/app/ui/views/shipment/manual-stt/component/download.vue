<template>
  <div>
    <ModalForm
      :onClose="onClose"
      :onSubmit="downloadFile"
      :isLoading="loadingDownload"
      :title="'Download List STT'"
      :isScroll="false"
      v-show="ModalShow"
      :buttonTitle="'Download'"
    >
      <template #content>
        <div class="space-y-2">
          <div class="text-12px xxl:text-14px pt-4 text-gray-lp-500 w-10/12">
            Sebelum mendownload daftar manual STT, pastikan kembali daftar
            client/partner sudah benar dan sesuai dengan status masing-masing.
          </div>
        </div>
        <div class="flex w-full mt-8">
          <DataWrapper label="Nama Client/Partner" class="w-6/12 mt-4">
            <div class="mt-4">
              <SelectSearchOriginDestination
                placeholder="Ketik atau pilih client/partner"
                :value="selectSearchClientPartnerValue"
                :dataSearch="searchClientPartnerList"
                :onSearch="onSelectSearchClientPartner"
                :onOpenSearch="onOpenSelectSearchClientPartner"
                :onCloseSearch="onCloseSelectSearchClientPartner"
                :onChooseSearch="onChooseSelectSearchClientPartner"
                :isOpenSearch="statusSelectSearchClientPartner"
                :notFound="searchClientPartnerList.length === 0"
                :noSpaceLeft="false"
                :noSpaceRight="false"
                :class="'w-64'"
              />
            </div>
          </DataWrapper>
          <DataWrapper label="Status" class="w-6/12 mt-4">
            <div class="mt-4">
              <SelectSearchOriginDestination
                :dataSelect="statusDataRenewal"
                :onOpenSelect="onOpenStatusSelectRenewal"
                :onCloseSelect="onCloseStatusSelectRenewal"
                :onChooseSelect="onSelectStatusRenewal"
                :value="statusNameRenewal"
                :isOpenMenu="statusSelectRenewal"
                :class="'w-full'"
              />
            </div>
          </DataWrapper>
        </div>
      </template>
    </ModalForm>

    <Modal
      v-show="openSuccess"
      :onSubmit="onCloseSuccess"
      title="Download Manual STT Berhasil !"
      :message="``"
      image="image-modal-success"
      textSuccess="Oke"
      class="px-8"
    />
  </div>
</template>
<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { ManualSTTController } from "@/app/ui/controllers/ManualSTTController";
import ModalForm from "@/app/ui/components/modal-form/index.vue";
import SelectSearchOriginDestination from "@/app/ui/components/select-search-origin-destination/index.vue";
import { ClientController } from "@/app/ui/controllers/ClientController";

@Options({
  components: {
    Title,
    ModalForm,
    SelectSearchOriginDestination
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
  props: any = this.$props;
  // select-search-origin
  selectSearchClientPartnerType = "";
  selectSearchClientPartnerValue = "";
  selectSearchClientPartnerID = "";
  get searchClientPartnerList() {
    return ClientController.clientPartnerData.map(e => ({
      name: e.name,
      code: e.id,
      type: e.type
    }));
  }
  statusSelectSearchClientPartner = false;
  onSelectSearchClientPartner(name: string, code: string, type: string) {
    this.selectSearchClientPartnerValue = name;
    this.selectSearchClientPartnerType = type;
    this.selectSearchClientPartnerID = code;
    ClientController._onGetListPartner({
      page: 1,
      limit: 10,
      search: name,
      partnerType: ""
    });
  }
  onOpenSelectSearchClientPartner() {
    this.statusSelectSearchClientPartner = true;
    ClientController._onGetListPartner({
      page: 1,
      limit: 10,
      search: "",
      partnerType: ""
    });
  }
  onCloseSelectSearchClientPartner() {
    this.statusSelectSearchClientPartner = false;
  }
  onChooseSelectSearchClientPartner(name: string, code: string) {
    this.selectSearchClientPartnerValue = name;
    this.statusSelectSearchClientPartner = false;
    ManualSTTController.selectFilterClientPartner({
      value: code
    });
  }

  // status renewal
  statusSelectRenewal = false;
  statusNameRenewal = "";
  statusValueRenewal = "";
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
  onSelectStatusRenewal(name: string, value: string) {
    this.statusNameRenewal = name;
    ManualSTTController.selectFilterStatus({
      value: value
    });
    this.onCloseStatusSelectRenewal();
  }

  async downloadFile() {
    await ManualSTTController.downloadFile();
  }

  get openSuccess() {
    return ManualSTTController.openModalSuccess;
  }

  onCloseSuccess() {
    ManualSTTController.setOpenModalSuccess(false);
    this.props.onClose();
  }

  get loadingDownload() {
    return ManualSTTController.isLoadingDownload;
  }
}
</script>
