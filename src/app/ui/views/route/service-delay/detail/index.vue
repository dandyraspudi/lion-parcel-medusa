<!-- eslint-disable vue/no-parsing-error -->
<template>
  <DetailLayout
    :onBack="goBack"
    :title="detailData.name"
    custom-class="px-0"
    :loading="detailEntities.loading"
    :error="!!detailEntities.message"
    :errorType="detailEntities.message"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <div class="space-y-6 px-4 w-3/4">
        <Title label="Detail Area Keterlambatan" />
        <div class="grid grid-cols-2 gap-6">
          <DataWrapper label="ID" :value="detailData.id" />
          <DataWrapper label="Nama Kendala" :value="detailData.name" />
          <DataWrapper label="3LC" :value="detailData.cityCode" />
          <DataWrapper label="Kecamatan" :value="detailData.allDistrict ? 'Semua Kecamatan' : detailData.districts" />
          <DataWrapper
            label="Catatan"
            :value="detailData.remarks"
            class="col-span-2"
          />
          <DataWrapper
            label="Tanggal Mulai"
            :value="
              detailData.formatDate
                ? detailData.formatDate(detailData.startDate)
                : ''
            "
          />
          <DataWrapper
            label="Tanggal Berakhir"
            :value="
              detailData.formatDate
                ? detailData.formatDate(detailData.endDate)
                : ''
            "
          />
        </div>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper label="Status">
        <ChipsV2 :label="detailData.statusData" />
      </DataWrapper>
      <DataWrapper
        label="Tanggal Dibuat"
        :value="
          detailData.formatDate
            ? detailData.formatDate(detailData.createdAt)
            : ''
        "
        :caption="detailData.createdBy"
      />
      <DataWrapper
        label="Tanggal Diubah"
        :value="
          detailData.formatDate
            ? detailData.formatDate(detailData.updatedAt)
            : ''
        "
        :caption="detailData.updatedBy"
      />
      <LpButton
        v-if="isEditable"
        title="Ubah"
        @click="goEdit"
        custom-class="w-44"
        textColor="red-lp-100"
        outline
      />
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";
import { ResponsePayloadV2 } from "@/domain/entities/ResponsePayload";
import { ServiceDelayDetail } from "@/domain/entities/ServiceDelay";
import { ServiceDelayController } from "@/app/ui/controllers/ServiceDelayController";
import {
  checkRolePermission,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import { SERVICE_DELAY } from "@/app/infrastructures/misc/RolePermission";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";

export default class ServiceDelayAdd extends Vue {
  get id(): number {
    return Number(this.$route.params?.id);
  }

  detailEntities = new ResponsePayloadV2();
  get detailData(): ServiceDelayDetail {
    return this.detailEntities.data;
  }
  async fetchDetail(): Promise<void> {
    try {
      this.detailEntities.loading = true;
      this.detailEntities = await ServiceDelayController.getDetail(this.id);
    } catch (error) {
      const errorEntities: ErrorMessageEntities = parsingErrorResponse(error);
      this.detailEntities.message = errorEntities.type;
    } finally {
      this.detailEntities.loading = false;
    }
  }

  mounted() {
    this.fetchDetail();
  }

  goBack(): void {
    this.$router.push("/network/service-delay");
  }
  goEdit(): void {
    this.$router.push(`/network/service-delay/${this.id}/edit`);
  }

  get isEditable(): boolean {
    return checkRolePermission(SERVICE_DELAY.EDIT);
  }
}
</script>
