<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="id.toString()"
    :loading="isLoading"
    :error="!!errorCause"
    :errorType="errorCause"
    :onTryAgain="fetchDetailData"
  >
    <template #data>
      <div class="space-y-6 ml-4 pb-10">
        <Title label="Informasi SMS" />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-full"
            label="ID Konfigurasi"
            :value="detailData.msgConfId"
          />
          <DataWrapper
            class="w-full"
            label="Judul Pesan"
            :value="detailData.msgConfName"
          />
          <DataWrapper
            class="w-1/2 capitalize"
            label="Tipe Pesan"
            :value="formatJsonToString(detailData.msgConfType)"
          />
          <DataWrapper
            class="w-1/2"
            label="Status Berita"
            :value="detailData.msgConfSttLastStatus"
          />
          <DataWrapper
            class="w-full"
            label="Alasan dari status berita"
            :value="detailData.msgConfReason.join(', ')"
          />
          <DataWrapper
            class="w-1/2 capitalize"
            label="Tipe Paket"
            :value="formatJsonToString(detailData.msgConfPacketType)"
          />
          <DataWrapper class="w-1/2 capitalize" label="Target">
            <div class="my-1">
              <template v-if="detailData.msgConfTarget">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfTarget
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ formatJsonToString(item) }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper class="w-1/2" label="STT Dibuat Untuk">
            <div class="my-1">
              <template v-if="detailData.msgConfBookedFor">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfBookedFor
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ convertToUppercase(item) }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper class="w-1/2" label="Produk">
            <div class="my-1">
              <template v-if="detailData.msgConfProduct">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfProduct
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ item }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Rute"
            :value="mappingRouteMsgConfig(detailData)"
          />
          <DataWrapper class="w-1/2" label="SLA" :value="SLAValue">
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Kota Asal"
            :value="detailData.msgConfOriginCity"
          />
          <DataWrapper class="w-1/2" label="Pengecualian Kota Asal">
            <div class="my-1">
              <template v-if="detailData.msgConfOriginCityExclude">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfOriginCityExclude
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ item }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Kota Tujuan"
            :value="detailData.msgConfDestinationCity"
          />
          <DataWrapper class="w-1/2" label="Pengecualian Kota Tujuan">
            <div class="my-1">
              <template v-if="detailData.msgConfDestinationCityExclude">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfDestinationCityExclude
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ item }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Nama POS"
            :value="convertToUppercase(detailData.msgConfPosName?.replaceAll(';', ','))"
          />
          <DataWrapper class="w-1/2" label="Pengecualian POS">
            <div class="my-1">
              <template v-if="detailData.msgConfPosNameExclude">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfPosNameExclude?.replaceAll(';', ',')
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ convertToUppercase(item) }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Nama Client Cabang"
            :value="detailData.msgConfClientName?.replaceAll(';', ',')"
          />
          <DataWrapper class="w-1/2" label="Pengecualian Client Cabang">
            <div class="my-1">
              <template v-if="detailData.msgConfClientNameExclude">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfClientNameExclude?.replaceAll(';', ',')
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ item }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-1/2"
            label="Nama Client Parent"
            :value="detailData.msgConfClientParentName?.replaceAll(';', ',')"
          />
          <DataWrapper class="w-1/2" label="Pengecualian Client Parent">
            <div class="my-1">
              <template v-if="detailData.msgConfClientParentNameExclude">
                <template
                  v-for="(item, index) in stringToArray(
                    detailData.msgConfClientParentNameExclude?.replaceAll(';', ',')
                  )"
                  :key="index"
                >
                  <p
                    class="my-1 text-12px xxl:text-14px text-black-lp-300 capitalize"
                  >
                    {{ item }}
                  </p>
                </template>
              </template>
              <p
                v-else
                class="text-12px xxl:text-14px text-black-lp-300 capitalize"
              >
                -
              </p>
            </div>
          </DataWrapper>
          <DataWrapper
            class="w-full"
            label="Periode Pesan"
            :value="periodeDate"
          />
          <Title label="Detail Pesan" />
          <DataWrapper
            class="w-full"
            label="Isi Pesan"
            :value="detailData.msgConfMessageText"
          />
        </div>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper class="w-full" label="Status Pesan">
        <div class="flex capitalize mt-1">
          <div :class="onChipStatus(detailData.msgConfStatus)">
            {{ detailData.msgConfStatus }}
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="w-full" label="Tanggal Dibuat">
        <div class="flex flex-col my-1">
          <div class="text-left">
            {{ formatDate(detailData.msgConfCreatedAt) }}
            <div class="text-gray-lp-600">
              {{ detailData.msgConfCreatedBy || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="w-full" label="Tanggal Diperbarui">
        <div class="flex flex-col my-1">
          <div class="text-left">
            {{
              formatDate(
                detailData.msgConfUpdatedAt || detailData.msgConfCreatedAt
              )
            }}
            <div class="text-gray-lp-600">
              {{
                detailData.msgConfUpdatedBy ||
                  detailData.msgConfCreatedBy ||
                  "-"
              }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <LpButton
        v-if="ableToEdit"
        title="Ubah"
        @click="goToEdit"
        textColor="white"
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { MessagingServiceConfigurationListData } from "@/domain/entities/MessagingServiceConfiguration";
import {
  checkRolePermission,
  formatDate,
  formatDateWithoutTime
} from "@/app/infrastructures/misc/Utils";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import { MESSAGE_CONFIG } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    DetailLayout,
    Title
  }
})
export default class MessagingServiceConfigurationDetail extends Vue {
  mounted() {
    this.fetchDetailData();
  }

  get ableToEdit() {
    let isAble = false;
    switch (this.detailData.msgConfStatus) {
      case "active":
      case "waiting":
      case "nearly-expired":
        isAble = true;
        break;
      default:
        break;
    }
    return checkRolePermission(MESSAGE_CONFIG.EDIT) && isAble;
  }

  get id(): any {
    return this.$route.params.id;
  }

  // route navigatiion
  goBack() {
    this.$router.push("/admin/messaging-service-configuration");
  }
  goToEdit() {
    this.$router.push(`/admin/messaging-service-configuration/${this.id}/edit`);
  }

  fetchDetailData() {
    MessagingServiceConfigurationController.getMessageServiceDetail(this.id);
  }

  get detailData(): MessagingServiceConfigurationListData {
    return MessagingServiceConfigurationController.messageServiceDetail;
  }

  mappingRouteMsgConfig(item: any) {
    if (item.msgConfIntracity && item.msgConfIntercity) return 'INTRACITY,INTERCITY';
    if (item.msgConfIntracity)return 'INTRACITY';
    if (item.msgConfIntercity) return 'INTERCITY';
    else return "-";
  }

  onChipStatus(status: string) {
    let chip = "";
    switch (status) {
      case "waiting":
      case "pending":
        chip =
          "bg-gray-lp-200 text-black-lp-300 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "nearly-expired":
        chip =
          "bg-yellow-lp-200 text-yellow-lp-100 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "inactive":
      case "expired":
        chip =
          "bg-red-lp-600 text-red-lp-500 rounded-full px-2 text-12px xxl:text-14px";
        break;
      case "active":
        chip =
          "bg-green-lp-300 text-green-lp-200 rounded-full px-2 text-12px xxl:text-14px";
        break;
      default:
        break;
    }
    return chip;
  }

  stringToArray(data: string) {
    const res = data.split(",");
    return res;
  }

  formatJsonToString(data: string) {
    const res = data.split("_").join(" ");
    return this.convertToUppercase(res);
  }

  convertToUppercase(value: string) {
    const tmp = value.toLowerCase();
    let res = "";
    const convertCapital: any = {
      wa: "WA",
      sms: "SMS",
      cod: "COD",
      pos: "POS",
      dfod: "DFOD"
    };
    Object.keys(convertCapital).forEach(e => {
      if (tmp.includes(e)) {
        res = tmp.replaceAll(e, convertCapital[e]);
      }
    });
    return res || value;
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  get periodeDate() {
    return `${formatDateWithoutTime(
      this.detailData.msgConfSchedulePeriodeStart,
      true
    )} - ${formatDateWithoutTime(
      this.detailData.msgConfSchedulePeriodeEnd,
      true
    )}`;
  }

  get SLAValue() {
    if (this.detailData.msgConfSla === "on_sla,over_sla") {
      return "On SLA, Over SLA";
    }

    if (this.detailData.msgConfSla === "over_sla,on_sla") {
      return "Over SLA, On SLA";
    }

    if (this.detailData.msgConfSla === "on_sla") {
      return "On SLA";
    }

    if (this.detailData.msgConfSla === "over_sla") {
      return "Over SLA";
    }

    return "-";
  }

  // error
  get isLoading() {
    return MessagingServiceConfigurationController.isLoading;
  }
  get errorCause() {
    return MessagingServiceConfigurationController.errorCause;
  }
}
</script>
