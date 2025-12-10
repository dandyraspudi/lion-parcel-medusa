<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="detailConfiguration.name"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="() => getDetailKejarCuanConfiguration(id)"
  >
    <template #data>
      <div class="space-y-4 ml-4 pb-5">
        <Title label="Detail Program" class="text-20px" />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-full text-14px"
            label="ID Program"
            :value="detailConfiguration.id"
          />
          <DataWrapper
            class="w-1/2 text-14px"
            label="Nama Program"
            :value="detailConfiguration.name"
          />
          <DataWrapper
            class="w-1/2 text-14px"
            label="Tanggal Berlaku"
            :value="validDate"
          />
          <DataWrapper
            class="w-1/2 text-14px"
            label="Min. Penghasilan"
            :value="minimumRevenue"
          />
          <DataWrapper
            class="w-1/2 text-14px"
            label="Maks. Penghasilan"
            :value="maximumRevenue"
          />
          <DataWrapper
            class="w-full text-14px"
            label="Berlaku Untuk"
            :value="detailConfiguration.appliedTo"
          />
        </div>
        <div class="py-3 mr-6">
          <hr />
        </div>
        <Title label="Milestone" class="text-20px" />
        <div class="pb-2 pr-6">
          <TableV2
            :isNoPaddingBottom="true"
            :borderTop="false"
            :borderBottom="false"
            :data="detailConfiguration.milestones"
            :columns="columns"
            hidePagination
          />
        </div>
        <div class="mr-6">
          <hr />
        </div>
        <Title label="Syarat & Ketentuan" class="text-20px" />
        <DataWrapper
          class="w-11/12 mt-4 text-14px"
          style="white-space: pre-line"
          :value="detailConfiguration.termsAndConditions"
        />
      </div>
    </template>

    <template #sub-data>
      <DataWrapper class="w-full text-14px" label="Status Program">
        <div class="flex flex-row capitalize mt-1 text-14px">
          <div :class="onChipStatus(detailConfiguration.status)">
            {{ detailConfiguration.status }}
          </div>
          <div
            @click="handleModalStop(true)"
            class="text-14px text-red-lp-100 font-normal ml-3 cursor-pointer"
            v-if="detailConfiguration.status === 'active'"
          >
            Hentikan
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="w-full" label="Tanggal Diubah">
        <div class="flex flex-col my-1 text-14px">
          <div class="text-left">
            {{ formatDate(detailConfiguration.updatedAt) }}
            <div class="text-gray-lp-600">
              {{ detailConfiguration.updatedBy || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <DataWrapper class="w-full" label="Tanggal Dibuat">
        <div class="flex flex-col my-1 text-14px">
          <div class="text-left">
            {{ formatDate(detailConfiguration.createdAt) }}
            <div class="text-gray-lp-600">
              {{ detailConfiguration.createdBy || "-" }}
            </div>
          </div>
        </div>
      </DataWrapper>
      <div class="py-2">
        <hr />
      </div>
      <LpButton
        v-if="ableToEdit"
        title="Ubah"
        textColor="white"
        @click="goToEdit(id)"
      />
    </template>
  </DetailLayout>

  <Modal
    v-show="showModalStopProgram"
    :on-submit="() => updateStatusProgram()"
    :on-close="() => handleModalStop(false)"
    title="Konfirmasi Penghentian"
    message="Jika program dihentikan, maka perhitungan penghasilan terakhir akan tercatat pada hari kemarin jam 23:59."
    image="stop-program"
    textSuccess="Hentikan"
    textCancel="Kembali"
    class="px-8"
  />

  <Notification
    v-model="notification"
    isCustom
    :message="customStyles.message"
    :customStyles="customStyles"
    :icon="customStyles.icon"
    :isAutoDisplay="false"
    isAutoClose
    :timeout="3"
    :class="customStyles.width"
    :showIconClose="true"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { MessagingServiceConfigurationListData } from "@/domain/entities/MessagingServiceConfiguration";
import {
  formatDate,
  formatDateWithoutTime,
  formatPrice,
  formatPriceRP
} from "@/app/infrastructures/misc/Utils";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import Notification from "@/app/ui/components/notification/index.vue";
import { KejarCuanConfigurationController } from "../../controllers/KejarCuanConfigurationController";

@Options({
  components: {
    DetailLayout,
    Title,
    Notification
  }
})
export default class DetailConfiguration extends Vue {
  mounted() {
    this.getDetailKejarCuanConfiguration(this.id);
  }

  get id() {
    return +this.$route.params.id;
  }

  getDetailKejarCuanConfiguration(id: number) {
    return KejarCuanConfigurationController.getDetailKejarCuanConfiguration(id);
  }

  get minimumRevenue() {
    return formatPriceRP(
      Number(this.detailConfiguration.minimumRevenue.replace(",", "."))
    );
  }

  get maximumRevenue() {
    return formatPriceRP(
      Number(this.detailConfiguration.maximumRevenue.replace(",", "."))
    );
  }

  // table
  columns = [
    {
      name: "Nama Milestone",
      styleHead: "text-left whitespace-no-wrap",
      render: (item: any) =>
        `<span class="font-normal text-black-lp-300 whitespace-no-wrap">${item.mileStoneName}</span>`
    },
    {
      name: "Batas Penghasilan",
      styleHead: "text-left whitespace-no-wrap",
      render: (item: any) =>
        `<span class="font-normal text-black-lp-300">${formatPriceRP(
          Number(item.mileStoneLimitReach.replace(",", "."))
        )}</span>`
    },
    {
      name: "Tipe Hadiah",
      styleHead: "text-left whitespace-no-wrap",
      render: (item: any) =>
        `<span class="font-normal text-black-lp-300 capitalize">${item.mileStonePrizeType}</span>`
    },
    {
      name: "Rincian Hadiah",
      styleHead: "w-1/3 text-left whitespace-no-wrap",
      render: (item: any) =>
        `<span class="font-normal text-black-lp-300 capitalize">${
          item.mileStonePrizeType.toLowerCase() === "uang"
            ? formatPrice(+item.mileStonePrizeDescription.replace(",", "."))
            : item.mileStonePrizeDescription
        }</span>`
    }
  ];

  // notification
  notification = false;
  notificationType = "";
  setNotification() {
    this.notification = false;

    setTimeout(() => {
      this.notification = true;
    }, 15);
  }

  get customStyles() {
    if (this.notificationType === "success") {
      return {
        background: "bg-green-lp-400",
        text: "text-white",
        icon: "snackbar-success",
        message: `Anda berhasil memberhentikan program ${this.detailConfiguration.name}`,
        width: "w-400px"
      };
    }
    return {
      background: "bg-white",
      text: "text-black-lp-200"
    };
  }

  get detailConfiguration() {
    return KejarCuanConfigurationController.detailKejarCuan;
  }

  get validDate() {
    return `${formatDateWithoutTime(
      this.detailConfiguration.validStartDate
    )} - ${formatDateWithoutTime(this.detailConfiguration.validEndDate)}`;
  }

  showModalStopProgram = false;

  handleModalStop(boolean: boolean) {
    this.showModalStopProgram = boolean;
  }

  async updateStatusProgram() {
    this.handleModalStop(false);
    const action = await KejarCuanConfigurationController.forceStopKejarCuanConfiguration(
      {
        id: this.detailConfiguration.id
      }
    );
    if (action) {
      this.notificationType = "success";
      this.setNotification();
      this.getDetailKejarCuanConfiguration(this.id);
    }
  }

  get ableToEdit() {
    let isAble = false;
    switch (this.detailConfiguration.status) {
      case "active":
      case "waiting":
        isAble = true;
        break;
      default:
        break;
    }
    return isAble;
  }

  // route navigatiion
  goBack() {
    this.$router.push("/admin/kejar-cuan-configuration");
  }
  goToEdit(id: any) {
    this.$router.push(`/admin/kejar-cuan-configuration/${id}/edit`);
  }

  get detailData(): MessagingServiceConfigurationListData {
    return MessagingServiceConfigurationController.messageServiceDetail;
  }

  onChipStatus(status: string) {
    let chip = "";
    switch (status) {
      case "waiting":
        chip =
          "bg-gray-lp-200 text-black-lp-300 rounded-full px-2 text-14px xxl:text-16px";
        break;
      case "expired":
        chip =
          "bg-red-lp-600 text-red-lp-500 font-semibold rounded-full px-2 text-14px xxl:text-16px";
        break;
      case "active":
        chip =
          "bg-green-lp-300 text-green-lp-200 font-semibold rounded-full px-2 text-14px xxl:text-16px";
        break;
      default:
        break;
    }
    return chip;
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  // error
  get isLoading() {
    return KejarCuanConfigurationController.isLoadingDetail;
  }

  get isError() {
    return KejarCuanConfigurationController.isErrorDetail;
  }
  get errorCause() {
    return KejarCuanConfigurationController.errorCauseDetail;
  }
}
</script>
