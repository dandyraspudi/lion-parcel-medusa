<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
      :class="{'pb-4': isShowRunningText}"
    >
      <div
        class="relative w-5/12 h-screen flex flex-col justify-between bg-white"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">
                Generate Manual STT
              </div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                @click="onClose"
                alt="back"
              />
            </div>
          </div>
          <div class="px-8 py-4 overflow-auto h-screen pb-32">
            <div class="text-12px xxl:text-14px text-gray-lp-500">
              Sebelum melanjutkan Auto Generate, pastikan kembali <br />
              detail sudah terisi dengan benar dan sesuai.
            </div>
            <div class="flex flex-col my-4">
              <div
                class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
              >
                Jenis STT
              </div>
              <Select
                :dataSelect="typeSTT"
                :onOpenSelect="onOpenTypeSelect"
                :onCloseSelect="onCloseTypeSelect"
                :onChooseSelect="onSelectType"
                :value="typeName"
                :isOpenMenu="typeSelect"
                class="text-12px xxl:text-14px my-2 z-20 w-full"
              />
            </div>
            <div class="flex flex-col my-4">
              <div
                class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
              >
                Client/Partner
              </div>
              <div class="mt-2">
                <SelectSearch
                  placeholder="Ketik atau pilih client/partner"
                  class="w-full py-0"
                />
              </div>
            </div>

            <div class="flex flex-row items-center">
              <div class="flex flex-col">
                <div
                  class="font-semibold text-12px xxl:text-14px text-gray-lp-300"
                >
                  Jumlah STT
                </div>
                <div class="mt-2 w-36">
                  <lp-input
                    type="number"
                    v-model="amountSTT"
                    placeholder="e.g 20"
                  />
                </div>
              </div>
              <div>
                <div
                  class="p-field-checkbox mt-6 ml-4"
                  v-show="typeName === 'client'"
                >
                  <Checkbox
                    id="mixpack"
                    class="red-checkbox"
                    v-model="checked"
                    :binary="true"
                  />
                  <label
                    for="mixpack"
                    class="ml-3 font-montserrat text-gray-lp-300 text-12px xxl:text-14px"
                    >MIXPACK STT</label
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          class="w-full z-20 absolute bottom-0 items-center flex flex-row rounded-b-md text-xs bg-gray-lp-700 justify-end px-8 py-4"
        >
          <button-outline
            custom="bg-white px-12 border border-red-lp-100 text-red-lp-200 mr-4"
            title="Kembali"
            @click="onClose"
          />
          <button-fill
            custom="px-12 bg-red-lp-200"
            title="Auto Generate"
            :isLoading="isLoading"
            :isDisabled="isDisabled"
          />
        </div>
      </div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';

@Options({
  name: "UploadForm",
  components: {
    Checkbox
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function
    }
  }
})
export default class extends Vue {
  // State Value

  checked = false;
  typeName = "";
  typeSTT = [
    { name: "Pilih Jenis STT", value: "" },
    { name: "Client", value: "client" },
    { name: "Partner", value: "partner" }
  ];

  amountSTT = "";

  typeSelect = false;

  onOpenTypeSelect() {
    this.typeSelect = true;
  }

  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  onSelectType(name: string, value: string) {
    this.typeName = value;
    this.onCloseTypeSelect();
  }

  //  Is disabled
  get isDisabled() {
    if (
      this.typeName !== "" &&
      this.checked !== null &&
      this.amountSTT !== "" &&
      this.amountSTT !== "0"
    ) {
      return false;
    } else {
      return true;
    }
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }
}
</script>

<style scoped>
::v-deep(.red-checkbox.p-checkbox) {
  .p-highlight {
    background-color: #B82025;
    border-radius: 3px;
    border-color: #B82025;
  }

  .p-highlight:hover {
    background-color: #B82025;
    border-color: #B82025;
  }
}
</style>
