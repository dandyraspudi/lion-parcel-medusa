<template>
  <div
    class="bg-white flex flex-col text-12px xxl:text-14px overflow-hidden h-screen relative font-montserrat"
  >
    <breadcrumb />
    <div class="flex flex-row text-12px xxl:text-14px items-center">
      <div
        class="font-semibold text-20px mr-8 mt-8 whitespace-no-wrap text-gray-lp-300 capitalize"
      >
        Generate New Token
      </div>
    </div>
    <div class="text-16px text-gray-lp-800">
      Generate token to connect your app to Lion Parcel.
    </div>
    <div v-if="!isError">
      <div
        v-if="info"
        :class="`
          flex flex-row ${
            prompt[status]?.iconPosition === 'right' ? 'justify-between' : ''
          } w-full md:w-7/12 bg-${prompt[status]?.background} p-3 my-3
          text-${prompt[status]?.color} rounded-md
      `"
      >
        <div v-if="prompt[status]?.iconPosition === 'left'" :class="`text-${prompt[status]?.iconColor}`">
          <Icons
            :name="prompt[status]?.icon"
            :color="`text-${prompt[status]?.iconColor}`"
          />
        </div>
        <div class="pl-1">{{ prompt[status]?.text }}</div>
        <div v-if="prompt[status]?.iconPosition === 'right'">
          <div class="cursor-pointer pt-1" @click="closeInfo">OK</div>
        </div>
      </div>
      <div
        class="justify-start gap-1 lg:gap-0 lg:flex-row lg:justify-between lg:items-center"
      >
        <DataWrapper label="Client ID">
          <div class="flex flex-row w-full md:w-7/12 items-center gap-x-3">
            <div class="w-full">
              <lp-input
                v-model="shopifyData.clientKey"
                disabled
                disableBackground
              />
            </div>
            <lp-button
              title="Copy"
              outline
              customClass="text-red-lp-100"
              iconLeft="copy-clipboard"
              @click="copyClientId"
            />
          </div>
        </DataWrapper>
        <DataWrapper label="Client Secret">
          <div class="flex flex-row w-full md:w-7/12 items-center gap-x-3">
            <div class="w-full">
              <lp-input
                v-model="shopifyData.clientSecret"
                disabled
                disableBackground
              />
            </div>
            <lp-button
              title="Copy"
              outline
              customClass="text-red-lp-100"
              iconLeft="copy-clipboard"
              @click="copyClientSecreet"
            />
          </div>
        </DataWrapper>
        <div class="flex flex-row w-full md:w-7/12 items-center gap-x-3 mt-3">
          <lp-button
            title="Generate"
            isWidthFull
            textColor="white"
            :disabled="(!!shopifyData.clientSecret || !!shopifyData.clientKey) && status !== 'expired'"
            @click="generateClicked"
          />
        </div>
        <div class="font-semibold text-12px text-yellow-lp-1 mt-5">
          Is there a problem when generating token? Please contact
          <span class="text-blue-lp-400">+628172422122</span>
        </div>
      </div>
    </div>
    <div v-else class="w-full md:w-7/12 mt-5">
      <ErrorMessage
        imageWidth="24"
        errorImage="error-token-ngen"
        :errorMessage="$t('There was an error in our system, please try again')"
        :onTryAgain="generateLoad"
        customClassButton="h-10"
        customWordingButton="Try Again"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ShopifyController } from "../../controllers/ShopifyController";
import { ShopifyTokenData } from "@/domain/entities/Shopify";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import { CLIENT_ERROR } from "@/app/infrastructures/misc/Constants";
import copy from "copy-text-to-clipboard";

@Options({
  components: {},
})
export default class Shopify extends Vue {
  mounted() {
    this.generateLoad();
  }

  copyClientId() {
    if (this.shopifyData.clientKey && this.status !== 'expired') {
      this.setInfo("copied");
      this.wordingCopied = "Client ID successfully copied";
      copy(this.shopifyData.clientKey);
    }
  }

  copyClientSecreet() {
    if (this.shopifyData.clientSecret && this.status !== 'expired') {
      this.setInfo("copied");
      this.wordingCopied = "Client Secret successfully copied";
      copy(this.shopifyData.clientSecret);
    }
  }

  setInfo(status: string) {
    this.info = true;
    this.status = status;
  }

  closeInfo() {
    this.info = false;
  }

  info = true;
  status = "";
  wordingCopied = "";
  get prompt() {
    return {
      success: {
        icon: "check-circle",
        iconPosition: "left",
        text: "Token successfully created, please use it to connect app plugin.",
        color: "green-lp-400",
        background: "green-lp-500",
        iconColor: "green-lp-400"
      },
      expired: {
        icon: "warning-circle",
        iconPosition: "left",
        text: "Client ID & Client Secret expired, please generate again.",
        color: "orange-lp-300",
        background: "yellow-lp-400",
        iconColor: "yellow-lp-500"
      },
      copied: {
        icon: "",
        iconPosition: "right",
        text: this.wordingCopied,
        color: "white",
        background: "gray-lp-300",
        iconColor: "white"
      },
    };
  }

  shopifyData: ShopifyTokenData = new ShopifyTokenData();
  isError = false;
  isButtonGenerateClicked = false;

  async generateClicked() {
    this.isButtonGenerateClicked = true;
    this.generateProcess();
  }

  async generateLoad() {
    this.isButtonGenerateClicked = false;
    this.generateProcess();
  }

  async generateProcess() {
    this.isError = false;
    MainAppController.setLoadingModal(true);
    try {
      const method = this.isButtonGenerateClicked ? "post" : "get";
      const data = await ShopifyController.generateToken(method);
      this.info = true;
      if (this.statusSuccess(data.isExpiredClientCredential, data.clientKey, data.clientSecret)) {
        this.status = "success";
      } else if (this.noStatus(data.isExpiredClientCredential, data.clientKey, data.clientSecret)){
        this.status = "";
      } else {
        this.status = "expired";
      }
      this.shopifyData = data;
    } catch (error) {
      this.isError = true;
      if (this.isButtonGenerateClicked) {
        MainAppController.showErrorMessage(
          new ErrorMessageEntities({
            type: CLIENT_ERROR,
            message: "There was an error in our system, <br> please generate again.",
            title: "Token Generated Failed!"
          })
        );
      }
    }
    MainAppController.setLoadingModal(false);
  }

  statusSuccess(isExpiredClientCredential: boolean, clientKey: string, clientSecret: string) {
    return !isExpiredClientCredential && clientKey && clientSecret
  }

  noStatus(isExpiredClientCredential: boolean, clientKey: string, clientSecret: string) {
    return !isExpiredClientCredential && !clientKey && !clientSecret;
  }

}
</script>

<style>
</style>
