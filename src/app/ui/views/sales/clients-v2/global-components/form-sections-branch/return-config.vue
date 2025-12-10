<template>
  <section>
    <div
      class="flex flex-col gap-4 px-3 py-5 rounded-xl border border-gray-lp-1300"
    >
      <div class="w-full flex flex-row gap-4 content-center">
        <div class="flex flex-grow">
          <Title
            class="content-center"
            :fontSize="20"
            label="Konfigurasi retur"
          />
        </div>
        <div class="content-center">
          <Toggle
            :onChange="onUpdateStatus"
            v-model="modelValue.isActive"
            textActive=""
            textInactive=""
          />
        </div>
      </div>

      <!-- FORM SECTION -->
      <div v-if="modelValue.isActive" class="flex flex-col gap-4">
        <div class="w-full flex flex-row gap-4">
          <div class="w-full flex-1">
            <DataWrapper optional label="Batas konfirmasi retur" :fontSize="14">
              <LpInput
                type="number"
                placeholder="Masukkan batas konfirmasi retur"
                v-model="modelValue.limitConfirm"
                suffix="Hari"
              />
            </DataWrapper>
          </div>
          <div class="w-full flex-1">
            <DataWrapper label="Alasan retur perlu dikonfirmasi" optional :fontSize="14">
              <div class="mt-2"/>
              <MultipleSelectSearch
                :options="reasonList"
                v-model="modelValue.returnConfigReasonIds"
                modalTitle="Return Reason List"
                keyName="name"
                keyValue="value"
                placeholder="Pilih alasan"
                custom-display-all="Semua alasan"
                @filter="onSearchAddObject"
              />
            </DataWrapper>
          </div>
        </div>
      </div>
      <!-- END FORM SECTION -->
    </div>
  </section>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";

export type ReturnConfigProp = {
  isActive: boolean;
  limitConfirm: string;
  returnConfigReasonIds: Array<any>; // [{ name: "Semua alasan"; value: "all" }]
};

class Props {
  modelValue = prop<ReturnConfigProp>({
    required: true,
    default: Object,
  });
}

@Options({
  emits: ["update:modelValue", "update:error"],
})
export default class ClientBranchSection extends Vue.with(Props) {
  mounted() {
    PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "",
        reasonStatus: "active",
        isCreateTicketSf: true,
      })
    );
  }

  onUpdateStatus() {
    this.modelValue.isActive = !this.modelValue.isActive;
    this.$emit("update:modelValue", {
      ...this.modelValue,
      isActive: this.modelValue.isActive,
    });
  }

  //return config
  searchReason = "";
  onSearchAddObject(value: string) {
    this.searchReason = value;
  }

  get reasonList() {
    if (!PodDexController.reasonList.length) return [];

    const ListReason = [
      {
        name: "Semua alasan",
        value: "all",
      },
    ];

    return [
      ...ListReason,
      ...PodDexController.reasonList.map((item) => {
        return {
          name: item.statusCode + " - " + item.reasonDescription,
          value: item.reasonId,
        };
      }),
    ].filter((reason) =>
      reason.name
        .toLocaleLowerCase()
        .includes(this.searchReason.toLocaleLowerCase())
    );
  }
}
</script>