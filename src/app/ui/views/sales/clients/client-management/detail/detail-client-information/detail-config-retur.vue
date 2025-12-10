<template>
  <div class="py-3">
    <div class="border-b-2"></div>
  </div>
  <Title label="Konfigurasi retur" />
  <DataWrapper
    class="w-1/2 py-2"
    label="Batas konfirmasi retur"
    :value="detailData.returnConfigLimit + ' hari'"
    v-if="detailData.isReturnConfig"
  />
  <DataWrapper
    class="w-1/2 py-2"
    label="Alasan retur perlu dikonfirmasi"
    :value="getReasonList(detailData.returnConfigReasonIds)"
    v-if="detailData.isReturnConfig"
  >
    <div class="flex flex-wrap gap-2 pt-2">
      <Chips
        v-for="(reason, id) of getReasonList(detailData.returnConfigReasonIds)"
        :key="id"
        :label="reason"
      />
    </div>
  </DataWrapper>
  <div v-if="!detailData.isReturnConfig" class="text-14px font-semibold text-gray-lp-300">
    Tidak ada konfigurasi
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";

class Props {
  detailData = prop<DetailClientManagement>({
    required: true,
    default: new DetailClientManagement(),
  });
}
@Options({
  components: {
    Title,
  },
})
export default class DetailBankInformation extends Vue.with(Props) {
  mounted() {
    PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "",
        reasonStatus: "active",
        isCreateTicketSf: true,
      })
    );
  }

  getReasonList(val: string) {
    const ListReason = PodDexController.reasonList.map((item) => {
      return {
        name: item.statusCode + " - " + item.reasonDescription,
        value: item.reasonId,
      };
    });

    if (val === "all") {
      return ["Semua alasan"];
    } else {
      const ids = val.split(",").map(Number);
      const reasons = ListReason.filter((item) => ids.includes(item.value));
      return reasons.map((item) => item.name);
    }
  }
}
</script>
