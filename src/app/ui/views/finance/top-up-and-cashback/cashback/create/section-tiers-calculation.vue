<template>
  <Title label="Perhitungan Tier" class="text-20px" />
  <div class="flex flex-wrap flex-row bg-gray-lp-700 p-4 rounded w-14/20">
    <div class="w-1/12 font-semibold text-12px xxl:text-14px">Tier</div>
    <div class="w-4/12 font-semibold text-12px xxl:text-14px">
      Minimum Top Up <span class="text-red-lp-300 font-normal pl-1">*</span>
    </div>
    <div class="w-4/12 font-semibold text-12px xxl:text-14px">
      Maksimum Top Up <span class="text-red-lp-300 font-normal pl-1">*</span>
    </div>
    <div class="w-3/12 font-semibold text-12px xxl:text-14px">
      Cashback <span class="text-red-lp-300 font-normal pl-1">*</span>
    </div>
  </div>
  <div
    v-for="(config, index) of form.ccbTiers"
    :key="index"
    class="flex flex-wrap flex-row items-start pb-6 border-b border-dashed w-14/20"
  >
    <div class="w-1/12">
      <p class="p-4">{{ index + 1 }}</p>
    </div>
    <div class="w-4/12 flex flex-row">
      <div class="w-10/12">
        <lp-input
          :error-icon="false"
          v-model="config.min_balance"
          :format="formatTiers"
          prefix="Rp"
          :disabled="index > 0"
          disableBackground
          v-bind="isErrorMinTopUp(index)"
        />
      </div>
      <div class="p-4 pl-6">&lt;</div>
    </div>
    <div class="w-4/12">
      <div class="w-10/12">
        <lp-input
          :error-icon="false"
          :format="formatTiers"
          v-model="config.max_balance"
          @change="(val) => changeMaxTopUp(val, index)"
          prefix="Rp"
          v-bind="isErrorMaxTopUp(index)"
        />
      </div>
    </div>
    <div class="w-2/12">
      <div class="w-10/12">
        <lp-input
          :error-icon="false"
          :format="formatDecimal"
          v-model="config.percentage"
          suffix="%"
          v-bind="isErrorPercentage(index)"
        />
      </div>
    </div>
    <div
      v-show="ableToRemoveTierss"
      @click="removeTiers(index)"
      class="self-center cursor-pointer ml-3 relative"
    >
      <img src="@/app/ui/assets/svg/x-gray.svg" alt="x" />
    </div>
  </div>
  <div v-show="ableToAddTierss" class="flex flex-row justify-between py-4">
    <div @click="addTiers" class="cursor-pointer flex gap-3 text-red-lp-300">
      <img src="@/app/ui/assets/svg/plus-active.svg" alt="plus active" />
      Tier
    </div>
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import {
  formatInputMoneyWithDecimal,
  formatInputNumberOnly,
  parseInputFloatToFloat,
} from "@/app/infrastructures/misc/Utils";
import { CashbackConfigurationController } from "@/app/ui/controllers/CashbackConfigController";
import { Vue } from "vue-class-component";

export default class SectionTiersCalculation extends Vue {
  mounted() {
    CashbackConfigurationController.setIsErrorValidationTiers(false);
  }
  get form() {
    return CashbackConfigurationController.form;
  }

  addTiers() {
    this.form.ccbTiers.push({
      no: this.form.ccbTiers.length + 1,
      min_balance: this.form.ccbTiers[this.form.ccbTiers.length - 1].max_balance,
      max_balance: 0,
      percentage: 0,
    });
  }
  removeTiers(index: number) {
    this.form.ccbTiers.splice(index, 1);
    this.form.ccbTiers[index].min_balance =
      this.form.ccbTiers[index - 1].max_balance;
  }
  formatTiers(value: string) {
    return formatInputNumberOnly(value);
  }
  formatDecimal(value: string) {
    return formatInputMoneyWithDecimal(value, 2);
  }
  isErrorMinTopUp(index: number) {
    CashbackConfigurationController.setIsErrorMinTopUp(
      !(
        parseInputFloatToFloat(
          this.form.ccbTiers[index].min_balance.toString()
        ) < 1000
      )
    );
    if (!this.form.ccbTiers[index].min_balance) return;
    return {
      error: parseInputFloatToFloat(this.form.ccbTiers[index].min_balance.toString()) <
      1000,
      errorCaption: `Minimum nilai Rp1.000.`,
    };
  }
  isErrorMaxTopUp(index: number) {
    CashbackConfigurationController.setIsErrorMaxTopUp(
      this.form.ccbTiers.length - 1 === index
        ? true
        : !(
            parseInputFloatToFloat(
              this.form.ccbTiers[index].max_balance.toString()
            ) <
              parseInputFloatToFloat(
                this.form.ccbTiers[index].min_balance.toString()
              ) || !this.form.ccbTiers[index].max_balance
          )
    );
    if (!this.form.ccbTiers[index].max_balance) return;
    return {
      error:  this.form.ccbTiers.length - 1 === index &&
      !this.form.ccbTiers[index].max_balance
        ? false
        : parseInputFloatToFloat(
            this.form.ccbTiers[index].max_balance.toString()
          ) <=
          parseInputFloatToFloat(
            this.form.ccbTiers[index].min_balance.toString()
          ),
      errorCaption: `Nominal harus lebih besar dari minimum`,
    };
  }

  isErrorPercentage(index: number) {
    CashbackConfigurationController.setIsErrorPercentage(
      !(
        parseInputFloatToFloat(
          this.form.ccbTiers[index].percentage.toString()
        ) < 0.1 ||
        parseInputFloatToFloat(
          this.form.ccbTiers[index].percentage.toString()
        ) > 100
      )
    );
    if (!this.form.ccbTiers[index].percentage) return;
    return {
      error: parseInputFloatToFloat(this.form.ccbTiers[index].percentage.toString()) <
        0.1 ||
      parseInputFloatToFloat(this.form.ccbTiers[index].percentage.toString()) >
        100,
      errorCaption:
        parseInputFloatToFloat(
          this.form.ccbTiers[index].percentage.toString()
        ) > 100
          ? `Maximum cashback 100%.`
          : `Minimum cashback 0.1%.`,
    };
  }
  changeMaxTopUp(val: any, index: number) {
    this.form.ccbTiers[index + 1].min_balance = val;
  }
  get ableToAddTierss() {
    return this.form.ccbTiers.length < 10;
  }
  get ableToRemoveTierss() {
    return this.form.ccbTiers.length > 1;
  }
}
</script>