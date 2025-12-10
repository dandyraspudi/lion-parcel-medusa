<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="detailData.name"
    :loading="apiDetailData.loading"
    :error="!!apiDetailData.errorType"
    :errorType="apiDetailData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="flex gap-y-6 flex-col">
        <DataWrapper class="w-1/2" label="ID Banner" :value="detailData.id" />
        <DataWrapper
          class="w-1/2"
          label="Banner Name"
          :value="detailData.name"
        />
        <DataWrapper
          class="w-1/2"
          label="Tanggal Mulai"
          :value="detailData.formatStartDate"
        />
        <DataWrapper
          class="w-1/2"
          label="Tanggal Berakhir"
          :value="detailData.formatEndDate"
        />
        <DataWrapper class="w-1/2" label="Tambah URL" :value="detailData.url" />
        <DataWrapper
          class="w-1/2"
          label="Priority"
          :value="detailData.priority"
        />
        <DataWrapper
          class="w-1/2 capitalize"
          label="Target Terpilih"
          :value="roleTarget"
        />
        <Title v-if="detailData.image" label="Banner" :fontSize="14" />
        <img
          v-if="detailData.image"
          :src="detailData.image"
          class="w-7/12"
          alt="banner-config-image"
        />
      </div>
      <div class="py-1 mr-2">
        <hr />
      </div>
    </template>

    <template #sub-data>
      <DataWrapper label="Status">
        <ChipsV2 :label="detailData.status" />
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="detailData.formatCreatedAt"
        :caption="detailData.createdBy"
      />
      <DataWrapper
        label="Tanggal Diubah"
        :value="detailData.formatUpdatedAt"
        :caption="detailData.updatedBy"
      />
      <LpButton
        v-show="isEditAble"
        title="Ubah"
        customClass="w-1/2"
        @click="goToEdit"
        outline
        textColor="red-lp-100"
      />
      <div class="pt-2 pb-4 mr-4">
        <hr />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { CMSBannerController } from "@/app/ui/controllers/CMSBannerController";
import { Vue } from "vue-class-component";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { CMS_BANNER } from "@/app/infrastructures/misc/RolePermission";
import { ApiStateData } from "@/domain/entities/Api";
import { BannerConfigData } from "@/domain/entities/BannerConfig";

export default class DetailCMSBanner extends Vue {
  get isEditAble() {
    return checkRolePermission(CMS_BANNER.EDIT);
  }

  goBack() {
    this.$router.push(`/cms-banner`);
  }

  mounted() {
    this.fetchDetail();
  }

  get id(): number {
    return Number(this.$route.params.id);
  }

  apiDetailData = new ApiStateData();
  detailData = new BannerConfigData();

  async fetchDetail() {
    try {
      this.apiDetailData.loading = true;
      this.detailData = await CMSBannerController.getBannerDetail(this.id);
      this.apiDetailData.errorType = "";
    } catch (error) {
      this.apiDetailData.errorType = parsingErrorResponse(error).type;
    } finally {
      this.apiDetailData.loading = false;
    }
  }
  get roleTarget() {
    if (!String(this.detailData.target)) return "";
    return String(this.detailData.target).replaceAll(",", ", ");
  }

  goToEdit() {
    this.$router.push(`/cms-banner/${this.id}/edit`);
  }
}
</script>

<style></style>
