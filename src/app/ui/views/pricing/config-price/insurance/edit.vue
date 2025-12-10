<template>
  <PageDetailLazyLoad v-if="isLoading" :onBack="goBack" />
  <div v-else class="overflow-y-auto h-screen">
    <div
      class="flex flex-row justify-between items-center border-b border-gray-lp-400"
    >
      <div class="flex flex-row my-4">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          class="w-5 mr-3 cursor-pointer"
          @click="goBack"
          alt="back"
        />
        <div class="font-semibold text-20px mr-4 text-black-lp-200">
          Edit Configurable Price
        </div>
      </div>
      <div>
        <div class="inline-flex" v-if="isValidate">
          <button-fill
            title="Simpan"
            @click="openModalSave"
            class="px-8 bg-red-lp-300"
          />
        </div>
        <div class="inline-flex" v-else>
          <button
            class="cursor-not-allowed text-white bg-gray-lp-600 px-8 text-12px xxl:text-14px py-2 xxl:py-3 font-bold rounded-md focus:outline-none"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
    <div class="flex flex-row py-6">
      <div class="w-2/3 pr-8 pl-4 text-12px xxl:text-14px">
        <div class="w-3/4">
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">
              Nama Configurable Price
            </div>
            <input
              type="text"
              v-model="insurance.configPrice.configurablePriceName"
              :class="
                `py-1.5 xxl:py-3 px-3 rounded border opacity-50 border-gray-lp-400 focus:outline-none text-black-lp-200 my-2 w-full ${isDisabled &&
                  'bg-white'}`
              "
              :disabled="isDisabled"
            />
          </div>
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">
              Deskripsi
              <span class="font-normal text-gray-lp-500">(optional)</span>
            </div>
            <div class="xxl:pt-4 xxl:pb-4 py-4 textarea-address">
              <textarea
                v-model="insurance.configPrice.configurablePriceDescription"
                maxlength="250"
                class="textarea-inside text-black-lp-300 w-full resize-none focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div
          class="flex flex-col text-12px xxl:text-14px border-t border-gray-lp-400 mt-6"
        >
          <div
            class="font-semibold font-montserrat text-black-lp-300 text-20px pt-10 pb-8"
          >
            Daftar Asuransi <br />
            <span class="text-gray-lp-500 text-12px xxl:text-14px font-normal">
              Masukkan “0” disetiap input form bila tipe asuransi tidak ada
            </span>
          </div>
          <Accordion
            v-for="(e, i) in insurance.configurableInsurance.insuranceTypes"
            :key="i"
            :label="e.name"
            class="text-12px xxl:text-14px mb-5"
          >
            <template #header>
              <div class="font-semibold label-accordion flex flex-row">
                {{ e.name }}
                <img
                  src="@/app/ui/assets/svg/insurance-info.svg"
                  class="w-4 ml-2"
                  alt="info"
                />
              </div>
            </template>
            <div class="flex flex-col w-full text-gray-lp-300">
              <div class="flex flex-row p-10 py-8">
                <div class="flex flex-col w-1/2 mr-4">
                  <div class="flex flex-row">
                    <p class="text-12px xxl:text-14px font-semibold">
                      Harga Barang Min.
                    </p>
                    <img
                      src="@/app/ui/assets/svg/insurance-info.svg"
                      class="w-4 ml-2"
                      alt="info"
                    />
                  </div>
                  <div class="flex flex-row items-center relative w-full">
                    <div
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 border-gray-lp-400 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      IDR
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.priceGoodsMin"
                      @input="onInputFormatRupiahMinPrice(i)"
                      @keydown.space.prevent
                    />
                  </div>
                  <p class="text-12px text-gray-lp-500">
                    Masukkan 0 bila tidak ada Harga Barang Min.
                  </p>
                  <div class="flex flex-row items-center relative w-full">
                    <div
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 border-gray-lp-400 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      RM
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.priceGoodsMinMY"
                      @input="onInputFormatRupiahMinPriceMY(i)"
                      @keydown.space.prevent
                    />
                  </div>
                  <p class="text-12px text-gray-lp-500">
                    Masukkan 0 bila tidak ada Harga Barang Min.
                  </p>
                </div>
                <div class="flex flex-col w-1/2 mr-4">
                  <div class="flex flex-row">
                    <p class="text-12px xxl:text-14px font-semibold">
                      Harga Barang Maks.
                    </p>
                    <img
                      src="@/app/ui/assets/svg/insurance-info.svg"
                      class="w-4 ml-2"
                      alt="info"
                    />
                  </div>
                  <div class="flex flex-row items-center relative w-full">
                    <div
                      :class="
                        `${
                          isErrorMaxPriceGoods(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      IDR
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        }  ${
                          isErrorMaxPriceGoods(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      @input="onInputFormatRupiahMaxPrice(i)"
                      v-model="e.priceGoodsMax"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorMaxPriceGoods(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                  </div>
                  <div
                    v-show="isErrorMaxPriceGoods(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Harga Barang Maks. tidak boleh 0
                  </div>

                  <div class="flex flex-row items-center relative w-full mt-5">
                    <div
                      :class="
                        `${
                          isErrorMaxPriceGoodsMY(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      RM
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        }  ${
                          isErrorMaxPriceGoodsMY(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      @input="onInputFormatRupiahMaxPriceMY(i)"
                      v-model="e.priceGoodsMaxMY"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorMaxPriceGoodsMY(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                  </div>
                  <div
                    v-show="isErrorMaxPriceGoodsMY(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Harga Barang Maks. tidak boleh 0
                  </div>
                </div>
              </div>
              <div class="flex flex-row p-10 py-0">
                <div class="flex flex-col w-1/2 mr-4">
                  <div class="flex flex-row">
                    <p class="text-12px xxl:text-14px font-semibold">
                      Harga Premi Min.
                    </p>
                    <img
                      src="@/app/ui/assets/svg/insurance-info.svg"
                      class="w-4 ml-2"
                      alt="info"
                    />
                  </div>
                  <div class="flex flex-row items-center relative w-full">
                    <div
                      :class="
                        `${
                          isErrorMinInsurancePayment(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      IDR
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        } ${
                          isErrorMinInsurancePayment(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.pricePremiMin"
                      @input="onInputFormatRupiahPremiMin(i)"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorMinInsurancePayment(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                  </div>
                  <div
                    v-show="isErrorMinInsurancePayment(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Harga Premi Min. tidak boleh 0
                  </div>

                  <div class="flex flex-row items-center relative w-full">
                    <div
                      :class="
                        `${
                          isErrorMinInsurancePaymentMY(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      RM
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        } ${
                          isErrorMinInsurancePaymentMY(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.pricePremiMinMY"
                      @input="onInputFormatRupiahPremiMinMY(i)"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorMinInsurancePayment(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                  </div>
                  <div
                    v-show="isErrorMinInsurancePaymentMY(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Harga Premi Min. tidak boleh 0
                  </div>
                </div>
                <div class="flex flex-col w-1/2 mr-4">
                  <div class="flex flex-row">
                    <p class="text-12px xxl:text-14px font-semibold">
                      Harga Premi Maks.
                    </p>
                    <img
                      src="@/app/ui/assets/svg/insurance-info.svg"
                      class="w-4 ml-2"
                      alt="info"
                    />
                  </div>
                  <div class="flex flex-row items-center relative w-full">
                    <div
                      :class="
                        `${
                          isErrorMaxInsurancePayment(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      IDR
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        } ${
                          isErrorMaxInsurancePayment(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.pricePremiMax"
                      @input="onInputFormatRupiahPremiMax(i)"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorMaxInsurancePayment(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                  </div>
                  <div
                    v-show="isErrorMaxInsurancePayment(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Harga Premi Maks. tidak boleh 0
                  </div>

                  <div class="flex flex-row items-center relative w-full">
                    <div
                      :class="
                        `${
                          isErrorMaxInsurancePaymentMY(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2"
                    >
                      RM
                    </div>
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        } ${
                          isErrorMaxInsurancePaymentMY(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.pricePremiMaxMY"
                      @input="onInputFormatRupiahPremiMaxMY(i)"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorMaxInsurancePaymentMY(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                  </div>
                  <div
                    v-show="isErrorMaxInsurancePaymentMY(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Harga Premi Maks. tidak boleh 0
                  </div>
                </div>
              </div>
              <div class="flex flex-row p-10">
                <div class="flex flex-col w-1/2 mr-4">
                  <div class="flex flex-row">
                    <p class="text-12px xxl:text-14px font-semibold">
                      Besaran Premi
                    </p>
                    <img
                      src="@/app/ui/assets/svg/insurance-info.svg"
                      class="w-4 ml-2"
                      alt="info"
                    />
                  </div>
                  <div class="flex flex-row items-center relative w-1/2">
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        } ${
                          isErrorInsuranceCost(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      type="text"
                      class="py-1.5 w-full xxl:py-3 px-3 rounded-r-none rounded-l-md border focus:outline-none focus:shadow my-1.5 text-black-lp-300"
                      v-model="e.cost"
                      @input="onInputFormatFeeInsurance(i)"
                      @keydown.space.prevent
                    />
                    <div
                      v-if="isErrorInsuranceCost(i)"
                      class="pointer-events-none absolute inset-y-0 right-0 mr-6 flex items-center px-2 text-gray-700"
                    >
                      <img
                        src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                        class="w-5 mr-3"
                        alt="warning"
                      />
                    </div>
                    <div
                      :class="
                        `${
                          isErrorInsuranceCost(i)
                            ? 'border-red-lp-100'
                            : 'border-gray-lp-400'
                        }`
                      "
                      class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2.5"
                    >
                      %
                    </div>
                  </div>
                  <div
                    v-show="isErrorInsuranceCost(i)"
                    class="text-red-lp-100 text-12px xxl:text-14px"
                  >
                    Besaran Premi tidak boleh 0
                  </div>
                </div>
                <div class="flex flex-col w-1/2 mr-4">
                  <div class="flex flex-row">
                    <p class="text-12px xxl:text-14px font-semibold">
                      Komisi POS
                    </p>
                    <img
                      src="@/app/ui/assets/svg/insurance-info.svg"
                      class="w-4 ml-2"
                      alt="info"
                    />
                  </div>
                  <div class="flex flex-row items-center relative w-1/2">
                    <input
                      :disabled="isInputShouldDisabled(e)"
                      :class="
                        `${
                          isInputShouldDisabled(e) ? 'cursor-not-allowed' : ''
                        }`
                      "
                      type="text"
                      class="py-1.5 xxl:py-3 px-3 rounded-r-none rounded-l-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full"
                      v-model="e.commisionPos"
                      @input="onInputFormatCommisionPos(i)"
                      @keydown.space.prevent
                    />
                    <div
                      class="bg-gray-lp-700 rounded-r-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2.5"
                    >
                      %
                    </div>
                  </div>
                  <p class="text-12px text-gray-lp-500">
                    Masukkan 0 bila tidak ada Komisi POS.
                  </p>
                </div>
              </div>
            </div>
          </Accordion>
        </div>
        <div
          class="flex flex-col text-12px xxl:text-14px border-t border-gray-lp-400 mt-6"
        >
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">Nama Vendor</div>
            <input
              type="text"
              class="py-1.5 xxl:py-3 px-3 w-1/3 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300"
              v-model="insurance.configurableInsurance.insuranceVendorName"
            />
          </div>
          <div class="py-3">
            <div class="font-semibold text-black-lp-300">API Url</div>
            <Select
              :dataSelect="apiData"
              :onOpenSelect="onOpenApiSelect"
              :onCloseSelect="onCloseApiSelect"
              :isOpenMenu="apiSelect"
              :onChooseSelect="onSelectApi"
              :value="insurance.configurableInsurance.insuranceIsApiUrl"
              class="w-1/3 whitespace-no-wrap"
            />
          </div>
          <div
            class="py-3"
            v-show="insurance.configurableInsurance.insuranceIsApiUrl === 'yes'"
          >
            <div class="font-semibold text-black-lp-300">API Url</div>
            <input
              type="text"
              class="py-1.5 xxl:py-3 px-3 w-3/4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300"
              v-model="insurance.configurableInsurance.insuranceApiUrl"
            />
          </div>
          <div
            class="py-3"
            v-show="insurance.configurableInsurance.insuranceIsApiUrl === 'yes'"
          >
            <div class="font-semibold text-black-lp-300">API Token</div>
            <input
              type="text"
              class="py-1.5 xxl:py-3 px-3 w-3/4 rounded border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300"
              v-model="insurance.configurableInsurance.insuranceApiToken"
            />
          </div>
          <div
            class="py-3 flex flex-row items-center"
            v-show="insurance.configurableInsurance.insuranceIsApiUrl === 'yes'"
          >
            <div>
              <button-fill
                title="Test API"
                @click="testApi"
                class="px-8 bg-red-lp-300"
              />
            </div>
            <div
              class="font-montserrat font-medium ml-6 text-gray-lp-600"
              v-show="showTest"
            >
              API On Check...
            </div>
            <div class="flex flex-row ml-6" v-show="showSuccess">
              <img
                src="@/app/ui/assets/svg/check-circle.svg"
                class="w-4 cursor-pointer"
                alt="ok"
              />
              <p class="font-montserrat font-medium ml-1 text-green-lp-100">
                Check Successfull
              </p>
            </div>
            <div class="flex flex-row ml-6" v-show="showError">
              <img
                src="@/app/ui/assets/svg/x-circle.svg"
                class="w-4 cursor-pointer"
                alt="x"
              />
              <p class="font-montserrat font-medium ml-1 text-red-lp-750">
                Check Failed
              </p>
            </div>
          </div>
        </div>
        <div
          class="flex flex-col text-12px xxl:text-14px border-t border-gray-lp-400 mt-6"
        >
          <div class="py-3">
            <div
              class="font-semibold mt-2 text-12px xxl:text-14px text-black-lp-300"
            >
              Status Configurable Price
            </div>
            <div class="my-1 text-gray-lp-500 max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </div>
            <div
              class="flex flex-row text-12px xxl:text-14px items-center text-black-lp-300 my-4"
            >
              <div
                @click="() => onOpenStatusConfigurablePrice()"
                :class="
                  `toggle-switch inline-block cursor-pointer ${
                    statusInsurance()
                      ? 'toggle-active bg-red-lp-100'
                      : 'bg-gray-lp-200'
                  }`
                "
              >
                <div class="toggle-knob bg-white inline-block"></div>
              </div>
              <div class="ml-4">
                Configurable Price
                {{ statusInsurance() ? "Aktif" : "Tidak Aktif" }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="w-1/3 px-8 text-12px xxl:text-14px border-l border-gray-lp-400"
      >
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">
            Status Configurable Price
          </div>
          <div class="text-gray-lp-300 my-1">
            <div class="flex">
              <div
                :class="
                  `rounded-full px-2 py-0 font-medium ${
                    statusInsurance() ? 'bg-green-lp-300' : 'bg-red-lp-600'
                  } ${
                    statusInsurance() ? 'text-green-lp-200' : 'text-red-lp-500'
                  }`
                "
              >
                <span>
                  {{ statusInsurance() ? "Active" : "Inactive" }}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Tanggal Dibuat</div>
          <div class="text-gray-lp-300 my-1">
            {{ formatDate(insurance.configPrice.configurablePriceCreatedAt) }}
          </div>
          <div class="text-gray-lp-500">
            {{ insurance.configPrice.configurablePriceCreatedBy }}
          </div>
        </div>
        <div class="py-3">
          <div class="font-semibold text-black-lp-300">Terakhir Diubah</div>
          <div class="text-gray-lp-300 my-1">
            {{
              insurance.configPrice.configurablePriceUpdatedAt ===
                "0001-01-01T00:00:00Z" ||
              insurance.configPrice.configurablePriceUpdatedAt === "" ||
              insurance.configPrice.configurablePriceUpdatedAt === null
                ? formatDate(insurance.configPrice.configurablePriceCreatedAt)
                : formatDate(insurance.configPrice.configurablePriceUpdatedAt)
            }}
          </div>
          <div class="text-gray-lp-500">
            {{
              insurance.configPrice.configurablePriceUpdatedAt ===
                "0001-01-01T00:00:00Z" ||
              insurance.configPrice.configurablePriceUpdatedAt === "" ||
              insurance.configPrice.configurablePriceUpdatedAt === null
                ? insurance.configPrice.configurablePriceCreatedBy
                : insurance.configPrice.configurablePriceUpdatedBy
            }}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- STATUS CONFIGURABLE PRICE -->
  <Modal
    v-show="openStatusConfigurablePrice"
    :onClose="onCloseStatusConfigurablePrice"
    :onSubmit="changeStatusConfigurablePrice"
    title="Non-aktifkan Configurable Price"
    message="Non Aktif Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod"
    image="warning"
    textSuccess="Non-aktifkan"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onClose="handlerCancelClose"
    :onSubmit="handlerClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Modal Success -->
  <Modal
    v-show="modalSuccess"
    :onSubmit="onCloseModalSuccess"
    title="Perubahan Disimpan"
    :message="`${messageSuccess}`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave()"
    :onSubmit="onEditConfigPrice"
    :onClose="closeModalSave"
    title="Konfirmasi Perubahan Configurable Price"
    :message="
      `Anda yakin akan menyimpan perubahan untuk Detail “${insurance.configPrice.configurablePriceName}”`
    "
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, Vue } from "vue-class-component";
import axios from "axios";
import {
  dateToDateString,
  dateToTime,
  formatInputMoney,
  formatInputMoneyWithDecimal,
  replaceComma
} from "@/app/infrastructures/misc/Utils";
import { InsuranceController } from "@/app/ui/controllers/InsuranceController";
import { AuthController } from "@/app/ui/controllers/AuthController";
import Accordion from "@/app/ui/components/accordion/index.vue";
import Input from "@/app/ui/components/input/index.vue";

@Options({
  components: {
    Input,
    Accordion
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (!this.modalSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      InsuranceController.setModalSuccess(false);
      next();
    }
  }
})
export default class Edit extends Vue {
  isDisabled = true;
  apiData = [
    { name: "Yes", value: "yes" },
    { name: "Manual", value: "manual" }
  ];
  apiSelect = false;
  statusApi = "";
  showSuccess = false;
  showTest = false;
  openStatusConfigurablePrice = false;
  isEditTerminated = false;
  answer = false;
  newPath = "";
  modalSave = false;
  convertedInsurances: Array<any> = [];
  showError = false;

  onOpenApiSelect() {
    this.apiSelect = true;
  }

  onCloseApiSelect() {
    this.apiSelect = false;
  }

  convertInputMoney(value: string) {
    if (String(value)?.charAt(0) === "0") {
      return String(value)?.replace(String(value)?.charAt(1), "");
    } else {
      value = String(value)?.replace(/[\D]+/g, "");
      return formatInputMoney(value);
    }
  }

  onInputFormatRupiahMaxPrice(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].priceGoodsMax = this.convertInputMoney(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.priceGoodsMax
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .priceGoodsMax;
  }

  onInputFormatRupiahMaxPriceMY(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].priceGoodsMaxMY = formatInputMoneyWithDecimal(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.priceGoodsMaxMY
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .priceGoodsMaxMY;
  }


  onInputFormatRupiahMinPrice(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].priceGoodsMin = this.convertInputMoney(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.priceGoodsMin
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .priceGoodsMin;
  }

  onInputFormatRupiahMinPriceMY(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].priceGoodsMinMY = formatInputMoneyWithDecimal(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.priceGoodsMinMY
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .priceGoodsMinMY;
  }

  onInputFormatRupiahPremiMax(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].pricePremiMax = this.convertInputMoney(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.pricePremiMax
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .pricePremiMax;
  }

  onInputFormatRupiahPremiMaxMY(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].pricePremiMaxMY = formatInputMoneyWithDecimal(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.pricePremiMaxMY
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .pricePremiMaxMY;
  }

  onInputFormatRupiahPremiMin(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].pricePremiMin = this.convertInputMoney(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.pricePremiMin
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .pricePremiMin;
  }

  onInputFormatRupiahPremiMinMY(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].pricePremiMinMY = formatInputMoneyWithDecimal(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.pricePremiMinMY
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .pricePremiMinMY;
  }


  onInputFormatFeeInsurance(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].cost = formatInputMoneyWithDecimal(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.cost
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx].cost;
  }

  onInputFormatCommisionPos(idx: number) {
    this.insurance.configurableInsurance.insuranceTypes[
      idx
    ].commisionPos = formatInputMoneyWithDecimal(
      this.insurance.configurableInsurance.insuranceTypes[idx]?.commisionPos
    );
    return this.insurance.configurableInsurance.insuranceTypes[idx]
      .commisionPos;
  }

  onOpenStatusConfigurablePrice() {
    if (this.statusInsurance()) {
      this.openStatusConfigurablePrice = !this.openStatusConfigurablePrice;
    } else {
      this.openStatusConfigurablePrice = false;
      InsuranceController.setStatusInsurance(true);
    }
  }

  onCloseStatusConfigurablePrice() {
    this.openStatusConfigurablePrice = false;
  }

  changeStatusConfigurablePrice() {
    InsuranceController.setStatusInsurance(!this.statusInsurance());
    this.onCloseStatusConfigurablePrice();
  }

  onSelectApi(_: string, value: string) {
    this.onCloseApiSelect();
    this.insurance.configurableInsurance.insuranceIsApiUrl = value;
  }

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  onCloseModalSuccess() {
    this.goBack();
  }

  openSave() {
    return InsuranceController.modalSave;
  }

  openModalSave() {
    InsuranceController.setModalSave(true);
  }

  closeModalSave() {
    InsuranceController.setModalSave(false);
  }

  onEditConfigPrice() {
    this.setInsurances(this.insurance.configurableInsurance.insuranceTypes);
    const payload = {
      configurablePriceId: this.insurance.configPrice.id,
      configurablePriceType: this.insurance.configPrice.configurablePriceType,
      configurablePriceDescription: this.insurance.configPrice
        .configurablePriceDescription,
      configurablePriceStatus: this.statusInsurance() ? "Active" : "Inactive",
      vendorName: this.insurance.configurableInsurance.insuranceVendorName,
      isApiUrl: this.insurance.configurableInsurance.insuranceIsApiUrl,
      apiUrl: this.insurance.configurableInsurance.insuranceApiUrl,
      apiToken: this.insurance.configurableInsurance.insuranceApiToken,
      insurances: this.convertedInsurances
    };
    InsuranceController.editInsurance(payload);
    this.closeModalSave();
  }

  replaceComma(str: string) {
    return replaceComma(str);
  }

  setInsurances(insurances: Array<any>) {
    this.convertedInsurances = insurances.map(key => ({
      id: key.id,
      type: key.type,
      name: key.name,
      price_goods_min: Number(this.replaceComma(key.priceGoodsMin)),
      price_goods_max: Number(this.replaceComma(key.priceGoodsMax)),
      price_premi_min: Number(this.replaceComma(key.pricePremiMin)),
      price_premi_max: Number(this.replaceComma(key.pricePremiMax)),
      price_goods_min_currency_myr: Number(key.priceGoodsMinMY.replaceAll(".", "").replaceAll(",", ".")),
      price_goods_max_currency_myr: Number(key.priceGoodsMaxMY.replaceAll(".", "").replaceAll(",", ".")),
      price_premi_min_currency_myr: Number(key.pricePremiMinMY.replaceAll(".", "").replaceAll(",", ".")),
      price_premi_max_currency_myr: Number(key.pricePremiMaxMY.replaceAll(".", "").replaceAll(",", ".")),
      cost: Number(String(key.cost).replace(",", ".")),
      commission_pos: Number(String(key.commisionPos).replace(",", "."))
    }));
  }

  mounted() {
    this.getDetailInsurance(this.$route.params.id);
  }

  getDetailInsurance(id: any) {
    return InsuranceController.getDetailInsurance({ id });
  }

  fetchDetailInsurance() {
    this.getDetailInsurance(this.$route.params.id);
  }

  get isLoading() {
    return InsuranceController.isLoading;
  }

  get modalSuccess() {
    return InsuranceController.modalSuccess;
  }

  get messageSuccess() {
    return InsuranceController.messageSuccess;
  }

  get isValidate() {
    const result = true;
    for (
      let i = 0;
      i < this.insurance.configurableInsurance.insuranceTypes.length;
      i++
    ) {
      const key = this.insurance.configurableInsurance.insuranceTypes[i];
      if (this.insurance.configurableInsurance.insuranceIsApiUrl === "manual") {
        if (
          !this.insurance.configurableInsurance.insuranceVendorName ||
          !key.priceGoodsMin ||
          !key.priceGoodsMax ||
          !key.pricePremiMax ||
          !key.pricePremiMin ||
          !key.priceGoodsMinMY ||
          !key.priceGoodsMaxMY ||
          !key.pricePremiMaxMY ||
          !key.pricePremiMinMY ||
          !key.cost ||
          !key.commisionPos
        ) {
          return false;
        }
      } else if (
        !this.insurance.configurableInsurance.insuranceVendorName ||
        !this.insurance.configurableInsurance.insuranceApiUrl ||
        !this.insurance.configurableInsurance.insuranceApiToken ||
        !key.priceGoodsMin ||
        !key.priceGoodsMax ||
        !key.pricePremiMax ||
        !key.pricePremiMin ||
        !key.priceGoodsMinMY ||
        !key.priceGoodsMaxMY ||
        !key.pricePremiMaxMY ||
        !key.pricePremiMinMY ||
        !key.cost ||
        !key.commisionPos
      ) {
        return false;
      }
      if (
        Number(this.replaceComma(key.priceGoodsMin)) >
          Number(this.replaceComma(key.priceGoodsMax)) ||
        Number(this.replaceComma(key.pricePremiMin)) >
          Number(this.replaceComma(key.pricePremiMax)) ||
        Number(key.priceGoodsMinMY.replaceAll(".", "").replaceAll(",", ".")) >
          Number(key.priceGoodsMaxMY.replaceAll(".", "").replaceAll(",", ".")) ||
        Number(key.pricePremiMinMY.replaceAll(".", "").replaceAll(",", ".")) >
          Number(key.pricePremiMaxMY.replaceAll(".", "").replaceAll(",", "."))
      ) {
        return false;
      }
      if (
        this.isErrorMaxPriceGoods(i) ||
        this.isErrorMaxPriceGoodsMY(i) ||
        this.isErrorMinInsurancePayment(i) ||
        this.isErrorMinInsurancePaymentMY(i) ||
        this.isErrorMaxInsurancePayment(i) ||
        this.isErrorMaxInsurancePaymentMY(i) ||
        this.isErrorInsuranceCost(i)
      ) {
        return false;
      }
    }
    return result;
  }

  statusInsurance() {
    return InsuranceController.isStatusInsurance;
  }

  formatDate(date: string) {
    return `${dateToDateString(new Date(date))}, ${dateToTime(
      new Date(date)
    )} WIB`;
  }

  get insurance(): any {
    return InsuranceController.insurance;
  }

  goBack() {
    this.$router.push(
      `/tarif/configurable-price/insurance/${this.$route.params.id}`
    );
  }

  testApi() {
    this.showTest = true;
    this.showSuccess = false;
    this.showError = false;
    axios
      .get(`${this.insurance.configurableInsurance.insuranceApiUrl}`, {
        headers: {
          Authorization: `Bearer ${AuthController.token}`
        }
      })
      .then((res: any) => {
        if (res.status === 200) {
          this.showSuccess = true;
          this.showError = false;
        }
      })
      .catch(() => {
        this.showError = true;
        this.showSuccess = false;
      })
      .finally(() => {
        this.showTest = false;
      });
  }

  isInputShouldDisabled(insurance: any) {
    return insurance.type === "free";
  }

  isErrorMaxPriceGoods(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(this.replaceComma(insurance.priceGoodsMax)) <= 0;
  }

  isErrorMaxPriceGoodsMY(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(insurance.priceGoodsMaxMY.replaceAll(".", "").replaceAll(",", ".")) <= 0;
  }

  isErrorMinInsurancePayment(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(this.replaceComma(insurance.pricePremiMin)) <= 0;
  }

  isErrorMinInsurancePaymentMY(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(insurance.pricePremiMinMY.replaceAll(".", "").replaceAll(",", ".")) <= 0;
  }

  isErrorMaxInsurancePayment(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(this.replaceComma(insurance.pricePremiMax)) <= 0;
  }

  isErrorMaxInsurancePaymentMY(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(insurance.pricePremiMaxMY.replaceAll(".", "").replaceAll(",", ".")) <= 0;
  }

  isErrorInsuranceCost(index: number) {
    const insurance = this.insurance.configurableInsurance.insuranceTypes[
      index
    ];
    if (insurance.type === "free") {
      return false;
    }
    return Number(this.replaceComma(insurance.cost)) <= 0;
  }

  formatRinggit(value: any) {
    return formatInputMoneyWithDecimal(value);
  }
}
</script>

<style scoped>
.textarea-address {
  @apply pt-4 pl-4 pr-3 rounded border border-gray-lp-400 my-1.5;
}

.textarea-address:focus-within {
  @apply outline-none shadow;
}

.textarea-inside {
  min-height: 120px;
  max-height: 100%;
}

/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}
</style>
