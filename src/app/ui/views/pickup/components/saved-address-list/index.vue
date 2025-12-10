<template>
  <div class="font-montserrat">
    <div
      class="justify-center items-center flex overflow-auto fixed inset-0 z-40 outline-none focus:outline-none"
    >
      <div class="relative flex flex-col bg-white half-screen rounded-lg">
        <div class="border-b py-4 border-gray-lp-400">
          <div class="flex flex-row gap-4 px-6 w-full items-center">
            <div class="w-full font-semibold text-20px mr-4 text-gray-lp-300">
              Daftar alamat tersimpan
            </div>
            <div class="flex">
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-6 cursor-pointer"
                @click="onClose"
                alt="x"
              />
            </div>
          </div>
        </div>
        <div class="px-4 pt-4 pb-0 overflow-y-scroll">
          <div
            v-for="(addressData, index) in listDataSavedAddress"
            :key="index"
            class="flex flex-row gap-6 justify-between mb-4"
          >
            <div
              class="flex flex-row gap-2 py-3 px-4 border rounded-lg w-full text-14px"
              :class="{
                white: addressData.pcaId !== selectedAddress.pcaId,
                'bg-blue-lp-600': addressData.pcaId === selectedAddress.pcaId,
                'border-gray-lp-400': addressData.pcaId !== selectedAddress.pcaId,
                'border-blue-lp-800': addressData.pcaId === selectedAddress.pcaId,
              }"
            >
              <div class="flex flex-col flex-grow overflow-auto">
                <div>
                  <span
                    v-if="addressData.pcaIsDefault"
                    class="px-2 bg-gray-lp-200 mr-2 rounded"
                    >Utama</span
                  >
                  <span class="font-semibold">{{ addressData.pcaName }}</span>
                </div>
                <div class="mt-1">
                  <span class="font-semibold">{{
                    addressData.pcaPicName
                  }}</span>
                  - {{ addressData.pcaPhoneNumber }}
                </div>
                <div class="mt-1">{{ addressData.pcaDistrict.name }}</div>
                <div>{{ addressData.pcaAddress }}</div>
                <div class="flex flex-row mt-2 items-center">
                  <Icons
                    name="location-pin"
                    class="text-red-lp-300"
                    style="height: 16px; width: 16px; margin-right: 8px"
                  />
                  Titik koordinat : {{ addressData.pcaLatlon }}
                </div>
                <div class="flex flex-row mt-2 gap-4 items-center">
                  <LpButton
                    title="Ubah alamat"
                    fontWeight="semibold"
                    textColor="red-lp-300"
                    :color="
                      addressData.pcaId === selectedAddress.pcaId
                        ? 'blue-lp-600'
                        : 'white'
                    "
                    compact
                    @click="
                      () => {
                        showModalAddAddress('edit', addressData);
                      }
                    "
                  />
                  <div
                    class="bg-gray-lp-400"
                    style="height: 18px; width: 1px"
                  ></div>
                  <LpButton
                    v-if="addressData.pcaIsDefault === false"
                    title="Pilih & jadikan alamat utama"
                    fontWeight="semibold"
                    textColor="red-lp-300"
                    :color="
                      addressData.pcaId === selectedAddress.pcaId
                        ? 'blue-lp-600'
                        : 'white'
                    "
                    compact
                    @click="
                      () => {
                        setPickupCorporateAddressDefault(addressData);
                      }
                    "
                  />
                  <div
                    v-if="addressData.pcaIsDefault === false"
                    class="bg-gray-lp-400"
                    style="height: 18px; width: 1px"
                  ></div>
                  <LpButton
                    v-if="listDataSavedAddress.length > 1"
                    title="Hapus"
                    fontWeight="semibold"
                    textColor="red-lp-300"
                    :color="
                      addressData.pcaId === selectedAddress.pcaId
                        ? 'blue-lp-600'
                        : 'white'
                    "
                    compact
                    @click="
                      () => {
                        onChooseDelete(addressData);
                      }
                    "
                  />
                </div>
              </div>
              <div class="content-center">
                <Icons
                  v-if="addressData.pcaId === selectedAddress.pcaId"
                  name="check-circle"
                  class="w-6 h-6 text-blue-lp-800"
                />
                <LpButton
                  v-else
                  title="Pilih"
                  fontWeight="semibold"
                  textColor="white"
                  @click="
                    () => {
                      onChooseButtonPressed(addressData);
                    }
                  "
                />
              </div>
            </div>
          </div>
        </div>
        <div class="flex flex-row gap-4 p-4">
          <LpButton
            title="Kembali"
            fontWeight="semibold"
            isWidthFull="true"
            outline="true"
            textColor="gray-lp-300"
            customClass="border-gray-lp-600 h-10"
            @click="onClose"
          />
          <lp-button
            class="whitespace-nowrap"
            title="Tambah alamat baru"
            textColor="red-lp-300"
            isWidthFull="true"
            outline="true"
            iconV2
            iconLeft="plus-icon"
            :disabled="listDataSavedAddress.length >= listAddressLimit"
            customClass="h-10"
            @click="
              () => {
                showModalAddAddress('add');
              }
            "
          />
        </div>
      </div>
      <ModalAddNewAddress 
        :formType="formType"
        v-show="isAddAddress" 
        :isVisible="isAddAddress"
        :onClose="closeModalAddress" 
        @onSuccess="closeModalAddress"
        :clientId="editData.pcaClientId || clientId"
        :idAddress="editData.pcaId"
        :modelValue="editData"
        :forceDefault="isForceDefault"
      />
    </div>
    <!-- Save data -->
    <Modal
      v-if="isDeleteConfirm"
      :onSubmit="onSubmitDelete"
      :onClose="
        () => {
          isDeleteConfirm = false;
        }
      "
      title="Hapus alamat ini?"
      message="Anda akan kehilangan alamat ini dari daftar alamat tersimpan."
      image="badge-confirmation-general"
      textSuccess="Hapus"
      textCancel="Batalkan"
      class="px-8"
    />
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { PickupScheduleController } from "@/app/ui/controllers/PickupScheduleController";
import { PickupCorporateAddress } from "@/domain/entities/PickupSchedule";
import { Vue, Options, prop } from "vue-class-component";
import ModalAddNewAddress from "../modal-add-new-address/index.vue";

class Props {
  isShown = prop<boolean>({
    default: false,
    type: Boolean
  });
  clientId = prop<number>({
    default: 0,
    required: false,
  });
  selectedAddress = prop<PickupCorporateAddress>({
    required: true
  });
}

@Options({
  emits: [
    "update:isShown",
    "selectAddress",
    "updateDefaultAddress",
    "addressDeleted"
  ],
  components: {
    ModalAddNewAddress
  }
})
export default class SavedAddressList extends Vue.with(Props) {
  isMainAddress = true;
  formType = ""
  isAddAddress = false
  editData: any = ""
  isDeleteConfirm = false;
  addressWillDeleted: PickupCorporateAddress | null = null;
  isForceDefault = false;

  get listDataSavedAddress(): PickupCorporateAddress[] {
    return PickupScheduleController.listPickupCorporateAddress;
  }

  get listAddressLimit(): number {
    return PickupScheduleController.pickupCorporateAddessLimit;
  }

  onClose() {
    this.$emit("update:isShown", false);
  }

  onChooseButtonPressed(data: PickupCorporateAddress) {
    this.$emit("selectAddress", data);
    this.onClose();
  }

  async setPickupCorporateAddressDefault(data: PickupCorporateAddress) {
    await PickupScheduleController.setPickupCorporateAddressDefault(data);
    this.$emit("updateDefaultAddress");
    this.onClose();
  }

  onChooseDelete(data: PickupCorporateAddress) {
    this.isDeleteConfirm = true;
    this.addressWillDeleted = data;
  }

  async onSubmitDelete() {
    this.isDeleteConfirm = false;
    if (this.addressWillDeleted !== null) {
      await PickupScheduleController.deletePickupCorporateAddressDefault(
        this.addressWillDeleted
      );
      setTimeout(() => {
        this.$emit("addressDeleted");
      }, 300);
    }
  }

  showModalAddAddress(type: string, data?: PickupCorporateAddress) {
    if (type === "edit") {
      this.isForceDefault = data?.pcaIsDefault || false;
    } else {
      this.isForceDefault = false
    }
    this.formType = type
    this.editData = data || ""
    this.isAddAddress = true;
  }

  closeModalAddress() {
    this.isAddAddress = false;
    this.$emit("updateDefaultAddress");
  }
}
</script>

<style scoped>
.overflow-auto.h-full {
  height: calc(
    calc(100vh / var(--viewport-scale)) - 4rem
  ); /* Adjust this value based on your padding/margin */
}

.half-screen {
  width: 60%;
  max-height: 70%;
}
</style>
