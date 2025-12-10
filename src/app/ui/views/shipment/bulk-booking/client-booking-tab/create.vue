<template>
  <div class="flex flex-col overflow-hidden pt-4 w-full bg-white">
    <div class="h-screen py-4 overflow-y-auto">
      <div class="flex flex-row">
        <div class="w-4/12 text-12px xxl:text-14px">
          <DataWrapper label="Client Code" class="py-4">
            <lp-input v-model="clientCode" :disabled="true" />
          </DataWrapper>
          <DataWrapper label="Client Name" class="py-4">
            <SelectSearch
              @filter="fetchPosClient"
              :options="posClientList"
              :isLoading="isLoadingPosClient"
              keyName="name"
              :isShowErrorIndicator="form.clientName.isBanned"
              errorCaption="Partner atau Client Sedang Tidak Aktif"
              keyValue="id"
              v-model="clientName"
              placeholder="Cari client"
              class="mt-2"
              @change="setClientCode"
            />
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row">
        <div class="w-6/12 text-12px xxl:text-14px">
          <DataWrapper label="Berkas Lampiran" class="py-4">
            <UploadFile
              v-model:modelValue="archiveFile"
              v-model:isClear="isClearFile"
              type="xlsx"
              :maxRows="maxRow"
              :isDraggable="false"
            >
            </UploadFile>
          </DataWrapper>
        </div>
      </div>
      <div class="flex flex-row">
        <button-fill
          custom="px-10 bg-red-lp-200"
          title="Upload"
          :isDisabled="!archiveFile"
          :onClick="extractFile"
          :isLoading="loadingUpload"
        />
      </div>
      <template v-if="tempExcel.length > 0">
        <hr class="mt-2" />
        <Title label="Data Client Booking" class="py-6 text-20px" />
        <hr class="mt-2" />
        <div class="flex flex-row py-4">
          <div class="mt-4 w-6/12">
            <table>
              <tr v-for="(item, index) in tempExcel" :key="index">
                <td class="bg-gray-lp-700 px-5 pl-5 pb-2 w-6/12">
                  {{ item.sheetClient }}
                </td>
                <td class="pl-5 pb-2 w-6/12">
                  <Select
                    :value="item.sheetGenesis"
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
        <div class="flex flex-row">
          <button-outline
            custom="bg-white px-12 border border-gray-lp-400 text-gray-lp-500 mr-4"
            title="Cancel"
            @click="cancel"
          />
          <button-fill
            custom="px-10 bg-red-lp-200"
            title="Simpan"
            :onClick="submit"
            :isDisabled="submitDisable"
          />
        </div>
      </template>
    </div>
    <Modal
      v-show="isSuccess"
      title="Pembuatan Config Berhasil"
      :onSubmit="successSubmit"
      :message="`Pembuatan client booking berhasil tersimpan`"
      image="image-modal-success"
      textSuccess="OK"
      class="px-8"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { PosClientController } from "@/app/ui/controllers/PosClientController";
import { BulkBookingController } from "@/app/ui/controllers/BulkBookingController";
import debounce from "lodash/debounce";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import XLSX from "xlsx";
import Dropdown from "primevue/dropdown";
import { sheetDefaultGenesis } from "./module/index";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";

@Options({
  components: {
    UploadFile,
    Dropdown
  }
})
export default class ClientBookingDetail extends Vue {
  // Tabs
  tabs = [
    { name: "bulk-book", title: "Bulk Booking" },
    { name: "klien-booking", title: "Client Booking" }
  ];

  changeTabs(value: string) {
    this.$router.push({
      name: value
    });
  }

  isTabActive(name: string) {
    return name === this.$route.name;
  }

  clientCode = "";
  clientName = "";
  archiveFile = "";

  maxRow = 100;

  get form(): any {
    return BulkBookingController.form;
  }

  get isClearFile() {
    return BulkBookingController.isClearFile;
  }

  fetchPosClient = debounce((search: string) => {
    if (search.length > 2 || !search) {
      PosClientController.getPosClientList(search);
    }
  });

  get posClientList() {
    const list = [
      {
        id: 0,
        name: "Pilih client",
        status: "",
        isBanned: false,
        type: ""
      }
    ];
    PosClientController.posList.list.forEach((item: any) => {
      if (item.type !== "pos")
        list.push({
          id: item.id,
          name: item.name,
          status: item.status,
          isBanned: item.isBanned,
          type: item.type
        });
    });
    return list;
  }

  get isLoadingPosClient() {
    return PosClientController.isLoading;
  }

  setClientCode(item: any) {
    this.clientCode = item.id;
  }

  loadingUpload = false;
  importeds: any = [];
  tempExcel: any = [];
  extractFile() {
    this.loadingUpload = true;
    const files: any = this.archiveFile;
    this.importeds.splice(0, this.importeds.length);
    this.tempExcel.splice(0, this.tempExcel.length);
    const reader = new FileReader();
    if (files && files.name.split(".").pop() === "xlsx") {
      reader.onload = (e: any) => {
        const bstr = e.target.result;
        const wb = XLSX.read(bstr, { type: "binary" });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data: Array<string> = XLSX.utils.sheet_to_json(ws, { header: 1 });

        for (const item of data[0]) {
          this.importeds.push(item);
        }

        for (const item of this.importeds) {
          this.tempExcel.push({
            sheetClient: item,
            sheetGenesis: "",
            activitySelect: false
          });
        }
      };
      reader.readAsBinaryString(files);
    }
    this.loadingUpload = false;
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
    this.tempExcel[this.currentIndex].sheetGenesis = value;
  }

  get submitDisable() {
    return !this.clientCode || !this.clientName;
  }

  get isSuccess() {
    return BulkBookingController.isModalSuccess;
  }

  submit() {
    BulkBookingController.createClientTemplateConfiguration({
      accountRefId: Number(this.clientCode),
      accountRefType: "client",
      headerMapping: this.tempExcel.map((item: any) => {
        return {
          genesisHeader: item.sheetGenesis,
          sourceHeader: item.sheetClient
        };
      })
    });
    GTMCommonEvent("client_template_save_clicked");
  }

  cancel() {
    this.directList();
  }

  successSubmit() {
    BulkBookingController.setModalSuccess(false);
    this.directList();
  }

  directList() {
    this.$router.push({
      name: "klien-book"
    });
  }
}
</script>
