<template>
  <Card class="p-3 flex flex-col gap-y-3" rounded="2xl">
    <div class="flex gap-6 justify-between items-center">
      <div class="text-black-lp-200">
        <div class="text-xl font-bold">Dashboard Hanging BKD</div>
        <div class="flex gap-1">
          <img
            src="@/app/ui/assets/svg/announce-hanging.svg"
            alt="announce-hanging"
          />
          <div class="text-xs">
            STT hanging
            <span class="text-black-lp-200 font-bold text-sm">≥ 3hari</span>
            pada
            <span class="text-black-lp-200 font-bold text-sm">
              BKD, STT ADJUSTED, PUP
            </span>
            harus segera di
            <span class="text-black-lp-200 font-bold text-sm">
              STI.
            </span>
          </div>
        </div>
      </div>

      <div>
        <div class="mb-2 flex text-green-lp-100 gap-1 text-sm">
          <img src="@/app/ui/assets/svg/sync-hanging.svg" alt="sync-hanging" />
          <span class="font-semibold mr-0.5">Sync terakhir</span>
          <span class="italic">
            {{ formatDate(data.lastSync, "DD MMMM YYYY, HH:mm") }}
          </span>
        </div>

        <div class="flex gap-2 justify-end">
          <button
            id="btn-search-stt-hanging-bkd-pos"
            class="flex items-center text-sm bg-red-lp-100 text-white px-4 py-2 rounded-md font-semibold"
            @click="$router.push('/cari-stt/scan')"
          >
            <img src="@/app/ui/assets/svg/scan-hanging.svg" class="w-4 mr-2" />
            Cari STT
          </button>

          <button
            id="btn-history-hanging-bkd-pos"
            class="flex items-center text-sm bg-white text-red-lp-100 px-4 py-2 rounded-md font-semibold border border-red-lp-100"
            @click="$router.push('/dashboard/history-hanging-bkd-pos')"
          >
            <img src="@/app/ui/assets/svg/history-hanging.svg" class="mr-2" />
            Riwayat
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-4 gap-2">
      <div v-for="(c, i) in cardData" :key="i" class="flex flex-col gap-2">
        <div
          class="flex flex-col pt-3 gap-2 rounded-2xl justify-between bg-white border border-b-0 border-gray-lp-1400"
          :class="!i ? 'class-activity' : ''"
        >
          <div class="flex flex-col gap-2 px-3">
            <div
              class="flex text-sm text-gray-lp-300 items-center justify-center"
            >
              <img :src="c.icon" :alt="c.alt" class="mr-2" />
              <span class="text-black-lp-200 px-1" v-html="c.label" />
            </div>

            <div
              class="flex justify-center font-bold h-16 items-center"
              :class="
                !i ? 'text-red-lp-2000 text-5xl' : 'text-black-lp-200 text-34px'
              "
            >
              {{ c.pending }}
            </div>
          </div>
          <div
            class="class-bottom-card text-black-lp-200 px-3 py-1 rounded-2xl flex justify-center items-center text-xs"
          >
            <span class="text-sm font-bold"> {{ c.done }}</span
            >/{{ c.total }}
            {{ !i ? "Aktivitas sudah dilakukan" : "sudah proses hari ini" }}
          </div>
        </div>
      </div>
    </div>
  </Card>
</template>

<script lang="ts">
import { formatDate } from "@/app/infrastructures/misc/Utils";
import { HangingBookingPosSummary } from "@/domain/entities/HangingOutgoing";
import { computed, defineComponent, toRefs } from "vue";

export default defineComponent({
  name: "TabHangingBkdPos",
  props: {
    data: {
      type: HangingBookingPosSummary,
      default: new HangingBookingPosSummary(),
      required: true
    }
  },

  setup(props) {
    // ✅ Destructure with reactivity
    const { data } = toRefs(props);

    const cardData = computed(() => {
      const { activities, byLabel } = data.value;

      const cardStyle: { [key: string]: any } = {
        "Admin POS": {
          icon: require("@/app/ui/assets/svg/ic_pic.svg"),
          alt: "total-admin-pos",
          label: "Total <b>Admin POS</b>"
        },
        BKD: {
          icon: require("@/app/ui/assets/svg/box-bkd.svg"),
          alt: "total-stt-bkd",
          label: "Total STT <b>BKD</b>"
        },
        PUP: {
          icon: require("@/app/ui/assets/svg/truck-pup.svg"),
          alt: "total-stt-pup",
          label: "Total STT <b>PUP</b>"
        }
      };

      const byLabelData = byLabel.map((item) => ({
        ...item,
        ...cardStyle[item.label]
      }));

      return [
        {
          icon: require("@/app/ui/assets/svg/total-active-awb-hanging.svg"),
          alt: "total-active-bkd-pos",
          label: "Total Aktivitas yang harus di lakukan",
          pending: activities.pending,
          done: activities.done,
          total: activities.total
        },
        ...byLabelData
      ];
    });

    // ✅ Return only what's needed in template
    return {
      cardData,
      formatDate
    };
  }
});
</script>

<style scoped>
.class-activity {
  background: linear-gradient(
    119.5deg,
    rgba(160, 233, 229, 0.5) 0%,
    rgba(200, 240, 238, 0.5) 52.64%,
    rgba(92, 205, 199, 0.5) 107.34%
  );
}
.class-bottom-card {
  background: linear-gradient(90deg, #d2ffef 0%, #ffffff 100%);
  border: 1px solid rgba(192, 235, 207, 1);
}
</style>
