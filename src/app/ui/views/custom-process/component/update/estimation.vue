<template>
  <div class="flex flex-row items-center justify-end w-full">
    <div
      class="flex flex-row z-20 items-center"
      v-click-outside="() => onCloseAnywhere(false)"
    >
      <template v-if="shipmentDetail.sttBookedForType === 'pos'">
        <div class="float-left pl-18 pt-3 pr-4">
          <div class="ml-1 relative">
            <Tooltip
              v-show="isOpenTooltip"
              title=""
              message="Perbarui Harga"
              footer=""
              :isArrowBottom="false"
              isArrowRight
              style="width: 150px; margin-top: -1em; margin-left: -14em"
            />
            <img
              alt=""
              class="cursor-pointer"
              src="@/app/ui/assets/svg/refresh.svg"
              @mouseenter="onOpenTooltip(true)"
              @mouseleave="onOpenTooltip(false)"
              @click="getEstimationPrice"
            />
          </div>
        </div>
        <div class="items-center w-36 cursor-pointer" @click="showDetail">
          <div class="text-12px xxl:text-14px text-gray-lp-300">
            Total Tarif
          </div>
          <div class="text-20px text-red-lp-100 font-bold">
            {{ currency(dataDetail.totalTariff) }}
          </div>
        </div>
        <div class="float-right pt-3 pl-4">
          <img
            alt=""
            :class="`cursor-pointer ${isShow ? '' : 'hidden'}`"
            src="@/app/ui/assets/svg/chevron-up-light.svg"
            @click="showDetail"
          />
          <img
            alt=""
            :class="`cursor-pointer ${isShow ? 'hidden' : ''}`"
            src="@/app/ui/assets/svg/chevron-down-light.svg"
            @click="showDetail"
          />
        </div>
      </template>
      <div class="items-center w-36 cursor-pointer" v-else>
        <div class="text-12px xxl:text-14px text-gray-lp-300">
          Total Tarif
        </div>
        <div class="text-20px text-red-lp-100 font-bold">
          IDR -
        </div>
      </div>
      <LpButton
        title="Simpan Perubahan"
        textColor="white"
        @click="onSave"
        class="pl-5"
        :disabled="disabledSubmit"
      />
    </div>
  </div>
  <div
    v-if="isShow"
    class="
      absolute
      border-l
      z-10
      border-r
      flex flex-col
      bg-gray-lp-700
      rounded-bl rounded-br
      shadow
      w-full
      -mr-8
    "
    style="margin-bottom: 360px; box-shadow: 0px -5px 5px -1px #e0e0e0"
  >
    <div class="border-b border-gray-lp-700 py-4">
      <div class="flex flex-row justify-between ml-4 mr-8">
        <div class="font-semibold text-20px pr-48 pl-4">Detail Pembayaran</div>
        <img
          src="@/app/ui/assets/svg/chevron-down-black.svg"
          alt=""
          class="cursor-pointer"
        />
      </div>
    </div>
    <div
      class="
        flex flex-row
        justify-between
        mx-8
        border-t border-b border-black-lp-300
      "
    >
      <div class="border-b border-gray-lp-700 py-4">
        <div class="flex flex-col">
          <div
            class="
              text-gray-lp-600 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex-col flex
            "
          >
            <div class="pt-4 font-semibold">City Rate</div>
            <div class="pt-2">{{ currency(dataDetail.cityRates) }}</div>
          </div>
          <div
            class="
              text-gray-lp-600 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex-col flex
            "
          >
            <div class="pt-8 font-semibold">Forward Rate</div>
            <div class="pt-2">{{ currency(dataDetail.forwardRates) }}</div>
          </div>
          <div
            class="
              text-gray-lp-600 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex-col flex
            "
          >
            <div class="pt-8 font-semibold text-black-lp-300">
              Biaya Pengiriman
            </div>
            <div class="flex flex-row space-x-2">
              <div class="pt-2 text-black-lp-300">
                {{ currency(dataDetail.shippingCost) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="border-b border-gray-lp-400 py-4">
        <div class="flex flex-col">
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-4 font-semibold">COD Amount</div>
            <div class="pt-2">
              {{ currency(dataDetail.codAmount) }}
            </div>
          </div>
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-8 font-semibold">COD Fee</div>
            <div class="pt-2">
              {{ currency(dataDetail.codFee) }}
            </div>
          </div>
        </div>
      </div>

      <div class="border-b border-gray-lp-400 py-4">
        <div class="flex flex-col">
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-4 font-semibold">Biaya Tambahan Komoditas</div>
            <div class="pt-2">
              {{ currency(dataDetail.commoditySurcharge) }}
            </div>
          </div>
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-8 font-semibold">Biaya Tambahan Berat</div>
            <div class="pt-2">
              {{ currency(dataDetail.heavyWeightSurcharge) }}
            </div>
          </div>
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-8 font-semibold">Biaya Tambahan Dokumen</div>
            <div class="pt-2">
              {{ currency(dataDetail.documentSurcharge) }}
            </div>
          </div>
        </div>
      </div>

      <div class="border-b border-gray-lp-400 py-4 pr-6">
        <div class="flex flex-col">
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-4 font-semibold">
              Asuransi
              <span
                class="text-black-lp-200 ml-1"
                v-if="dataDetail.insuranceName"
              >
                <span
                  class="
                    rounded
                    px-2
                    py-0
                    bg-gray-lp-400
                    text-12px
                    xxl:text-14px
                  "
                >
                  <span class="capitalize">{{
                    dataDetail.insuranceName.replace("Insurance", "")
                  }}</span>
                </span>
              </span>
            </div>
            <div class="pt-2">{{ currency(dataDetail.insuranceRates - dataDetail.insuranceAdminFee) }}</div>
          </div>
          <div
            class="
              text-black-lp-300 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          ></div>
          <div
            class="
              text-black-lp-200 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-8 font-semibold">Biaya Admin</div>
            <div class="pt-2">{{ currency(dataDetail.insuranceAdminFee) }}</div>
          </div>
          <div
            class="
              text-gray-lp-600 text-12px
              xxl:text-14px
              float-left
              pl-4
              flex flex-col
            "
          >
            <div class="pt-8 font-semibold">Est. Pajak</div>
            <div class="pt-2">{{ currency(dataDetail.taxRates) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue, prop } from "vue-class-component";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import formatPriceIDR from "@/app/infrastructures/misc/common-library/FormatPriceIDR";
import { CustomProcessEditAddressForm } from "@/domain/entities/CustomProcess";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { DistrictData } from "@/domain/entities/Location";
import { CustomProcessController } from "@/app/ui/controllers/CustomProcessController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { Commodity } from "@/domain/entities/Commodity";
import { ProductDeliveryData } from "@/domain/entities/Booking";

class Props {
  disabledSubmit = prop<boolean>({
    default: false,
    type: Boolean
  });
  form = prop<CustomProcessEditAddressForm>({
    default: new CustomProcessEditAddressForm({})
  });
  posIDForInternal = prop<string>({
    default: "",
    type: String
  })
}

@Options({
  emits: ["updateStatusErrorEmbargo", "onSubmit"],
  components: {
    Tooltip
  },
  directives: {
    "click-outside": {
      beforeMount: (el: any, binding: any) => {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: (el: any) => {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  }
})
export default class Estimation extends Vue.with(Props) {
  isShow = false;

  mounted() {
    this.getEstimationPrice();
  }

  unmounted() {
    BookingController.setDefaultEstimationPrice();
  }

  showDetail() {
    this.isShow = !this.isShow;
  }

  get shipmentDetail() {
    return CustomProcessController.shipmentDetail;
  }

  get dataProfile() {
    return CustomProcessController.dataProfile;
  }

  get dataDetail() {
    return BookingController.estimationPrice;
  }

  isOpenTooltip = false;
  onOpenTooltip(value: boolean) {
    this.isOpenTooltip = value;
  }

  onCloseAnywhere(value: boolean) {
    this.isShow = value;
  }

  currency(curr: number) {
    return formatPriceIDR(curr);
  }

  getEstimationPrice() {
    if (!this.disabledSubmit) {
      const destination: DistrictData = this.form
        .destinationCity as DistrictData;
      return CustomProcessController.getEstimationPrice({
        originId: this.form.statusStt === "MISBOOKING" && this.isInternal ? this.posIDForInternal : AccountController.accountData.account_location.district_code,
        destinationId: destination.code,
        commodityId:
          (this.form.commodity as Commodity).commodity_id ||
          this.shipmentDetail.sttCommodityId,
        productType:
          (this.form.product as ProductDeliveryData).name ||
          String(this.form.product) ||
          this.shipmentDetail.sttProductTypeName,
        accountType: this.shipmentDetail.sttBookedForType,
        accountRefId: this.shipmentDetail.sttBookedForId,
        goodsPrice: +this.shipmentDetail.sttGoodsEstimatePrice.replace(
          /\./g,
          ""
        ),
        insuranceType: this.shipmentDetail.sttInsuranceName,
        isWoodpacking: this.shipmentDetail.sttIsWoodPacking,
        isHaveTaxId:
          !!this.form.taxNumber || !!this.shipmentDetail.sttTaxNumber,
        pieces: this.shipmentDetail.SttPieces,
        isCod: false,
        codAmount: 0
      });
    }
    return false;
  }

  async onSave() {
    const resp = await this.getEstimationPrice();
    if (resp) this.$emit("onSubmit");
  }

  get isInternal() {
    return AccountController.accountData.isInternalAccount;
  }
}
</script>
