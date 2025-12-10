<template>
  <div class="border rounded-lg shadow-sm bg-white">
    <!-- Header -->
    <div
      class="flex items-center justify-between px-4 py-3 border-b cursor-pointer"
      @click="toggleExpand"
    >
      <div class="flex items-center space-x-2">
        <img
          src="@/app/ui/assets/svg/history-reconcile.svg"
          alt="riwayat"
          class="w-4 h-4 mr-1"
        />
        <span class="font-semibold text-14px">Riwayat setor</span>
      </div>
      <img
        src="@/app/ui/assets/svg/chevron-down-new.svg"
        alt="chevron"
        class="w-4 h-4 inline-block transform transition-transform duration-300"
        :class="{ 'rotate-180': expanded }"
      />
    </div>

    <!-- Table -->
    <div v-if="expanded" class="divide-y">
      <div
        v-for="(item, idx) in histories"
        :key="idx"
        class="px-4 py-3 flex flex-col space-y-1"
      >
        <div
          class="grid text-sm items-start gap-5"
          style="grid-template-columns: 70px 100px 140px 130px 330px;"
        >
          <div class="space-y-1">
            <p class="text-gray-lp-2700">Waktu</p>
            <p class="font-semibold text-black">
              {{ valueTime(item.updatedAt) }} WIB
            </p>
          </div>
          <div class="space-y-1">
            <p class="text-gray-lp-2700">Jumlah uang yang disetor</p>
            <p class="font-semibold text-black">{{ formatDisplayAmount(item.amount) }}</p>
          </div>
          <div class="space-y-1">
            <p class="text-gray-lp-2700">Total STT</p>
            <p class="font-semibold text-black">
              {{ item.stt.length }} STT •
              <a
                href="#"
                class="text-blue-600 hover:underline cursor-pointer"
                @click="() => showModalStt(item.stt)"
                >Lihat detail</a>
            </p>
          </div>
          <div class="space-y-1">
            <p class="text-gray-lp-2700">Foto</p>
            <div v-if="!item.photos.length">-</div>
            <a
              v-else
              href="#"
              class="text-blue-600 hover:underline font-semibold"
              @click="() => showModalPreviewImage(item.photos)"
            >
              Lihat {{ item.photos.length }} bukti foto
          </a>
          </div>
          <div class="space-y-1">
            <p class="text-gray-lp-2700">Catatan</p>
            <p class="text-sm font-semibold text-black break-all">{{ item.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { formatPriceRP } from "@/app/infrastructures/misc/Utils";
import { CodReconcileController } from "@/app/ui/controllers/CodReconcileController";
import { CourierHistory } from "@/domain/entities/CodReconcile";
import moment from "moment";
import { Options, Vue } from "vue-class-component";

@Options({
  props: {
    histories: {
      type: Array as () => CourierHistory[],
      required: true
    }
  },
  emits: ["showModal", "showModalPreviewImage"],
})
export default class RiwayatSetor extends Vue {
  expanded = false;
  showModalStt(data: any) {
    this.$emit("showModal");
    CodReconcileController.setCourierDetailStt(data);
  }

  showModalPreviewImage(data: any) {
    this.$emit("showModalPreviewImage");
    CodReconcileController.setPreviewImageDetailStt(data);
  }

  // Props
  histories!: CourierHistory[];

  toggleExpand() {
    this.expanded = !this.expanded;
  }

  valueTime(dateTime: any) {
    return moment(dateTime).format("HH:mm");
  }

  formatDisplayAmount(amount: number) {
    return formatPriceRP(amount);
  }
}
</script>
