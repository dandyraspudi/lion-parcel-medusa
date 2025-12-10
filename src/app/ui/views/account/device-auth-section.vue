<template>
  <div class="px-6 overflow-hidden font-montserrat">
    <Title class="pt-1 mb-4" label="Informasi perangkat Anda" />
    <div
      v-for="(device, index) in modelValue"
      :key="index"
      class="rounded-lg border border-gray-lp-1400 px-3 py-2 flex flex-col gap-y-2 mt-2"
    >
      <div class="flex text-xs gap-x-2 items-center">
        <span class="font-bold  text-black">{{ mapDeviceName(device) }}</span>
        <div class="w-[6px] h-[6px] rounded-full bg-gray-lp-1300"/>
        <span class="font-normal  text-gray-lp-800">{{ formatDateToString(device.lastActiveAt) }}</span>
      </div>
      <div class="w-full border-t border-gray-lp-200"/>
      <div class="flex flex-row justify-between">
        <div class="flex flex-row gap-x-1 items-center">
          <img
            src="@/app/ui/assets/svg/check-circle.svg"
            class="w-4"
            alt="check"
          />
          <span class="font-semibold text-green-lp-1500">Dikonfirmasi {{ device.approvedBy }}</span>
        </div>
        <span class="font-normal text-gray-lp-800">{{ formatDateToString(device.approvedAt) }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { DeviceAuth } from '../../../../domain/entities/Account';
import formatDate from '../../../infrastructures/misc/common-library/FormatDate';

class Props {
  modelValue = prop<DeviceAuth[]>({
    type: Array,
    default: []
  });
}

@Options({
  emits: [],
  components: { Title }
})
export default class DeviceAuthSection extends Vue.with(Props) {

  mapDeviceName(device: DeviceAuth): string {
    return `${device.deviceName} (${device.deviceOs})`
  }

  // Format Date
  formatDateToString(date: string) {
    return formatDate(date);
  }
}
</script>
