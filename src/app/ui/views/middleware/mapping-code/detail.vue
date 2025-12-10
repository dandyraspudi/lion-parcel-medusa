<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    :title="title"
    :loading="apiGetData.loading"
    :error="!!apiGetData.errorType"
    :errorType="apiGetData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #data>
      <Title label="Detail Klien" />
      <DataWrapper
        label="ID"
        :value="detail.id"
      />

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-6/12"
          label="Nama Pengguna"
          :value="detail.username"
        />
      </div>

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-6/12"
          label="Kode Eksternal Klien Branch"
          :value="detail.clientCode"
        />
        <DataWrapper
          class="w-6/12"
          label="Kode Klien Branch"
          :value="detail.clientCodeGenesis"
        />
      </div>

      <DataWrapper
        label="Kode Klien Parent"
        :value="detail.clientId"
      />

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-6/12"
          label="Nama Klien Branch"
          :value="detail.company"
        />
        <DataWrapper
          class="w-6/12"
          label="Kota Klien"
          :value="detail.city"
        />
      </div>

      <DataWrapper
        label="Klien Crossdock"
        :value="detail.isClientCrossdocking ? 'YA' : 'TIDAK'"
      />

      <div class="flex gap-y-6 flex-row flex-wrap">
        <DataWrapper
          class="w-6/12"
          label="Kode Kota Klien"
          :value="detail.client3lc"
        />
        <DataWrapper
          class="w-6/12"
          label="ID Klien Branch"
          :value="detail.clientIdGenesis"
        />
      </div>

      <DataWrapper
        label="Webhook"
        :value="detail.webhook"
      />

      <DataWrapper
        label="Webhook Token"
        :value="detail.webhookToken"
      />
    </template>
    <template #sub-data>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Tanggal Dibuat</div>
        <div class="my-1 font-normal">
          {{ formatDate(detail.createdAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detail.createdBy }}
        </div>
      </div>
      <div class="text-black-lp-300 text-12px xxl:text-14px w-4/5">
        <div class="font-semibold">Tanggal Diubah</div>
        <div class="my-1 font-normal">
          {{ formatDate(detail.updatedAt) }}
        </div>
        <div class="text-gray-lp-500">
          {{ detail.updatedBy }}
        </div>
      </div>
      <div class="inline-flex flex-col">
        <LpButton
          customClass="px-1 sm:px-12 py-2.5 text-white"
          isWidthFull
          @click="goToEdit"
          title="Ubah"
        />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MiddlewareController } from "@/app/ui/controllers/MiddlewareController";
import { MiddlewareDetail } from "@/domain/entities/Middleware";
import { ApiStateData } from "@/domain/entities/Api";

@Options({
  components: {
    DetailLayout
  },
  computed: {}
})
export default class Detail extends Vue {
  apiGetData = new ApiStateData();
  mounted() {
    this.fetchDetail();
  }

  get id(): string {
    return this.$route.params.id.toString();
  }

  get title() {
    return this.detail.username;
  }

  goBack() {
    this.$router.push("/admin/middleware/mapping-code");
  }

  goToEdit() {
    this.$router.push(`/admin/middleware/mapping-code/edit/${this.id}`);
  }

  detail = new MiddlewareDetail()
  async fetchDetail() {
    this.apiGetData.loading = true;
    this.apiGetData.errorType = "";
    try {
      this.detail = await MiddlewareController.getDetailMiddleware({
        type: "mapping-code",
        id: Number(this.id)
      });
    } catch (err) {
      this.apiGetData.errorType = parsingErrorResponse(err).type;
    } finally {
      this.apiGetData.loading = false;
    }
  }

  formatDate(date: any) {
    return formatDate(date);
  }

}
</script>
