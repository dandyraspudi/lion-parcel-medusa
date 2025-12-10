<template>
  <div class="my-2">
    <!-- Skeleton state -->
    <div v-if="loading" class="flex flex-col gap-3">
      <div
        v-for="n in skeletonCount"
        :key="n"
        class="rounded-xl border border-gray-lp-1400 bg-white p-4 flex flex-col gap-4 animate-pulse"
      >
        <div class="flex justify-between items-start gap-6">
          <div class="flex flex-col gap-2 w-full">
            <Skeleton height="18px" width="35%" />
            <Skeleton height="14px" width="55%" />
          </div>
          <div class="flex flex-col items-end gap-2 w-40">
            <Skeleton height="16px" width="80%" />
            <Skeleton height="16px" width="60%" />
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <Skeleton v-for="i in 3" :key="i" height="32px" width="100%" />
        </div>
      </div>
    </div>

    <!-- Data state -->
    <div class="flex flex-col gap-y-2" v-else>
      <Accordion
        id="accordion-hanging-incoming"
        v-for="(item, index) in this.modelValue"
        :key="item.id"
        @tab-open="onTabOpen(item)"
        @tab-close="onTabClose(item)"
      >
        <AccordionTab>
          <template #header>
            <div class="flex flex-col w-full ml-auto font-montserrat">
              <div
                class="flex items-center w-full ml-auto justify-between gap-x-6 pr-2 font-montserrat"
              >
                <div class="flex flex-col gap-y-1">
                  <div
                    class="flex items-center gap-x-2 text-black-lp-200 font-bold text-base"
                  >
                    {{ `${index + 1}. ${mapActivityType(item).label}` }}
                    <img
                      :src="
                        require(`@/app/ui/assets/svg/${
                          mapActivityType(item).icon
                        }.svg`)
                      "
                      alt="icon-hanging"
                    />
                  </div>

                  <div
                    class="flex items-center gap-x-1 text-black-lp-200 font-bold text-sm"
                    :class="mapFollowUp(item).color"
                  >
                    <img
                      class="w-4"
                      :src="
                        require(`@/app/ui/assets/svg/${
                          mapFollowUp(item).icon
                        }.svg`)
                      "
                      alt="icon-folow-up"
                    />
                    {{ mapFollowUp(item).label }}
                    <div
                      v-if="
                        item.followUpStatus === 'sudah' &&
                          item.activityType !== 'follow_up_warehouse'
                      "
                      class="font-normal flex flex-row text-gray-lp-800 items-center"
                    >
                      (
                      <span class="text-black-lp-200 mr-0.5">{{
                        item.followUpByUsername
                      }}</span>
                      • {{ formatDateToString(item.followUpAt) }})
                    </div>
                  </div>
                </div>

                <div class="flex items-center justify-end gap-x-2 self-start">
                  <button
                    v-if="
                      item.activityType !== 'follow_up_warehouse' &&
                        !isFollowUpDone(item)
                    "
                    class="border border-black-lp-200 text-black-lp-200 font-bold text-xs rounded-md px-3 h-8 flex items-center justify-center pointer-events-auto"
                    @click.stop="onClickTemplate(item)"
                  >
                    <img
                      src="@/app/ui/assets/svg/hanging-email.svg"
                      class="w-4"
                      alt="hangng-email"
                    />
                    {{ "Template Pesan" }}
                  </button>

                  <button
                    v-if="
                      item.activityType === 'follow_up_courier_truck' &&
                        !isFollowUpDone(item)
                    "
                    class="border border-green-lp-100 text-green-lp-100 font-bold text-xs rounded-md px-3 h-8 flex items-center justify-center pointer-events-auto"
                    @click.stop="onClickWhatsapp(item)"
                  >
                    <img
                      src="@/app/ui/assets/svg/whatsapp.svg"
                      class="w-4"
                      alt="whatsapp"
                    />
                    {{ "WhatsApp" }}
                  </button>

                  <button
                    v-if="
                      item.activityType === 'follow_up_warehouse' &&
                        !isFollowUpDone(item)
                    "
                    class="border border-black-lp-200 text-black-lp-200 font-bold text-xs rounded-md px-3 h-8 flex items-center justify-center pointer-events-auto"
                    @click="onSearch"
                  >
                    <img
                      src="@/app/ui/assets/svg/search.svg"
                      class="w-4"
                      alt="find-now"
                    />
                    {{ "Cari Sekarang" }}
                  </button>

                  <button
                    v-if="!isFollowUpDone(item)"
                    class="border bg-black-lp-200 text-white font-bold text-xs rounded-md px-3 h-8 flex items-center justify-center pointer-events-auto"
                    @click.stop="onConfirmDone(item)"
                  >
                    {{ "Konfirmasi Selesai" }}
                  </button>

                  <button
                    class="border border-black-lp-100 rounded-md h-8 w-8 flex items-center justify-center pointer-events-auto"
                    @click.stop="onDownload(item)"
                  >
                    <Icons name="download-new" class="w-4 text-red-lp-100" />
                  </button>
                </div>
              </div>

              <div v-if="!item.isCollapsed" class="flex flex-col w-full">
                <div
                  v-for="(group, groupIndex) in item.groups"
                  :key="`group-${index}-${groupIndex}`"
                  class="pt-2 flex flex-row"
                  :class="
                    `${
                      groupIndex < item.groups.length - 1
                        ? 'border-b-2 border-gray-lp-1400 pb-2'
                        : ''
                    }`
                  "
                >
                  <div class="flex items-center gap-x-2 relative">
                    <Checkbox
                      :modelValue="group.isChecked"
                      :inputId="`group-checkbox-${index}-${groupIndex}`"
                      :binary="true"
                      @click="onUpdateGroup(group)"
                    />
                    <label
                      :for="`groupName-${groupIndex}`"
                      class="font-normal text-base text-black-lp-200"
                    >
                      {{ group.groupName }}
                    </label>
                    <div
                      class="flex flex-row gap-x-2 py-2 px-4 font-normal text-base text-black-lp-200 bg-gray-lp-1000 rounded-xl"
                    >
                      <span class="border-r-2 border-red-lp-600 pr-2"
                        >{{ group.summary.totalAwb }} AWB</span
                      >
                      <span class="border-r-2 border-red-lp-600 pr-2"
                        >{{ group.summary.totalOrigin }} Origin</span
                      >
                      <span class="border-r-2 border-red-lp-600 pr-2"
                        >{{ group.summary.totalPiece }} Koli</span
                      >
                      <span class="border-r-2 border-red-lp-600 pr-2"
                        >{{ group.summary.totalBag }} BAG</span
                      >
                      <span>{{ group.summary.totalStt }} STT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <div class="m-0 font-montserrat flex flex-col gap-y-3">
            <div
              v-for="(group, groupIndex) in item.groups"
              :key="`group-${index}-${groupIndex}`"
              class="flex flex-col"
            >
              <div class="flex items-center gap-x-2 relative mb-2">
                <Checkbox
                  :modelValue="group.isChecked"
                  :inputId="`group-checkbox-${index}-${groupIndex}`"
                  :binary="true"
                  @click="onUpdateGroup(group)"
                />
                <label
                  :for="`groupName-${groupIndex}`"
                  class="font-normal text-base text-black-lp-200"
                >
                  {{ group.groupName }}
                </label>
                <div
                  class="flex flex-row gap-x-2 py-2 px-4 font-normal text-base text-black-lp-200 bg-gray-lp-1000 rounded-xl"
                >
                  <span class="border-r-2 border-red-lp-600 pr-2"
                    >{{ group.summary.totalAwb }} AWB</span
                  >
                  <span class="border-r-2 border-red-lp-600 pr-2"
                    >{{ group.summary.totalOrigin }} Origin</span
                  >
                  <span class="border-r-2 border-red-lp-600 pr-2"
                    >{{ group.summary.totalPiece }} Koli</span
                  >
                  <span class="border-r-2 border-red-lp-600 pr-2"
                    >{{ group.summary.totalBag }} BAG</span
                  >
                  <span>{{ group.summary.totalStt }} STT</span>
                </div>
              </div>

              <div class="rounded-2xl border-2 border-gray-lp-1400">
                <div
                  v-for="(awb, awbIndex) in group.awbs"
                  :key="`awb-${index}-${groupIndex}-${awbIndex}`"
                  class="flex flex-col"
                >
                  <div
                    class="px-4 py-1 self-baseline flex flex-row items-center gap-x-2.5 bg-blue-lp-1000 text-white relative"
                    :class="`${awbIndex === 0 ? 'rounded-tl-xl' : 'mt-5'}`"
                  >
                    <Checkbox
                      :modelValue="awb.isChecked"
                      :inputId="`awb-${index}-${groupIndex}-${awbIndex}`"
                      :binary="true"
                      @click="onUpdateAwb(awb, group)"
                    />
                    <div class="flex flex-col">
                      <div class="flex flex-row gap-x-2 font-bold text-sm">
                        <span class="border-r-2 border-gray-lp-200 pr-2">{{
                          awb.awbNo
                        }}</span>
                        <span class="border-r-2 border-gray-lp-200 pr-2"
                          >{{ awb.origin3lc }}</span
                        >
                        <span class="border-r-2 border-gray-lp-200 pr-2"
                          >{{ awb.summary.bag }} BAG</span
                        >
                        <span>{{ awb.summary.stt }} STT</span>
                      </div>
                      <div class="flex flex-row text-xs gap-x-0.5">
                        <span class="font-bold">{{ group.groupName }} -</span>
                        <span class="font-normal">{{
                          formatDateToString(awb.arrivedAt)
                        }}</span>
                      </div>
                    </div>
                  </div>

                  <div class="overflow-hidden">
                    <table
                      class="w-full"
                      :class="
                        `${
                          awbIndex < group.awbs.length - 1
                            ? 'border-b border-gray-lp-1400'
                            : ''
                        }`
                      "
                    >
                      <thead
                        class="bg-gray-lp-700 text-sm text-gray-lp-300 font-semibold"
                      >
                        <th class="py-2.5 w-1/12">
                          <span class="px-3 flex justify-start">
                            No.
                          </span>
                        </th>
                        <th class="py-2.5 w-2/12">
                          <span class="px-3 flex justify-start">
                            No. Baging
                          </span>
                        </th>
                        <th class="py-2.5 w-2/12">
                          <span class="px-3 flex justify-start">
                            No. STT
                          </span>
                        </th>
                        <th class="py-2.5 w-2/12">
                          <span class="px-3 flex justify-start">
                            Hanging
                          </span>
                        </th>
                        <th class="py-2.5 w-3/12">
                          <span class="px-3 flex justify-start">
                            Status keberadaan paket
                          </span>
                        </th>
                        <th class="py-2.5 w-3/12">
                          <span class="px-3 flex justify-start">
                            Lokasi keberadaan paket
                          </span>
                        </th>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(stt, sttIndex) in awb.stts"
                          :key="
                            `stt-${index}-${groupIndex}-${awbIndex}-${sttIndex}`
                          "
                          class="border-t border-gray-lp-1400 text-sm text-gray-lp-300"
                        >
                          <td class="text-left px-3 py-3">
                            <div class="flex items-center gap-2 relative">
                              <Checkbox
                                :modelValue="stt.isChecked"
                                :inputId="
                                  `stt-checkbox-${index}-${groupIndex}-${awbIndex}-${sttIndex}`
                                "
                                :binary="true"
                                @click="onUpdateStt(stt, awb, group)"
                              />
                              <label
                                :for="`stt-${sttIndex}`"
                                class="font-normal"
                              >
                                {{ sttIndex + 1 }}
                              </label>
                            </div>
                          </td>
                          <td class="text-left px-3 py-3 font-bold">
                            {{ stt.bagNo }}
                          </td>
                          <td class="text-left px-3 py-3">
                            <div class="flex flex-col items-start gap-1">
                              <span class="font-bold">{{ stt.sttNo }}</span>
                              <span
                                v-if="stt.isAggregator"
                                class="font-normal text-xs px-2 rounded-lg bg-gray-lp-1000"
                                >Aggregator</span
                              >
                            </div>
                          </td>
                          <td class="text-left px-3 py-3">
                            <span
                              class="font-normal text-sm py-0.5 px-2 rounded-md"
                              :class="`${mapHangingDays(stt).color}`"
                              >{{ mapHangingDays(stt).label }}</span
                            >
                          </td>
                          <td class="text-left px-3 py-3">
                            <div class="flex flex-col items-start gap-1">
                              <span
                                class="font-normal text-sm py-0.5 px-2 rounded-2xl"
                                :class="`${mapTicketStatus(stt).color}`"
                                >{{ mapTicketStatus(stt).label }}</span
                              >
                              <span
                                v-if="
                                  stt.existenceStatus !== 'belum_ditemukan' &&
                                    stt.existenceStatus
                                "
                                class="text-gray-lp-300 font-normal text-10px"
                                >{{
                                  stt.existenceUsername +
                                    " - " +
                                    formatDateToString(stt.existenceFindAt)
                                }}</span
                              >
                            </div>
                          </td>
                          <td class="text-left px-3 py-3 font-normal text-sm">
                            {{
                              stt.existenceLocation
                                ? stt.existenceLocation
                                : "-"
                            }}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AccordionTab>
      </Accordion>
    </div>

    <ConfirmAction
      v-model="isOpenModal"
      title="Konfirmasi selesai?"
      textSuccess="Ya, selesai"
      messageHtml="Pastikan kamu sudah melakukan follow up atau mencari STT Hanging."
      @confirm="onRequestConfirmation"
    />
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import {
  HangingIncoming,
  FollowUpGroup,
  AWB,
  FollowUpSTT
} from "@/domain/entities/HangingIncoming";
import { Options, Vue, prop } from "vue-class-component";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import Checkbox from "primevue/checkbox";
import whatsapp from "@/app/infrastructures/misc/common-library/Whatsapp";
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";
import { SubmitHangingConfirmationFollowUp } from "@/data/payload/api/HangingApiRequest";
import ConfirmAction from "../../../components/ConfirmAction.vue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { SttHangingController } from "@/app/ui/controllers/SttHangingController";

class Props {
  modelValue = prop<HangingIncoming[]>({
    default: () => [],
    required: true
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  skeletonCount = prop<number>({
    default: 3,
    type: Number
  });
}

@Options({
  components: {
    Accordion,
    AccordionTab,
    Checkbox,
    ConfirmAction
  },
  emits: ["update:modelValue", "template", "success", "download", "done"]
})
export default class CardCollipsableIncoming extends Vue.with(Props) {
  isOpenModal = false;
  lastConfirmData = new HangingIncoming();

  mapActivityType(type: HangingIncoming) {
    const label: any = {
      follow_up_airport: "Follow Up ke Agen Bandara",
      follow_up_courier_truck: `Follow Up ke Kurir Truk ${type.followUp.courierName}`,
      follow_up_checker: `Follow Up ke Checker ${type.followUp.username}`,
      follow_up_warehouse: "Cari STT di Gudang",
      follow_up_konsol: `Follow Up ke Konsol ${type.followUp.origin3lc} - ${type.followUp.originName}`
    };

    const icon: any = {
      follow_up_airport: "ic_plane_hanging",
      follow_up_courier_truck: "ic_truck_hanging",
      follow_up_checker: "ic_checker_hanging",
      follow_up_warehouse: "ic_search_hanging",
      follow_up_konsol: "ic_console_hanging"
    };

    return {
      label: label[type.activityType] ?? "Follow Up ke Agen Bandara",
      icon: icon[type.activityType] ?? "ic_plane_hanging"
    };
  }

  mapFollowUp(type: HangingIncoming) {
    const label: any = {
      belum:
        type.activityType === "follow_up_warehouse"
          ? "Belum dicari"
          : "Belum di follow up",
      sudah:
        type.activityType === "follow_up_warehouse"
          ? "Selesai cari STT"
          : "Selesai di follow up"
    };

    const icon: any = {
      belum:
        type.activityType === "follow_up_airport" ? "clock-red" : "warning-red",
      sudah: "check-circle"
    };

    const color: any = {
      belum: "text-red-lp-2000",
      sudah: "text-green-lp-100"
    };

    return {
      label: label[type.followUpStatus] ?? "Belum di follow up",
      icon: icon[type.followUpStatus] ?? "warning-red",
      color: color[type.followUpStatus] ?? "text-red-lp-2000"
    };
  }

  mapHangingDays(stt: FollowUpSTT) {
    const colorMap: Record<number, string> = {
      1: "bg-aqua-lp-200 text-aqua-lp-500",
      2: "bg-aqua-lp-200 text-aqua-lp-500",
      3: "bg-aqua-lp-200 text-aqua-lp-500",
      4: "bg-aqua-lp-200 text-aqua-lp-500",
      5: "bg-yellow-lp-200 text-yellow-lp-100",
      6: "bg-orange-lp-100 text-orange-lp-200"
    };

    let color = "bg-white text-gray-lp-300";

    if (stt.hangingDays != null) {
      if (colorMap[stt.hangingDays]) {
        color = colorMap[stt.hangingDays];
      } else if (stt.hangingDays >= 7) {
        color = "bg-red-lp-2000 text-white";
      }
    }

    const label =
      stt.hangingDays != null
        ? stt.hangingDays < 7
          ? `${stt.hangingDays} Hari`
          : "≥7 Hari"
        : "-";

    return { label, color };
  }

  mapTicketStatus(stt: FollowUpSTT) {
    const label: any = {
      belum_ditemukan: "Belum Ditemukan",
      ditemukan_konsol: "Aktual Paket di Konsol",
      ditemukan_pos: "Aktual Paket di POS"
    };

    const color: any = {
      belum_ditemukan: "bg-pink-lp-200 text-red-lp-100",
      ditemukan_konsol: "bg-blue-lp-600 text-blue-lp-700",
      ditemukan_pos: "bg-purple-lp-100 text-purple-lp-800"
    };

    return {
      label: label[stt.existenceStatus] ?? "-",
      color: color[stt.existenceStatus] ?? ""
    };
  }

  isFollowUpDone(type: HangingIncoming) {
    return type.followUpStatus === "sudah";
  }

  onClickTemplate(data: HangingIncoming) {
    this.$emit("template", data);
  }

  onConfirmDone(data: HangingIncoming) {
    this.lastConfirmData = data;
    this.isOpenModal = true;
  }

  onClickWhatsapp(item: HangingIncoming) {
    whatsapp(item.followUp.courierPhone);
  }

  onDownload(item: HangingIncoming) {
    const listStt = item.groups
      .flatMap((group) => group.awbs)
      .flatMap((awb) => awb.stts)
      .map((stt) => stt.sttNo);
    this.$emit("download", listStt);
  }

  onSearch() {
    this.$router.push("/cari-stt/scan");
  }

  onTabOpen(item: HangingIncoming) {
    item.isCollapsed = true;
    this.$emit("update:modelValue", this.modelValue);
  }

  onTabClose(item: HangingIncoming) {
    item.isCollapsed = false;
    this.$emit("update:modelValue", this.modelValue);
  }

  onUpdateGroup(item: FollowUpGroup) {
    item.isChecked = !item.isChecked;
    item.awbs.forEach((awb) => {
      awb.isChecked = item.isChecked;
      awb.stts.forEach((stt) => (stt.isChecked = item.isChecked));
    });
    this.$emit("update:modelValue", this.modelValue);
  }

  onUpdateAwb(item: AWB, group: FollowUpGroup) {
    item.isChecked = !item.isChecked;
    item.stts.forEach((stt) => (stt.isChecked = item.isChecked));
    group.isChecked = group.awbs.every((awb) => awb.isChecked);
    this.$emit("update:modelValue", this.modelValue);
  }

  onUpdateStt(stt: FollowUpSTT, awb: AWB, group: FollowUpGroup) {
    stt.isChecked = !stt.isChecked;
    awb.isChecked = awb.stts.every((awbItem) => awbItem.isChecked);
    group.isChecked = group.awbs.every((groupItem) => groupItem.isChecked);
    this.$emit("update:modelValue", this.modelValue);
  }

  // Format Date
  formatDateToString(date: string) {
    return formatDate(date);
  }

  async onRequestConfirmation() {
    try {
      this.isOpenModal = false;
      MainAppController.showLoading();
      const payload = new SubmitHangingConfirmationFollowUp({
        activityType: this.lastConfirmData.activityType,
        courierName: this.lastConfirmData.activityType === "follow_up_courier_truck" ? this.lastConfirmData.followUp?.courierName : "",
        courierPhone: this.lastConfirmData.activityType === "follow_up_courier_truck" ? this.lastConfirmData.followUp?.courierPhone : "",
        checkerUsername: this.lastConfirmData.activityType === "follow_up_checker" ? this.lastConfirmData.followUp?.username : "",
        origin3lc: this.lastConfirmData.activityType === "follow_up_konsol" ? this.lastConfirmData.followUp?.origin3lc : "",
        originName: this.lastConfirmData.activityType === "follow_up_konsol" ? this.lastConfirmData.followUp?.originName : ""
      })
      await SttHangingController.submitHangingConfirmationFollowUp(payload)
      MainAppController.setSnackbarMessage(`<div class="font-bold">Berhasil update status aktivitas</div>`);
      MainAppController.setSnackbarPositivity(true);
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
      this.$emit("success");
    } catch (err) {
      MainAppController.setSnackbarMessage(
        `<div class="font-bold">Gagal update status aktivitas</div`
      );
      MainAppController.setSnackbarPositivity(false);
      MainAppController.setSnackbarTimeout(2000);
      MainAppController.setSnackbar(true);
    } finally {
      MainAppController.closeLoading();
    }
  }
}
</script>
<style>
#accordion-hanging-incoming .p-accordion-header-link {
  display: flex;
  flex-direction: row-reverse;
  border-top-left-radius: 0.75rem; /* rounded-t-xl */
  border-top-right-radius: 0.75rem;
  background: #ffffff;
  outline: none;
  align-items: self-start;
}

/* When expanded */
#accordion-hanging-incoming .p-accordion-header-link[aria-expanded="true"] {
  border-bottom-left-radius: 0; /* rounded-b-none */
  border-bottom-right-radius: 0;
  transition: all 0.3s ease-in-out;
}

/* When collapsed */
#accordion-hanging-incoming .p-accordion-header-link[aria-expanded="false"] {
  border-bottom-left-radius: 0.75rem; /* rounded-b-xl */
  border-bottom-right-radius: 0.75rem;
  transition: all 0.3s ease-in-out;
}

/* Remove outline on focus/active */
#accordion-hanging-incoming .p-accordion-header-link:focus,
#accordion-hanging-incoming .p-accordion-header-link:active {
  outline: none;
  box-shadow: none; /* PrimeVue adds box-shadow for focus */
  border-bottom: 0;
}

#accordion-hanging-incoming .p-accordion-content {
  border-bottom-left-radius: 0.75rem; /* rounded-b-xl */
  border-bottom-right-radius: 0.75rem;
  padding-top: 0;
}

#accordion-hanging-incoming .p-accordion-toggle-icon {
  margin-top: 0.5rem;
}

#accordion-hanging-incoming .pi-chevron-down:before,
#accordion-hanging-incoming .pi-chevron-right:before {
  color: var(--red-lp-100, #1a1421);
}

#accordion-hanging-incoming .pi-chevron-right {
  transition: transform 0.2s ease-in-out;
  transform: rotate(90deg);
}

#accordion-hanging-incoming .pi-chevron-down {
  transition: transform 0.2s ease-in-out;
  transform: rotate(-180deg);
}
</style>
