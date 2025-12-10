<template>
  <ModalProses
    v-if="isOpen"
    isCustomTitle
    width="instant-booking-popup"
    :onClose="onCloseModal"
    :footerBgColor="''"
    :boxShadow="'none'"
    :isRounded="true"
    :showClosed="false"
    :showBorderTitle="false"
    :titlePadding="'px-8 pt-4 pb-0'"
    :contentPadding="'px-8 pt-4 pb-0'"
    :minHeight="isStatus === 'OUT-HUB' ? '12rem' : ''"
    >
    <template #custom-title>
      <h4 class="text-gray-lp-300 font-semibold text-xl text-center">Konfirmasi Proses Manifest</h4>
    </template>
    <template #content>
      <section class="text-gray-lp-300">
        <div class="flex flex-col">
          <DataWrapper label="Plat nomor" class="w-full">
            <LpInput
              placeholder="Masukkan plat nomor"
              v-model="vehiclePlate"
              :error="error.vehiclePlate"
              :errorCaption="errorCaption.vehiclePlate"
              :format="formatPlateNumber"
              @update:modelValue="validateVehicleNumber"
            />
          </DataWrapper>
        </div>
        <div class="flex flex-col mt-2" v-if="isStatus == 'OUT-HUB'">
          <DataWrapper label="Tujuan Hub" class="w-full">
            <SelectSearchV2
                @filter="(search: any) => filterHubLists(search)"
                :options="filterHubList"
                keyName="hubName"
                keyValue="hubId"
                :placeholder="$t('Tujuan hub')"
                v-model="hub"
                @change="onSelectHub"
                :isDisabled="hubList.length <= 1"
                class="my-2"
              />
          </DataWrapper>
        </div>
      </section>
    </template>
    <template #footer>
      <div class="items-center mx-auto flex flex-row rounded-b-md text-xs gap-x-4">
        <LpButton isWidthFull title="Kembali" outline textColor="red-lp-100" color="red-lp-100" customClass="py-3" @click="onCloseModal()" />
        <LpButton :disabled="!vehiclePlate || error.vehiclePlate" isWidthFull title="Proses" textColor="white" color="red-lp-100" customClass="py-3" @click="onConfirm" />
      </div>
    </template>
  </ModalProses>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import ModalProses from "@/app/ui/components/modal-v2/modal-proses.vue";
import validatePlateNumber from "@/app/infrastructures/misc/common-library/ValidatePlateNumber";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { ErrorMessageEntities, ModalMessageEntities, OptionsClass } from "@/domain/entities/MainApp";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { HubToHubController } from "@/app/ui/controllers/HubToHubController";
import { AddProsesManifest } from "@/data/payload/api/HubToHubApiRequest";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import { HubController } from '@/app/ui/controllers/HubController';
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import { storeDatatoLocalStorage } from "@/app/infrastructures/misc/Utils"


class Props {
  isOpen = prop<boolean>({
    default: false,
    required: true,
    type: Boolean,
  });
  isStatus = prop<string>({
    default: '',
    type: String,
  });
}

@Options({
  emits: ["update:isOpen"],
  components: {
  ModalProses,
  SelectSearchV2
  },
})
export default class ModalManifest extends Vue.with(Props) {
  mounted() {
    this.getHubList();
  }
  hub = "" as any;
  vehiclePlate = "";
  status = this.isStatus;
  hubId = getHubData()?.hubId || "0";

  onCloseModal() {
    this.$emit("update:isOpen", false);
  }

  controller = HubToHubController;
  goBack() {
    this.$emit("update:isOpen", false);
    MainAppController.closeMessageModal();
    this.clearLocalStorage();
    this.$router.push(this.isStatus === 'IN-HUB' ? '/hub-to-hub/in-hub' : '/hub-to-hub/out-hub');
  }
  clearLocalStorage() {
    this.controller.setScanFailedData([]);
    storeDatatoLocalStorage(this.isStatus === 'OUT-HUB' ? "out-hub-scan-failed" : "in-hub-scan-failed", []);
  }

  async onConfirm() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    const basePayload: any = {
      hubId: getHubData()?.hubId || "0",
      status: this.isStatus,
      plateNumber: this.vehiclePlate,
    };
    if(this.isStatus === "OUT-HUB") basePayload.hub = { ...this.hub };
    try {
      const response = await HubToHubController.processHubManifest(
        new AddProsesManifest(basePayload)
      );
      this.onCloseModal();
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          image: "badge-success", 
          title: `Manifest berhasil ${response.data.hub_manifest_code} diproses!`,
          textSuccess: "Oke",
          onSubmit: this.goBack,
          imageWidth: "32",
          imageHeight: "32"
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Manifest Gagal diproses!",
          this.onConfirm
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  error = {
    vehiclePlate: false,
  };

  errorCaption = {
    vehiclePlate: "Plat nomor tidak valid, mohon ulangi kembali",
  };

  formatPlateNumber(value: string) {
    return value.toUpperCase().replace(" ", "");
  }
  validateVehicleNumber() {
    this.error.vehiclePlate = validatePlateNumber(this.vehiclePlate);
  }
  getHubList() {
    HubController.getHubListByBaggingGroup();
  }
  get hubList() {
    return HubController.hubListByBaggingGroup.filter(hub => {
      const hubIdExcluded = getHubData()?.hubId !== 0 ? hub.hubId !== getHubData()?.hubId : true;
      return hubIdExcluded
    })
  }
  searchHub = ""
  filterHubLists(search: any) {
    this.searchHub = search
  }

  get filterHubList() {
    return [
      ...this.hubList.map((hub, index) => {
        return {
          hubName: hub.hubType === "hub" ? hub.hubName : `${hub.hubCityCode} - ${hub.hubName}`,
          hubId: hub.hubId,
          hubType: hub.hubType,
          hubCityCode: hub.hubCityCode
        };
      })
    ].filter((hub) => {
      const matchesSearch = this.searchHub
        ? hub.hubName.toLowerCase().includes(this.searchHub.toLowerCase())
        : true;

      return matchesSearch;
    });
  }

  onSelectHub(value: any) {
    if (value) {
      this.hub = {
        hubId: value.hubId,
        hubName: value.hubName,
        hubType: value.hubType,
        hubCityCode: value.hubCityCode
      };
    } else {
      this.hub = "";
    }
  }
}
</script>
<style scoped>
::v-deep .instant-booking-popup {
  width: 480px !important;
}
</style>
