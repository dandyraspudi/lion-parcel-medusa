<template>
  <div class="font-montserrat">
    <div
      class="justify-end items-center flex overflow-hidden fixed inset-0 z-40 outline-none focus:outline-none"
      :class="{'pb-4': isShowRunningText}"
    >
      <div
        class="relative h-screen flex flex-col justify-between bg-white"
        style="width: 733px"
      >
        <div>
          <div class="border-b border-gray-lp-400 py-4">
            <div class="px-8 inline-flex justify-between w-full">
              <div class="font-semibold text-20px mr-4">Topup Saldo</div>
              <img
                src="@/app/ui/assets/svg/x.svg"
                class="w-4 cursor-pointer"
                @click="onClose"
                alt="x"
              />
            </div>
          </div>
          <div class="flex flex-col pr-2">
            <div class="flex px-8 flex-row gap-x-10 text-16px">
              <button
                v-for="tab in filteredTabs"
                :key="tab.name"
                @click="changeTabs(tab.name)"
                :class="`pb-2 pt-4 font-semibold hover:text-red-lp-100 focus:outline-none ${
                  tab.name === activeTab
                    ? 'text-red-lp-100 border-b-2 border-red-lp-100'
                    : 'text-gray-lp-600 border-b-2 border-white'
                }`"
              >
                {{ tab.title }}
                <span class="font-normal">{{
                  tab.name === "manual" ? "(Verifikasi Manual)" : ""
                }}</span>
              </button>
            </div>
            <ModalTabTopupVa v-if="activeTab === 'va'" />
            <ModalTabTopupManual v-if="activeTab === 'manual'" />
          </div>
        </div>
      </div>
      <div id="snackbar">Copied</div>
    </div>
    <div class="opacity-50 fixed inset-0 z-30 bg-black"></div>
    <ModalDetailCashback
      :data="dataTiers"
      :startDate="startDateCashback"
      :endDate="endDateCashback"
    />
  </div>
</template>

<script lang="ts">
import { defineAsyncComponent, PropType } from "vue";
import { Vue, Options } from "vue-class-component";
import { ALLOWED } from "@/app/infrastructures/misc/RolePermission";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  formatDateWithoutTime,
  formatPrice,
} from "@/app/infrastructures/misc/Utils";
import { BalanceController } from "@/app/ui/controllers/BalanceController";
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';
const ModalTabTopupVa = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-tab-topup-va.vue"),
});
const ModalTabTopupManual = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-tab-topup-manual.vue"),
});
const ModalDetailCashback = defineAsyncComponent({
  loader: () =>
    import("@/app/ui/views/balance/component/modal-detail-cashback.vue"),
});

@Options({
  components: {
    ModalTabTopupVa,
    ModalTabTopupManual,
    ModalDetailCashback,
  },
  props: {
    onClose: {
      default: Function as PropType<() => void>,
      type: Function,
    },
  },
})
export default class ModalTopup extends Vue {
  // Tabs
  tabs = [
    {
      name: "va",
      title: "Transfer Virtual Account",
      permission: ALLOWED,
    },
    {
      name: "manual",
      title: "Transfer Bank",
      permission: ALLOWED,
    },
  ];

  get filteredTabs() {
    return this.tabs.filter((tab: any) => {
      return checkRolePermission(tab.permission);
    });
  }

  activeTab = "va";
  changeTabs(value: string) {
    this.activeTab = value;
  }

  get activeCashback() {
    return AccountController.activeCashback;
  }

  get startDateCashback() {
    return formatDateWithoutTime(
      new Date(this.activeCashback.data.ccbStartDate)
    );
  }
  get dataTiers() {
    return this.activeCashback.data.ccbTiers;
  }
  get endDateCashback() {
    return formatDateWithoutTime(new Date(this.activeCashback.data.ccbEndDate));
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }
}
</script>

<style>
ol {
  list-style-type: decimal;
}
#snackbar {
  visibility: hidden;
  font-family: "Poppins", sans-serif;
  width: 7%;
  color: #ffffff;
  text-align: center;
  border-radius: 5px;
  padding: 10px;
  position: fixed;
  z-index: 1;
  background-color: #4d4d4d;
  bottom: 60px;
  left: 75%;
  font-weight: 600;
  font-size: 14px;
}

#snackbar.show {
  visibility: visible;
  -webkit-animation: fadein 1s alternate;
  animation: fadein 1s alternate;
}

@-webkit-keyframes fadein {
  from {
    bottom: 0;
    opacity: 0;
  }
  to {
    bottom: 60px;
    opacity: 1;
  }
}

@keyframes fadein {
  from {
    bottom: 0;
    opacity: 0;
  }
  to {
    bottom: 60px;
    opacity: 1;
  }
}
</style>
