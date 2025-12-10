<template>
  <DetailLayout
    scrollSidebar
    customClass="px-0"
    :onBack="goBack"
    title="Detail Hub"
    :loading="isLoading"
    :error="isError"
    :errorType="errorCause"
    :onTryAgain="() => {}"
  >
  <template #data>
      <!-- Detail Hub -->
      <div class="space-y-6 ml-4">
        <Title label="Detail Hub" />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-1/2"
            label="Kode Hub"
            :value="hubData?.hubCode"
          />
          <DataWrapper
            class="w-1/2 capitalize"
            label="Nama Hub"
            :value="hubData.hubName"
          />
          <DataWrapper
            class="w-1/2"
            label="Kota Hub"
            :value="hubData.originCity"
          />
          <DataWrapper
            class="w-1/2"
            label="Alamat"
            :value="hubData.hubAddress"
          />
          <DataWrapper
            class="w-1/2 capitalize"
            label="Kecamatan, Kota"
            :value="hubData.hubDistrict"
          />
          <DataWrapper
            class="w-1/2"
            label="No. Handphone"
            :value="hubData.hubPhoneNumber"
          />
        </div>
      </div>
      <div class="py-3 pr-6">
        <hr />
      </div>

      <!-- Detail Kargo -->
      <div class="space-y-6 ml-4">
        <Title label="Informasi Kontak" />
        <div class="flex gap-y-6 flex-row flex-wrap">
          <DataWrapper
            class="w-1/2"
            label="Nama"
            :value="hubData.hubContactPersonName"
          />
          <DataWrapper
            class="w-1/2"
            label="No. Handphone"
            :value="hubData.hubContactPersonPhoneNumber"
          />
          <DataWrapper
            class="w-1/2"
            label="Email"
            :value="hubData.hubContactPersonEmail"
          />
        </div>
      </div>
    </template>
    <template #sub-data>
      <DataWrapper label="Status Hub">
        <div class="mt-2">
          <span
            :class="hubDataStatus == 'Aktif' ? 'bg-green-lp-300 text-green-lp-400' : 'bg-red-lp-600 text-red-lp-200'"
            class="px-2 py-0.5 font-medium rounded-2xl mt-6"
          >
            {{ hubDataStatus }}
          </span>
        </div>
      </DataWrapper>

      <DataWrapper
        label="Tanggal Dibuat"
        :value="'28 Juli 2020, 08:21 WIB'"
        :caption="'John Doe'"
      />

      <DataWrapper
        label="Terakhir Diperbarui"
        :value="'28 Juli 2020, 08:21 WIB'"
        :caption="'John Doe'"
      />

      <LpButton
          v-if="isEditAble"
          title="Ubah"
          @click="goToEdit"
          outline
          customClass="w-40 mt-6"
          textColor="red-lp-100"
        />
      <div class="py-1">
        <hr />
      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import DetailLayout from "@/app/ui/layout/detail-layout.vue";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { Hub } from "@/domain/entities/Hub";
import { checkRolePermission } from "@/app/infrastructures/misc/Utils";
import { PARTNER_MANAGEMENT } from "@/app/infrastructures/misc/RolePermission";

@Options({
  components: {
    DetailLayout,
    Title
  },
  computed: {
    isEditAble() {
      return checkRolePermission(PARTNER_MANAGEMENT.EDIT);
    }
  }
})

export default class Detail extends Vue {
  get hubData() {
    //dummy data
    return new Hub({
      hubId: this.hubNo,
      hubName: "Hub 1",
      hubCode: "HP1",
      originCity: "Jakarta",
      consolidator: "PT Lion Express",
      hubAddress: "Jl. Kedoya Agave Raya No.55, Kedoya Sel., Kec. Kb. Jeruk, Kota Jakarta Barat",
      hubDistrict: "Kebon Jeruk",
      hubPhoneNumber: "081234567890",
      hubContactPersonName: "John Dhoe",
      hubContactPersonPhoneNumber: "081234567890",
      hubContactPersonEmail: "johndhoe@mail.com",
      status: "Aktif",
      isActive: true
    });
  }

  get hubDataStatus() {
    //dummy data
    return this.hubData.isActive ? "Aktif" : "Tidak Aktif";
  }

  get hubNo(): any {
    return decodeURIComponent(String(this.$route.params?.id));
  }

  get isLoading() {
    return LocationController.isLoading;
  }

  get isError() {
    return LocationController.isError;
  }

  get errorCause() {
    return LocationController.isErrorCauseCity;
  }

  // route navigatiion
  goBack() {
    this.$router.push(`/partner/hub`);
  }
  goToEdit() {
    this.$router.push(`/partner/hub/${this.hubNo}/edit`);
  }
}
</script>