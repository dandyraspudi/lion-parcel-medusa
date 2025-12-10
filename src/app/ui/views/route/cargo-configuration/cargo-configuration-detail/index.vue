<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    title="Detail Konfigurasi"
    :loading="isLoading"
    :error="!!errorCause"
    :errorType="errorCause"
    :onTryAgain="fetchDetailData"
  >
    <template #data>
      <div class="space-y-6 px-4">
        <Title label="Detail Konfigurasi" />
        <div class="grid grid-cols-2 gap-6">
          <Title label="Rute Awal" class="col-span-2 mt-2" />
          <DataWrapper
            label="Kota Asal"
            :value="detailCargoConfiguration.originCity.codeNameCity"
          />
          <DataWrapper
            label="Kota Tujuan"
            :value="detailCargoConfiguration.destinationCity.codeNameCity"
          />
          <DataWrapper
            :class="`${!isShowVendor ? 'col-span-2' : ''}`"
            label="Transportasi"
            :value="detailCargoConfiguration.transportationName"
          />
          <!-- hide vendor name -->
          <DataWrapper
            v-show="false"
            label="Nama Vendor"
            :value="detailCargoConfiguration.vendor.name"
          />
        </div>
        <div class="col-span-2 w-full">
          <hr />
        </div>
        <DataWrapper
          v-if="
            isShowPlaneForm && detailCargoConfiguration.schedulePlane.length
          "
          class="col-span-2 w-full"
        >
          <template #label>
            <Title label="Jadwal Penerbangan" />
          </template>
          <div class="plane-form-section pt-6">
            <TableSchedulePlane
              :dataSchedule="detailCargoConfiguration.schedulePlane"
            />
          </div>
          <div class="mt-6 flex flex-col gap-6">
            <DataWrapper
              label="Klien Induk"
              :value="detailCargoConfiguration.clientParentName"
            />
            <DataWrapper label="Klien Cabang" :value="clientBranch" />
          </div>
        </DataWrapper>
        <DataWrapper
          v-else-if="activeCutOffTime.length"
          class="col-span-2 w-full"
        >
          <template #label>
            <Title label="Waktu Cut Off" class="mb-4" />
          </template>
          <div class="grid grid-cols-2 gap-y-6">
            <div v-for="(cutOff, index) in activeCutOffTime" :key="index">
              <DataWrapper
                :label="`Cycle ${index + 1}`"
                :value="formatTime(cutOff.ctTime)"
              />
            </div>
          </div>
          <div class="mt-6 flex flex-col gap-6">
            <DataWrapper
              label="Klien Induk"
              :value="detailCargoConfiguration.clientParentName"
            />
            <DataWrapper label="Klien Cabang" :value="clientBranch" />
          </div>
        </DataWrapper>
        <div class="col-span-2 w-full">
          <hr />
        </div>
        <DataWrapper>
          <template #label>
            <Title label="Detail Produk" class="mb-6" />
          </template>
          <div class="grid grid-cols-2 gap-6">
            <DataWrapper
              label="Tipe Komoditi"
              :value="detailCargoConfiguration.joinCommoditiesName()"
            />
            <DataWrapper
              label="Jenis Pengiriman"
              :value="detailCargoConfiguration.joinProducts()"
            />
            <DataWrapper
              :class="`${!isShowPlaneForm ? 'col-span-2' : ''}`"
              label="Maksimum Koli"
              :value="detailCargoConfiguration.maximumPieces"
            />
            <DataWrapper
              v-if="isShowPlaneForm"
              label="Tipe Produk Kargo"
              :value="cargoProductValue"
            />
            <DataWrapper
              label="Minimum berat(kg)"
              :value="detailCargoConfiguration.minimumWeight"
            />
            <DataWrapper
              label="Maksimum berat(kg)"
              :value="detailCargoConfiguration.maximumWeight"
            />
            <DataWrapper
              label="Minimum Volume(kg)"
              :value="detailCargoConfiguration.minimumVolume"
            />
            <DataWrapper
              label="Maksimum Volume(kg)"
              :value="detailCargoConfiguration.maximumVolume"
            />
          </div>
        </DataWrapper>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper class="w-full" label="Status">
        <div class="flex capitalize mt-1">
          <div :class="onChipStatus(detailCargoConfiguration.status)">
            {{ detailCargoConfiguration.status ? "Aktif" : "Tidak Aktif" }}
          </div>
        </div>
      </DataWrapper>
      <CreateUpdate
        :updated-by="detailCargoConfiguration.updatedBy"
        :updated-at="formatDate(detailCargoConfiguration.updatedAt)"
        :created-by="detailCargoConfiguration.createdBy"
        :created-at="formatDate(detailCargoConfiguration.createdAt)"
      />
      <LpButton
        v-if="isEditAble"
        title="Ubah Konfigurasi"
        @click="goToEdit"
        custom-class="w-44"
        :textColor="
          detailCargoConfiguration.status ? 'red-lp-300' : 'gray-lp-300'
        "
        :color="detailCargoConfiguration.status ? 'red-lp-300' : 'gray-lp-300'"
        :iconLeft="
          detailCargoConfiguration.status ? 'pencil-alt' : 'pencil-alt-grey'
        "
        outline
      />
      <LpButton
        v-if="isEditAble && !detailCargoConfiguration.status"
        title="Hapus Konfigurasi"
        @click="deleteConfig"
        custom-class="w-44"
        textColor="red-lp-300"
        iconLeft="trash-red"
        outline
      />
    </template>
  </DetailLayout>

  <delete-config-popup
    v-if="deleteConfigModal"
    v-model="deleteConfigModal"
    v-bind="configSelected"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import {
  CargoConfiguration,
  SchedulePlaneCargo,
  SchedulePlaneCargoDetail
} from "@/domain/entities/CargoConfiguration";
import {
  parsingErrorResponse,
  formatDate,
  checkRolePermission,
  formatTimeCustom
} from "@/app/infrastructures/misc/Utils";
import TableSchedulePlane from "@/app/ui/views/route/cargo-configuration/cargo-configuration-detail/table-schedule-plane.vue";
import { CARGO_CONFIGURATION } from "@/app/infrastructures/misc/RolePermission";
import { CargoConfigurationController } from "@/app/ui/controllers/CargoConfigurationController";
import { CargoController } from "@/app/ui/controllers/CargoController";
import DeleteConfigPopup from "@/app/ui/views/route/cargo-configuration/components/delete-config-popup.vue";

@Options({
  components: { TableSchedulePlane, DeleteConfigPopup }
})
export default class CargoConfigurationDetail extends Vue {
  mounted() {
    this.fetchDetailData();
  }

  // delete config
  deleteConfigModal = false;
  configSelected: any = "";

  get id(): string {
    return this.$route.params.id.toString();
  }
  goBack() {
    this.$router.push("/network/cargo-configuration");
  }
  goToEdit() {
    this.$router.push(`/network/cargo-configuration/${this.id}/edit`);
  }
  deleteConfig() {
    this.configSelected = {
      configName: `${this.detailCargoConfiguration.originCity.code} - ${this.detailCargoConfiguration.destinationCity.code}`,
      id: this.id,
      type: "detail"
    };
    this.deleteConfigModal = true;
  }
  onChipStatus(status: boolean) {
    if (status) {
      return "bg-green-lp-300 text-green-lp-200 rounded-full px-2 text-12px xxl:text-14px";
    }
    return "bg-red-lp-600 text-red-lp-500 rounded-full px-2 text-12px xxl:text-14px";
  }
  formatDate(date: string) {
    return formatDate(date);
  }
  get isTransportationType() {
    return typeof this.detailCargoConfiguration.transportationType === "string"
      ? this.detailCargoConfiguration.transportationType
      : this.detailCargoConfiguration.transportationType.value;
  }
  get isShowVendor() {
    return this.isTransportationType.match(/TRUCK|TRAIN|SHIP/gi);
  }
  get isShowPlaneForm() {
    return this.isTransportationType.match(/PLANE/gi);
  }

  get activeCutOffTime() {
    return this.detailCargoConfiguration?.cargoConfigurationCutOffTime.filter(
      (cutOff) => cutOff.ctStatus.toLowerCase() === "active"
    );
  }

  get cargoProductValue() {
    if (!this.detailCargoConfiguration.cargoProduct) {
      return "-";
    }
    return this.detailCargoConfiguration.cargoProduct;
  }

  get clientBranch() {
    // if parent id and clientbranch empty array return Semua
    if (this.detailCargoConfiguration.clientParentId && this.detailCargoConfiguration.clientBranch.length === 0) {
      return 'Semua'
    } 
    else if (this.detailCargoConfiguration.clientParentId && this.detailCargoConfiguration.clientBranch.length > 0) {
      const branchName = this.detailCargoConfiguration.clientBranch.map((item) => item.clientBranchName).join(", ")
      return branchName
    }

    return "-";
  }

  // data detail
  isLoading = false;
  errorCause = "";
  detailCargoConfiguration = new CargoConfiguration();
  async fetchDetailData() {
    this.errorCause = "";
    this.isLoading = true;
    try {
      this.detailCargoConfiguration = await CargoConfigurationController.getDetailCargoConfiguration(
        Number(this.id)
      );
      this.getAirportOriginName();
      this.getAirportDestinationName();
    } catch (err) {
      this.errorCause = parsingErrorResponse(err).type;
    } finally {
      this.isLoading = false;
    }
  }

  get isEditAble() {
    return checkRolePermission(CARGO_CONFIGURATION.EDIT);
  }

  formatTime(date: string): string {
    return formatTimeCustom({ date, isSecond: false });
  }

  getAirportOriginName() {
    const tmpSchedule: any = [];
    const tmpAirportName: any = [];
    this.detailCargoConfiguration.schedulePlane.forEach(
      (item: SchedulePlaneCargo) => {
        item.schedule.forEach((el: SchedulePlaneCargoDetail) => {
          const findIndex = tmpSchedule.findIndex((data: any) => {
            return data === el.flightAirportOrigin;
          });
          if (findIndex === -1) {
            tmpSchedule.push(el.flightAirportOrigin);
          }
        });
      }
    );
    tmpSchedule.forEach(async (data: any) => {
      if (tmpSchedule.length) {
        CargoController.getAirportDetailOrigin({
          airportCode: data
        }).then(() => {
          const airportOriginName = {
            airportCode: CargoController.airportDetailOrigin.airportCode,
            airportName: CargoController.airportDetailOrigin.airportName
          };
          tmpAirportName.push(airportOriginName);
          if (tmpAirportName.length) {
            this.detailCargoConfiguration.schedulePlane.forEach(
              (item: SchedulePlaneCargo, index: number) => {
                item.schedule.forEach(
                  async (el: SchedulePlaneCargoDetail, idx: number) => {
                    const airportData = tmpAirportName.find(
                      (dataAirportName: any) => {
                        return (
                          dataAirportName.airportCode === el.flightAirportOrigin
                        );
                      }
                    );
                    if (airportData) {
                      this.detailCargoConfiguration.schedulePlane[
                        index
                      ].schedule[idx].flightAirportOriginName =
                        airportData.airportName;
                    }
                  }
                );
              }
            );
          }
        });
      }
    });
  }

  getAirportDestinationName() {
    const tmpSchedule: any = [];
    const tmpAirportName: any = [];
    this.detailCargoConfiguration.schedulePlane.forEach(
      (item: SchedulePlaneCargo) => {
        item.schedule.forEach((el: SchedulePlaneCargoDetail) => {
          const findIndex = tmpSchedule.findIndex((data: any) => {
            return data === el.flightAirportDestination;
          });
          if (findIndex === -1) {
            tmpSchedule.push(el.flightAirportDestination);
          }
        });
      }
    );
    tmpSchedule.forEach(async (data: any) => {
      if (tmpSchedule.length) {
        await CargoController.getAirportDetailDestination({
          airportCode: data
        }).then(() => {
          const airportDestinationName = {
            airportCode: CargoController.airportDetailDestination.airportCode,
            airportName: CargoController.airportDetailDestination.airportName
          };
          tmpAirportName.push(airportDestinationName);
          if (tmpAirportName.length) {
            this.detailCargoConfiguration.schedulePlane.forEach(
              (item: SchedulePlaneCargo, index: number) => {
                item.schedule.forEach(
                  async (el: SchedulePlaneCargoDetail, idx: number) => {
                    const airportData = tmpAirportName.find(
                      (dataAirportName: any) => {
                        return (
                          dataAirportName.airportCode ===
                          el.flightAirportDestination
                        );
                      }
                    );
                    if (airportData) {
                      this.detailCargoConfiguration.schedulePlane[
                        index
                      ].schedule[idx].flightAirportDestinationName =
                        airportData.airportName;
                    }
                  }
                );
              }
            );
          }
        });
      }
    });
  }
}
</script>
