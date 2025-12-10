<template>
  <div class="flex flex-col text-12px border-t border-gray-lp-400">
    <div class="font-semibold text-black-lp-300 text-20px py-6">
      Rute Pengiriman
    </div>
    <Accordion
      v-for="(e, i) in detailData.route_option"
      :key="i"
      class="text-12px xxl:text-14px mb-4 relative"
      customLabel
      :footer="isEdit"
    >
      <template #custom-label>
        <div class="flex flex-row items-center justify-between">
          <div class="flex flex-row items-center space-x-4 option-section">
            <span class="w-8">Opsi {{ i + 1 }}</span>
            <img
              @mouseenter="openTooltip(i)"
              @mouseleave="closeTooltip"
              :src="require(`@/app/ui/assets/svg/document-text.svg`)"
              class="w-5"
              alt="document-text"
            />
            <div v-if="e.option_product_type != null" class="ml-8 flex flex-row gap-2">
              <img
                v-for="(type, index) in e.option_product_type" :key="index"
                :src="require(`@/app/ui/assets/svg/product-type/${type.toLowerCase()}-badge.svg`)"
                class="w-10"
                :alt="type"
              />
            </div>
            <Tooltip
              v-show="isOpenTooltip && OpenTooltipId == i"
              :message="e.group_option_name"
              footer=""
              width="auto"
              :customClass="'h-10 justify-start items-center px-6 text-gray-lp-300 text-left shadow-md mt-2'"
              class="top-2"
              style="left: 100px;"
            />
          </div>
          <div class="flex flex-row justify-end items-center">
            <Toggle
              v-show="isEdit"
              class="mt-1"
              v-model="e.option_status"
              @click="event => event.stopPropagation()"
              @update:modelValue="() => onChangeToggle(i)"
              isConfirm
              style="transform: scale(0.6)"
            />
            <div
              v-show="isEdit"
              class="text-sm font-medium"
              style="margin-left: -15px"
            >
              {{ e.option_status ? "Aktif" : "Tidak Aktif" }}
            </div>
            <ChipsV2
              v-show="!isEdit"
              style="margin-left: -15px"
              :label="e.option_status ? 'active' : 'inactive'"
            />
          </div>
        </div>
      </template>
      <div class="px-6">
        <div
          v-for="(item, index) in e.option"
          :key="index"
          :class="
            `flex flex-row items-center py-3 ${index !== e.option.length - 1 &&
              'border-b'}`
          "
        >
          <div class="w-7/20">{{ ellipsisString(item.option_name) }}</div>
          <div class="w-1/5">
            <div
              class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded font-medium"
            >
              {{ typeRoute(item.option_type) }}
            </div>
          </div>
          <div class="w-2/20">
            <div
              class="my-1 text-gray-lp-300 px-2 inline-flex bg-gray-lp-200 rounded font-medium capitalize"
            >
              {{
                item.option_transport == "cargo"
                  ? "plane"
                  : item.option_transport
              }}
            </div>
          </div>
          <div class="w-1/5 text-center">
            {{ item.option_vendor_name }}
          </div>
          <div class="w-3/20 text-right">
            {{ item.option_transport_min_sla }}-{{
              item.option_transport_max_sla
            }}
            Jam
          </div>
        </div>
      </div>
    </Accordion>
  </div>

  <!-- Modal Default -->
  <Modal
    v-if="defaultConfirm || isConfirmToggle"
    :onClose="modalData.onClose"
    :onSubmit="modalData.onSubmit"
    :title="modalData.title"
    :message="modalData.message"
    :image="modalData.icon"
    :textCancel="modalData.textCancel"
    :textSuccess="modalData.textSuccess"
    class="px-8"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue, prop } from "vue-class-component";
import Accordion from "@/app/ui/components/accordion/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import { RouteController } from "@/app/ui/controllers/RouteController";
import {
  ellipsisString,
  firstCapitalize
} from "@/app/infrastructures/misc/Utils";
import { RouteOptions as RouteOptionsData } from "@/domain/entities/Route";
import { BadgeResponse } from "@/domain/entities/MainApp";
import Tooltip from "@/app/ui/components/tooltip/index.vue";

class Props {
  isEdit = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    Accordion,
    OverlayPanel,
    Tooltip
  }
})
export default class RouteOptions extends Vue.with(Props) {
  get detailData(): any {
    return RouteController.routeDetailData;
  }

  // Opsi Route
  onOpenOpsi = (index: number) => {
    this.detailData.route_option[index].isOpen = !this.detailData.route_option[
      index
    ].isOpen;
  };

  // Ellipsis String
  ellipsisString(text: string) {
    return ellipsisString(text, 50);
  }

  // Type Route Format
  typeRoute(text: string) {
    return text
      ? `${firstCapitalize(text.split("-")[0])} to ${firstCapitalize(
          text.split("-")[1]
        )}`
      : "";
  }

  // default confirm
  defaultConfirm = false;
  tmpOption: RouteOptionsData | undefined = new RouteOptionsData(
    "",
    false,
    [],
    false,
    []
  );
  setDefaultConfirm(value: boolean, data?: RouteOptionsData) {
    this.tmpOption = data;
    this.defaultConfirm = value;
  }
  setDefaultOption() {
    let data = new RouteOptionsData("", false, [], false, []);
    this.detailData.route_option.map((option: RouteOptionsData) => {
      if (option.group_option_name === this.tmpOption?.group_option_name) {
        option["is_default"] = true;
        data = option;
      } else {
        option["is_default"] = false;
      }
    });
    RouteController.setRouteOptionData(data);
    this.defaultConfirm = false;
  }

  isConfirmToggle = false;
  onConfirmToggle(value: boolean): void {
    this.isConfirmToggle = value;
  }

  indexOption = 0;
  onChangeToggle(index: number): void {
    this.indexOption = index;
    if (this.detailData.route_option[index].option_status) {
      this.onConfirmToggle(true);
    } else {
      this.onSetOptionStatus(true);
    }
  }

  onSetOptionStatus(value: boolean): void {
    this.detailData.route_option[this.indexOption].option_status = value;
    this.onConfirmToggle(false);
  }

  get modalData(): BadgeResponse {
    return new BadgeResponse({
      title: this.defaultConfirm ? "Jadikan Utama?" : "Konfirmasi Penonaktifan",
      message: this.defaultConfirm
        ? "Anda yakin ingin membuat opsi ini sebagai rute <br/> utama?"
        : "Penonaktifan status akan membuat rute tidak dapat digunakan dalam Rute Mapping.",
      icon: this.defaultConfirm ? "are-you-sure?" : "inactive-location",
      textCancel: "Kembali",
      textSuccess: this.defaultConfirm ? "Jadikan Utama" : "Nonaktifkan",
      onSubmit: this.defaultConfirm
        ? this.setDefaultOption
        : () => this.onSetOptionStatus(false),
      onClose: this.defaultConfirm
        ? () => this.setDefaultConfirm(false)
        : () => this.onConfirmToggle(false)
    });
  }

  isOpenTooltip = false;
  OpenTooltipId = 0;

  openTooltip(id: number) {
    this.isOpenTooltip = true;
    this.OpenTooltipId = id;
  }

  closeTooltip() {
    this.isOpenTooltip = false;
    this.OpenTooltipId = 0;
  }
}
</script>
<style scoped>
.option-section ::v-deep(.arrow-left) {
  margin-top: 17px !important;
}
</style>
