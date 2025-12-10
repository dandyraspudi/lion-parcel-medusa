<template>
  <div class="w-full border-b">
    <div class="flex items-start justify-between">
      <div class="text-16px mb-3 font-medium">
        Siap di Kargo
      </div>
      <img
        src="@/app/ui/assets/svg/x.svg"
        class="w-5 cursor-pointer mr-4"
        alt="close"
        @click="$emit('close')"
      />
    </div>
    <HorizontalScrollContainer
      :hideScroll="false"
      class="pb-6"
      @onScrollRight="fetchReadyToCargoList"
      :key="keyReadyToCargo"
    >
      <div
        v-for="(readyToCargo, index) in readyToCargoList.data"
        @click="confirmationProcessReadyToCargo(readyToCargo)"
        :key="index"
        style="background-image: linear-gradient(180deg, #FFFFFF 1.36%, rgba(254, 232, 235, 0.1) 322.15%); min-width: 280px"
        class="bg-pink-lp-200 cursor-pointer border border-red-lp-300 rounded-lg px-6 py-4 overflow-hidden flex justify-between gap-x-4 mr-6 mb-4"
      >
        <div class="flex flex-col gap-y-3">
          <div class="text-14px font-semibold text-black-lp-300">
            <span class="capitalize">{{ readyToCargo.originName }}</span> -
            <span class="capitalize">{{ readyToCargo.destinationName }}</span>
          </div>
          <div class="text-12px text-gray-lp-800">
            Jumlah Bagging :
            <span class="font-semibold">{{ readyToCargo.totalBagging }}</span>
          </div>
        </div>
        <Icons name="chevron-right" class="text-black-lp-300" />
      </div>
      <Skeleton
        v-for="i in loadingCard"
        :key="i"
        height="85px"
        style="padding: 16px 140px;"
        class="rounded-lg overflow-hidden flex justify-between gap-x-4 mr-6 mb-4"
      >
      </Skeleton>
    </HorizontalScrollContainer>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import {
  ReadyToCargo,
  ReadyToCargoListEntities,
  RequestReadyToCargoList
} from "@/domain/entities/ReadyToCargo";
import { Pagination } from "@/domain/entities/Pagination";
import { CargoController } from "@/app/ui/controllers/CargoController";

@Options({
  emits: ["close"]
})
export default class ReadyToCargoSection extends Vue {
  async mounted() {
    await this.fetchReadyToCargoList();
    if (!this.readyToCargoList.data.length) {
      this.$emit("close");
    }
    this.keyReadyToCargo++;
  }

  isListOnLoading = false;

  get loadingCard() {
    return this.isListOnLoading ? 4 : 0;
  }

  keyReadyToCargo = 0;
  readyToCargoList = new ReadyToCargoListEntities({
    data: [],
    pagination: new Pagination(0, 10, 10)
  });
  get dataReadyToCargoIsFinished() {
    const offsetTotalData = this.readyToCargoList.pagination.totalData || 0;
    const limitPerPage = this.readyToCargoList.pagination.limit;
    return offsetTotalData < limitPerPage;
  }

  async fetchReadyToCargoList() {
    if (this.dataReadyToCargoIsFinished) return;
    try {
      this.isListOnLoading = true;
      this.readyToCargoList.pagination.page++;
      const resp: ReadyToCargoListEntities = await ReadyToCargoController.getReadyToCargoList(
        new RequestReadyToCargoList({
          page: this.readyToCargoList.pagination.page,
          limit: this.readyToCargoList.pagination.limit,
          status: "Sudah Siap",
          sortBy: "rtc_updated_at"
        })
      );
      this.readyToCargoList.data = [
        ...this.readyToCargoList.data,
        ...resp.data
      ];
      this.readyToCargoList.pagination = resp.pagination;
    } catch (error) {
      this.readyToCargoList.pagination.page--;
    } finally {
      this.isListOnLoading = false;
    }
  }

  confirmationProcessReadyToCargo(readyToCargo: ReadyToCargo) {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        title: `Apakah anda ingin Memproses<br />${readyToCargo.noReadyToCargo}`,
        image: "are-you-sure",
        message:
          "Pastikan anda sudah mengumpulkan semua bagging di 1 tempat yang sama",
        textSuccess: "Proses",
        textCancel: "Kembali",
        onClose: () => MainAppController.closeMessageModal(),
        onSubmit: () => {
          MainAppController.closeMessageModal();
          this.processReadyToCargo(readyToCargo);
        }
      })
    );
  }

  autoFillDestination(detailSTT: any) {
    CargoController.autoFillDestination(detailSTT);
  }

  async processReadyToCargo(readyToCargo: ReadyToCargo) {
    await ReadyToCargoController.getDetailReadyToCargo(readyToCargo.id);
    CargoController.mappingReadyToCargo();
    this.autoFillDestination(CargoController.sourceSttFromLocalStorage[0]);
    this.$emit("close");
  }
}
</script>
