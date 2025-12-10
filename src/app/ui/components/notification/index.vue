<template>
  <transition name="notification">
    <div
      v-if="modelValue || (modelValue && data && data.sttNumber)"
      :class="
        `notification-card ${customStyles?.background ||
          'bg-white'} text-12px xxl:text-14px w-auto z-30 border ${customStyles?.border ||
          'border-gray-lp-400'} px-4 ${
          data?.sttNumber ? 'py-5' : 'py-3'
        } shadow-md rounded-md font-montserrat`
      "
    >
      <div v-if="isCustom && !hasChild" class="flex items-center gap-3">
        <img
          v-if="!!icon"
          :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
          class="w-10 max-w-none"
          alt="custom-icon"
        />
        <span :class="`${customStyles?.text} text-12px`">
          {{ message }}
        </span>
        <div v-if="showIconClose">
          <img
            v-if="!customIconClose"
            src="@/app/ui/assets/svg/close_white_icon.svg"
            class="w-3 max-w-none ml-6 cursor-pointer"
            alt="close-white-icon"
            @click="closeNotification"
          />
          <Icons
            v-else
            name="icon-x"
            :class="`${customStyles?.text} cursor-pointer`"
            @click="closeNotification"
          />
        </div>
      </div>
      <div
        v-else-if="data || hasChild"
        class="flex gap-x-6 justify-between items-start"
      >
        <img
          v-if="status === 'success'"
          src="@/app/ui/assets/svg/check-circle-border-green.svg"
          alt="check-circle"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/x-circle-outline-dark-red.svg"
          alt="x-circle-outline-dark-red"
        />

        <!-- content -->
        <slot v-if="hasChild" name="content" />
        <template v-else>
          <div
            v-if="status === 'success'"
            class="font-semibold text-black-lp-300"
            style="width: 24rem"
          >
            {{ $t("Input No. STT berhasil -") }} {{ data.sttNumber }}
            <div
              v-if="data.isDangerousGoods"
              class="bg-yellow-lp-500 px-1 text-xs text-white font-medium rounded mt-1"
              style="width: fit-content;"
            >
              DANGEROUS GOODS
            </div>
            <div class="font-normal mt-2">
              <div class="flex flex-row">
                <div class="w-5/12">
                  No. STT
                </div>
                <div class="w-7/12">: {{ data.sttNumber }}</div>
              </div>
              <div class="flex flex-row" v-if="data.destinationCity">
                <div class="w-5/12">
                  {{ $t("Kota Tujuan") }}
                </div>
                <div class="w-7/12">: {{ data.destinationCity }}</div>
              </div>
              <div class="flex flex-row" v-if="data.region">
                <div class="w-5/12">
                  {{ $t("Wilayah") }}
                </div>
                <div class="w-7/12">: {{ data.region }}</div>
              </div>
              <div class="flex flex-row">
                <div class="w-5/12">
                  {{ $t("Produk") }}
                </div>
                <div class="w-7/12">: {{ data.product }}</div>
              </div>
              <div class="flex flex-row">
                <div class="w-5/12">
                  {{ $t("Komoditas") }}
                </div>
                <div class="w-7/12 truncate">: {{ data.commodity }}</div>
              </div>
              <div class="flex flex-row" v-if="data.commodityGroupName">
                <div class="w-5/12">
                  {{ $t("Komoditas Group") }}
                </div>
                <div class="w-7/12 truncate">
                  : {{ data.commodityGroupName }}
                </div>
              </div>
              <div class="flex flex-row">
                <div class="w-5/12">
                  {{ $t("Total Koli") }}
                </div>
                <div class="w-7/12">: {{ data.totalPieces }}</div>
              </div>
              <div class="flex flex-row">
                <div class="w-5/12">
                  {{ $t("Biaya COD") }}
                </div>
                <div class="w-7/12">
                  :
                  {{
                    data.codAmount ? formatPrice(Number(data.codAmount)) : "-"
                  }}
                </div>
              </div>
            </div>
          </div>
          <div v-else class="font-semibold text-black-lp-300 w-350px">
            {{ $t(titleMessageError) }}
            <div class="font-normal mt-2">
              <div class="flex flex-row">
                <div class="w-6/12">
                  {{ isSttNo ? $t("No. STT") : $t("No. Bagging") }}
                </div>
                <div class="w-6/12">: {{ data.sttNumber }}</div>
              </div>
              <div class="flex flex-row" v-if="data.destinationCity">
                <div class="w-6/12 whitespace-no-wrap">
                  {{ $t("Kota Tujuan") }}
                </div>
                <div class="w-6/12 whitespace-no-wrap">
                  : {{ data.destinationCity }}
                </div>
              </div>
              <div class="flex flex-row" v-if="data.region">
                <div class="w-6/12 whitespace-no-wrap">
                  {{ $t("Wilayah") }}
                </div>
                <div class="w-6/12 whitespace-no-wrap">: {{ data.region }}</div>
              </div>
              <div class="flex flex-row">
                <div class="w-6/12">
                  {{ $t("Catatan") }}
                </div>
                <div class="w-6/12">: {{ $t(messageError) }}</div>
              </div>
            </div>
          </div>
        </template>
        <!-- end content -->

        <img
          @click="closeNotification"
          src="@/app/ui/assets/svg/x-gray.svg"
          class="cursor-pointer"
          alt="close-icon"
        />
      </div>
      <div v-else class="flex gap-x-4 flex-row justify-between items-start">
        <img
          src="@/app/ui/assets/svg/refresh-green.svg"
          style="width:24px"
          alt="refresh-green"
        />
        <div class="flex flex-col justify-betweenx">
          <p class="mt-1 mb-3 text-sm text-gray-lp-300 font-semibold">
            {{ $t("Perbarui Halaman") }}
          </p>
          <p class="mb-3 text-sm text-gray-lp-300">
            {{$t("Terdapat data baru, silahkan perbarui<br />halaman.")}}
          </p>
          <p
            class="text-red-lp-400 text-sm cursor-pointer hover:underline"
            @click="onRefresh"
          >
            {{ $t("Perbarui") }}
          </p>
        </div>
        <img
          @click="closeNotification"
          src="@/app/ui/assets/svg/x-gray.svg"
          class="cursor-pointer"
          style="width:20px"
          alt="close-icon"
        />
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import { Vue, prop, Options } from "vue-class-component";
import { AccountController } from "../../controllers/AccountController";

interface CustomStyles {
  background: string;
  text: string;
  border: string;
}

class Props {
  data = prop<any>({
    type: Object,
    default: null
  });
  modelValue = prop<boolean>({
    type: Boolean,
    default: false
  });
  timeout = prop<number>({
    type: Number,
    default: 0
  });
  isCustom = prop<boolean>({
    type: Boolean,
    default: false
  });
  hasChild = prop<boolean>({
    type: Boolean,
    default: false
  });
  customStyles = prop<CustomStyles>({
    type: Object,
    default: null
  });
  icon = prop<string>({
    type: String,
    default: ""
  });
  message = prop<string>({
    type: String,
    default: ""
  });
  isAutoDisplay = prop<boolean>({
    type: Boolean,
    default: true
  });
  isAutoClose = prop<boolean>({
    type: Boolean,
    default: false
  });
  showIconClose = prop<boolean>({
    type: Boolean,
    default: false
  });
  status = prop<string>({
    type: String,
    default: "success"
  });
  messageError = prop<string>({
    type: String,
    default: "Tunggu sampai customers selesai melunasi tagihan kurang bayar"
  });
  titleMessageError = prop<string>({
    type: String,
    default: "No. STT tidak bisa diupdate"
  });
  isSttNo = prop<boolean>({
    type: Boolean,
    default: true
  });
  customIconClose = prop<boolean>({
    type: Boolean,
    default: false
  });
}

@Options({
  emits: ["update:modelValue", "refresh", "close"]
})
export default class Notification extends Vue.with(Props) {
  formatPrice(value: number) {
    return formatPrice(
      value,
      "",
      AccountController.accountData.countryCode === "my" ? "MYR" : "IDR"
    );
  }

  closeNotification() {
    this.$emit("update:modelValue", false);
    this.$emit("close");
  }

  onRefresh(e: any) {
    this.$emit("refresh", e);
    this.closeNotification();
  }

  // update list
  mounted() {
    this.refreshList();
  }

  timer: any = "";
  updated() {
    this.refreshList();
    if (this.isAutoClose) {
      if (this.modelValue) {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
          this.closeNotification();
        }, this.timeout * 1000);
      } else {
        this.closeNotification();
      }
    }
  }
  refreshList() {
    if (this.isAutoDisplay && !this.modelValue && this.timeout) {
      setTimeout(() => {
        this.$emit("update:modelValue", true);
      }, this.timeout * 1000);
    }
  }
}
</script>

<style scoped>
.notification-card {
  position: fixed;
  right: 2rem;
  top: 2rem;
}
.notification-enter-active,
.notification-leave-active {
  transition: all 1s ease-out;
}
.notification-enter-from,
.notification-leave-to {
  transform: translateX(500px);
}
</style>
