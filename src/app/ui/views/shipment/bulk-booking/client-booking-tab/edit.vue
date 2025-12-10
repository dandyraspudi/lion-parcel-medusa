<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <div class="flex flex-row h-screen py-4 overflow-y-auto">
      <div class="w-2/3 px-4 text-12px xxl:text-14px">
        <DataWrapper label="Client Name" class="py-4">
          {{ dataDetail.accountRefName }}
        </DataWrapper>
        <hr class="mt-2" />
        <Title label="Data Client Booking Template" class="py-6 text-20px" />
        <hr class="mt-2" />
        <template v-if="tempExcel.length > 0">
          <div class="flex flex-row py-4">
            <div class="mt-4 w-3/4">
              <div class="flex flex-row">
                <DataWrapper label="Header Client" class="w-full" value=" " />
                <DataWrapper
                  label="Header Genesis"
                  class="w-full ml-8"
                  value=" "
                />
              </div>
              <table>
                <tr v-for="(item, index) in tempExcel" :key="index">
                  <td class="pb-2 w-6/12">
                    <lp-input
                      class="my-6"
                      v-model="item.sourceHeader"
                      placeholder="Masukan header baru"
                    />
                  </td>
                  <td class="pl-5 pb-2 w-6/12">
                    <Select
                      :value="item.genesisHeader"
                      :dataSelect="sheetDefaultGenesis"
                      @openMenu="openMenu(index)"
                      @closeMenu="closeMenu(index)"
                      :onChooseSelect="onSelectSheet"
                      class="w-full"
                      :isOpenMenu="item.activitySelect"
                    />
                  </td>
                </tr>
              </table>
            </div>
          </div>
          <div class="flex flex-row pb-4">
            <button-fill
              custom="px-10 bg-red-lp-200"
              title="Tambahkan Header"
              :onClick="onAddHeader"
            />
          </div>
        </template>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="py-3">
            <div class="font-bold text-gray-lp-300 text-12px mb-2">
              Tanggal Dibuat
            </div>
            <div class="my-1 text-black-lp-300">
              {{ createdAt }}
            </div>
            <div class="text-gray-lp-500">{{ dataDetail.createdBy }}</div>
          </div>
          <div class="font-bold text-gray-lp-300 text-12px mb-2">
            Tanggal Diubah
          </div>
          <div class="my-1 text-black-lp-300">
            {{ updatedAt }}
          </div>
          <div class="text-gray-lp-500">{{ dataDetail.updatedBy }}</div>
        </div>
      </div>
    </div>

    <Modal
      v-show="isSuccess"
      title="Perubahan Config Berhasil"
      :onSubmit="successSubmit"
      :message="`Perubahan client booking config berhasil tersimpan`"
      image="image-modal-success"
      textSuccess="OK"
      class="px-8"
    />
  </div>
</template>

<script lang="ts">
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { Options, Vue } from "vue-class-component";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import { sheetDefaultGenesis } from "./module/index";

@Options({
  components: {}
})
export default class ClientBookingEdit extends Vue {
  mounted() {
    this.fetchDetail();
  }

  fetchDetail() {
    BulkBookingController.getDetailClientBooking(Number(this.$route.params.id));
  }

  get dataDetail() {
    return BulkBookingController.detailClientBookingData;
  }

  // Tabs
  tabs = [
    { name: "bulk-book", title: "Bulk Booking" },
    { name: "edit-client-booking", title: "Client Booking" }
  ];

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  get tempExcel() {
    const data = this.dataDetail.headerMapping;
    return data;
  }

  sheetDefaultGenesis = sheetDefaultGenesis;

  currentIndex = 0;
  openMenu(index: number) {
    this.currentIndex = index;
    this.tempExcel[index].activitySelect = !this.tempExcel[index]
      .activitySelect;
  }

  closeMenu(index: number) {
    this.tempExcel[index].activitySelect = false;
  }

  onSelectSheet(name: string, value: string) {
    this.tempExcel[this.currentIndex].activitySelect = false;
    this.tempExcel[this.currentIndex].genesisHeader = value;
  }

  onAddHeader() {
    this.tempExcel.push({
      sourceHeader: "",
      genesisHeader: "",
      activitySelect: false
    });
  }
  get createdAt() {
    return formatDate(this.dataDetail.createdAt);
  }
  get updatedAt() {
    return formatDate(this.dataDetail.updatedAt);
  }

  get isSuccess() {
    return BulkBookingController.isModalSuccess;
  }

  successSubmit() {
    BulkBookingController.setModalSuccess(false);
    this.$router.push({
      name: "klien-book"
    });
  }
}
</script>
