<template>
  <Dialog
    id="modal-v3"
    v-model:visible="visible"
    modal
    blockScroll
    :showHeader="false"
    :style="{ width: '600px' }"
  >
    <div
      class="bg-white rounded-xl shadow-lg w-[640px] max-h-[80vh] flex flex-col overflow-hidden"
    >
      <!-- Header -->
      <div
        class="flex justify-between items-center px-6 py-4 border-b border-gray-200"
      >
        <h2 class="text-base font-semibold">Total {{ sttList.length }} STT</h2>
        <button
          @click="close"
          class="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100"
        >
          ✕
        </button>
      </div>

      <!-- Table -->
      <div class="overflow-y-auto flex-1">
        <table class="w-full text-sm text-left">
          <thead class="bg-gray-100 sticky top-0">
            <tr>
              <th class="px-6 py-3 w-6">No.</th>
              <th class="px-6 py-3">No. STT</th>
              <th class="px-6 py-3 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in sttList"
              :key="index"
              class="border-t border-gray-100 font-light"
            >
              <td class="px-6 py-3">{{ index + 1 }}</td>
              <td class="px-6 py-3">{{ item.sttNo }}</td>
              <td class="px-6 py-3 text-right">
                {{ formatCurrency(item.amount) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </Dialog>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import ModalV3 from "@/app/ui/components/modal/modal-v3.vue";
import Dialog from "primevue/dialog";
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";

class Props {
  modelValue = prop<boolean>({
    required: true,
    default: false,
    type: Boolean
  });
  sttList = prop<any[]>({
    type: Array as () => any[],
    default: () => []
  });
}

@Options({
  name: "SttDetailModal",
  emits: ["close"],
  components: {
    ModalV3,
    Dialog
  }
})
export default class SttDetailModal extends Vue.with(Props) {
  get visible() {
    return this.modelValue;
  }
  close() {
    this.$emit("close");
  }

  get totalNominal(): number {
    return (this.sttList || []).reduce(
      (sum: number, item: any) => sum + item.nominal,
      0
    );
  }

  formatCurrency(value: number): string {
    return formatPriceRP(value);
  }
}
</script>
