<template>
  <div
    v-if="!loading"
    class="w-full py-4 mb-8 bg-white rounded-lg border border-gray-lp-1400 flex-col justify-start items-center gap-4 inline-flex"
  >
    <div class="justify-between items-center inline-flex w-full px-4">
      <div class="text-black-lp-300 text-base font-semibold">
        Alamat Pick Up
      </div>
      <div class="justify-start items-center gap-4 flex">
        <div
          v-if="!selectedAddress.pcaName"
          class="rounded-md justify-center items-center flex text-red-lp-100 gap-1 cursor-pointer"
          @click="$emit('onClickTambahAlamat')"
        >
          <Icons name="plus" class="h-4" />
          <div class="text-center text-xs font-semibold">
            Tambah alamat baru
          </div>
        </div>
        <div
          v-else
          class="rounded-md justify-center items-center flex text-red-lp-100 gap-1 cursor-pointer"
          @click="$emit('onClickPilihAlamatLain')"
        >
          <div class="text-center text-xs font-semibold">
            Pilih alamat lain
          </div>
          <Icons name="chevron-right" class="h-4" />
        </div>
      </div>
    </div>
    <div
      class="justify-start items-center gap-2 inline-flex w-full border-t px-4 pt-4"
    >
      <div
        v-if="!selectedAddress.pcaName"
        class="grow shrink basis-0 flex-col justify-center items-center gap-2 inline-flex w-full"
      >
        <img
          src="@/app/ui/assets/svg/no-address.svg"
          alt="no-address"
          class="h-20"
        />
        <div class="flex-col justify-start items-start flex">
          <div class="text-center text-gray-lp-600 text-base font-normal">
            Belum ada alamat tersimpan
          </div>
        </div>
      </div>
      <div
        v-else
        class="grow shrink basis-0 flex-col justify-start items-start gap-2 inline-flex"
      >
        <div class="self-stretch justify-between items-center inline-flex">
          <div class="justify-start items-center gap-2 flex">
            <div
              v-if="selectedAddress.pcaIsDefault"
              class="px-2 bg-gray-lp-1400 rounded justify-center items-center gap-2 flex"
            >
              <div class="text-center text-black-lp-300 text-sm font-medium">
                Utama
              </div>
            </div>
            <div class="text-left text-black-lp-300 text-sm font-bold">
              {{ selectedAddress.pcaName }}
            </div>
          </div>
        </div>
        <div class="flex-col justify-start items-start gap-4 flex">
          <div class="flex-col justify-start items-start gap-1 flex">
            <div class="text-left">
              <span class="text-black-lp-300 text-sm font-semibold">
                {{ selectedAddress.pcaPicName }}
              </span>
              <span class="text-black-lp-300 text-sm font-normal">
                - {{ selectedAddress.pcaPhoneNumber }}
              </span>
            </div>
            <div class="flex-col justify-start items-start gap-1 flex">
              <div class="text-gray-lp-1800 text-sm font-medium">
                {{ selectedAddress.pcaDistrict.name }}
              </div>
              <div class="text-gray-lp-1800 text-sm font-medium">
                {{ selectedAddress.pcaAddress }}
              </div>
            </div>
          </div>
          <div class="justify-start items-center gap-1 inline-flex">
            <Icons name="location-pin" class="h-4 text-red-lp-100" />
            <div class="text-black-lp-300 text-sm font-normal">
              Titik koordinat : {{ selectedAddress.pcaLatlon }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { PickupScheduleController } from "@/app/ui/controllers/PickupScheduleController";
import { ApiRequestList } from "@/domain/entities/MainApp";
import { PickupCorporateAddress } from "@/domain/entities/PickupSchedule";
import { Options, Vue, prop } from "vue-class-component";

class Props {
  isInternal = prop<boolean>({
    default: false,
    type: Boolean,
  });
  isEdit = prop<boolean>({
    default: false,
    type: Boolean,
  });
  clientId = prop<number>({
    default: 0,
    type: Number,
  });
}

@Options({
  emits: [
    "onAddressListUpdated",
    "onClickPilihAlamatLain",
    "onClickTambahAlamat",
  ],
})
export default class PickupCorporateAddressSection extends Vue.with(Props) {
  mounted(): void {
    if (this.isInternal ? this.isEdit : true) {
      this.getListPickupCorporateAddress();
    }
  }

  get listPickupCorporateAddress(): PickupCorporateAddress[] {
    return PickupScheduleController.listPickupCorporateAddress;
  }
  get selectedAddress(): PickupCorporateAddress {
    return PickupScheduleController.selectedAddress;
  }
  async getListPickupCorporateAddress() {
    await PickupScheduleController.getListPickupCorporateAddress(
      new ApiRequestList({
        clientId: this.isInternal ? this.clientId : undefined,
        page: 1,
        limit: 50,
        isTotalData: false,
        selectAddress: !this.isEdit,
      })
    );
    this.$emit(
      "onAddressListUpdated",
      PickupScheduleController.listPickupCorporateAddress
    );
  }

  get loading(): boolean {
    return MainAppController.loadingModal;
  }

  get id() {
    return this.$route.params.id;
  }
}
</script>
