<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0 break-all"
    :onBack="goBack"
    title="Detail Pelanggan"
  >
    <template #top-right>
      <div class="flex">
        <lp-button
          class="whitespace-nowrap"
          customClass="w-28"
          title="Hapus"
          @click="openDeleteModal()"
          textColor="red-lp-300"
          outline
          iconLeft="trash-red"
        />
        <lp-button
          class="whitespace-nowrap pl-4"
          customClass="w-36"
          @click="goToEdit()"
          title="Ubah"
          textColor="white"
          iconV2
          iconLeft="save"
          :disabled="isErrorForm || isSubmitLoading"
        />
      </div>
    </template>
    <template #data>
      <div class="flex">
        <DataWrapper
          label="Nama"
          class="w-1/3 mr-2 break-all capitalize"
          :value="dataDetail.customerName"
        />
        <DataWrapper
          label="No. telepon"
          class="w-1/3 mr-2 ml-2 break-all"
          :value="'+' + dataDetail.customerPhoneNumber"
        />
        <DataWrapper
          label="Email"
          class="w-1/3 ml-2 break-all mr-6"
          :value="dataDetail.customerEmail"
        />
        <DataWrapper
          label="Komoditas"
          class="w-1/3 ml-2 break-all mr-6"
          :value="dataDetail.customerCommodity.name"
        />
      </div>
      <div class="flex">
        <DataWrapper
          label="Catatan pelanggan"
          class="w-ful break-all mr-6"
          :value="dataDetail.customerNote"
        />
      </div>
      <div class="flex">
        <DataWrapper
          label="Alamat"
          class="w-full break-all mr-6"
          :value="dataDetail.customerAddress"
        />
      </div>
      <div class="flex">
        <DataWrapper
          label="Kecamatan. Kota"
          class="w-1/3 mr-2 break-words"
          :value="dataDetail.customerDistrictName"
        />
        <DataWrapper
          label="Tipe alamat"
          class="w-1/3 mr-2 ml-2 break-all"
        >
          <div
            v-if="dataDetail.customerAddressType"
            class='rounded px-2 py-0 bg-gray-lp-200 capitalize mt-1'
            style="width: fit-content;"
          >
            {{ dataDetail.customerAddressType }}
          </div>
          <div v-else class="mt-1">-</div>
        </DataWrapper>
        <DataWrapper
          label="Kode pos"
          class="w-1/3 ml-2 break-all"
          :value="dataDetail.customerZipCode"
        />
      </div>
    </template>

    <template #sub-data>
      <div>
        <div class="font-normal text-black-lp-300 text-xs mb-2">
          Dibuat
        </div>
        <DataWrapper 
          class="text-black-lp-200"
          customStyleValue=" font-semibold"
          :value="formatDate(dataDetail.customerCreatedAt) === '0001-01-01T00:00:00Z' ? '-' : formatDate(dataDetail.customerCreatedAt)"
        />
      </div>
      <div>
        <div class="font-normal text-black-lp-300 text-xs mb-2">
          Diperbarui
        </div>
        <DataWrapper
          class="text-black-lp-200"
          customStyleValue=" font-semibold"
          :value="formatDate(dataDetail.customerUpdatedAt) === '0001-01-01T00:00:00Z' ? '-' : formatDate(dataDetail.customerUpdatedAt)"
        />
      </div>
    </template>
  </DetailLayout>

  <Modal
    v-show="openModalDelete"
    :onSubmit="handlerDelete"
    :onClose="onCloseModalDelete"
    title="Konfirmasi hapus"
    message="Anda yakin ingin menghapus data pelanggan ini ?"
    image="badge-confirmation-general"
    textSuccess="Hapus data"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { CustomerManagementController } from "@/app/ui/controllers/CustomerManagementController";
import { Vue } from "vue-class-component";
import { FlagsPermissionManagementCustomer } from "@/feature-flags/flags-permission-management-customer";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { Customer } from "@/domain/entities/Customer";
import DataWrapper from "@/app/ui/components/data-wrapper/index.vue";

export default class DetailCMSBanner extends Vue {
  dataDetail = new Customer()
  name = "";
  

  get isEditAble() {
    return FlagsPermissionManagementCustomer.management_customer_edit.isEnabled();
  }

  goBack() {
    this.$router.push(`/management-customer`);
  }

  mounted() {
    this.fetchDetail();
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  async fetchDetail() {
    this.dataDetail = await CustomerManagementController.getCustomerDetail(this.id);
    this.name = this.dataDetail.customerName;
  }

  goToEdit() {
    this.$router.push(`/management-customer/edit?id=${this.id}`);
  }
  
  get openModalDelete() {
    return CustomerManagementController.openModalDelete;
  }

  openDeleteModal() {
    this.setOpenModalDelete(true)
  }

  setOpenModalDelete(open: boolean) {
    CustomerManagementController.setOpenModalDelete(open)
  }

  handlerDelete() {
    this.setOpenModalDelete(false)
    this.onDelete()
  }

  onCloseModalDelete() {
    this.setOpenModalDelete(false)
  }

  async onDelete() {
    MainAppController.showLoading();
    try {
      await CustomerManagementController.deleteCustomer(this.id);
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Menghapus Customer", () => {
          MainAppController.closeErrorMessage();
          this.openDeleteModal();
        })
      );
    } finally {
      MainAppController.closeLoading();
      const customerName = this.name
      this.$router.push(`/management-customer`).then(() => {
        MainAppController.setSnackbarMessage(`Penghapusan data pelanggan "${customerName}" berhasil!`);
        MainAppController.setSnackbarPositivity(false);
        MainAppController.setSnackbar(true);
      })
    }
  }
}
</script>

<style></style>
