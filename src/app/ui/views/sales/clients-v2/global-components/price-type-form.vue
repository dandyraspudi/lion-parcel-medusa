<template>
  <div>
    <CardSelectorV2
      v-model="modelValue"
      :options="isEdit ? customPriceOptionEdit : customPriceOption"
      @onResetForm="onResetForm"
      @onSelectOption="onSelect"
    >
      <template #form>
        <!-- HARGA RETAIL -->
        <div class="flex flex-col">
          <template v-if="modelValue.isCustomRate === 'retail'">
            <div class="border-gray-lp-1400 border rounded-xl p-4">
              <div
                class="p-field-checkbox flex flex-row items-center mt-3 ml-2 mb-2"
              >
                <Checkbox
                  id="insurance"
                  v-model="modelValue.isInsurance"
                  :binary="true"
                />
                <label
                  class="ml-2.5 text-gray-lp-300 text-16px font-bold"
                  for="insurance"
                  >Asuransi</label
                >
              </div>
              <p class="text-12px font-normal font-montserrat text-gray-lp-600">
                Jika tidak dicentang, asuransi akan mengikuti retail (Tiering).
              </p>
              <div class="mt-6" style="width: 100.6%;">
                <Select
                  :onOpenSelect="onOpenSelectInsurance"
                  :onCloseSelect="onCloseSelectInsurance"
                  :isOpenMenu="isOpenSelectInsurance"
                  :value="modelValue.insurance"
                  :onChooseSelect="onSelectInsurance"
                  :isDisabled="!modelValue.isInsurance"
                  :disabledBackground="!modelValue.isInsurance"
                  :dataSelect="insurances"
                  class="whitespace-no-wrap my-2 z-10"
                />
              </div>
              <div class="w-full">
                <lp-input
                  v-if="
                    modelValue.isInsurance &&
                      modelValue.insurance === 'custom-rates'
                  "
                  v-model="modelValue.customRates"
                  :error="error.customRates"
                  @change="validateCustomRates"
                  :errorCaption="errorCaptionCustomRates"
                  placeholder="e.g 20"
                  min="2"
                  max="99"
                  suffix="%"
                  :isErrorIconInput="false"
                  type="number"
                  isFloatingPrefixNumber
                />
              </div>
            </div>
          </template>
          <!-- HARGA NORMAL -->
          <template v-if="modelValue.isCustomRate === 'normal'">
            <div class="grid grid-cols-2 gap-x-4">
              <!-- LEFT SIDE -->
              <div
                class="border-gray-lp-1400 border rounded-xl flex flex-col p-4 gap-y-4"
              >
                <DataWrapper label="Versi Harga Normal" class="w-full">
                  <SelectSearch
                    class="mt-2"
                    @filter="fetchVersionRates"
                    :isLoading="loadingVersionRates"
                    :options="versionRates"
                    keyName="rateVersionName"
                    keyValue="rateVersionName"
                    placeholder="Pilih Versi Harga"
                    v-model="modelValue.versionBasic"
                  />
                </DataWrapper>
                <DataWrapper label="3LC Origin" class="w-full">
                  <MultipleSelectSearch
                    modal-title="3LC Origin Terpilih"
                    option-name="kota"
                    customDisplayAll="Semua 3LC"
                    @focus="fetchCity"
                    @filter="filterCity"
                    :options="cityOptions"
                    v-model="modelValue.originCities"
                    keyName="name"
                    keyValue="value"
                    placeholder="Pilih 3LC sesuai kebutuhan klien Anda"
                    :isLoading="isLoadingCity"
                    showReset
                    @change="
                      {
                      }
                    "
                    class="mt-2"
                    able-to-delete-in-modal
                  />
                </DataWrapper>
                <DataWrapper label="Diskon" class="w-full">
                  <lp-input
                    class="mt-2"
                    :format="formatFloat"
                    v-model="modelValue.discount"
                    :error="error.discount"
                    @change="validateDiscount"
                    errorCaption="Masukan diskon 0 sampai 30"
                    placeholder="e.g 20"
                    min="0"
                    max="100"
                    suffix="%"
                  />
                </DataWrapper>
              </div>
              <!-- RIGHT SIDE -->
              <div class="border-gray-lp-1400 border rounded-xl p-4">
                <div
                  class="p-field-checkbox flex flex-row items-center mt-3 ml-2 mb-2"
                >
                  <Checkbox
                    id="insurance"
                    v-model="modelValue.isInsurance"
                    :binary="true"
                  />
                  <label
                    class="ml-2.5 text-gray-lp-300 text-16px font-bold"
                    for="insurance"
                    >Asuransi</label
                  >
                </div>
                <p
                  class="text-12px font-normal font-montserrat text-gray-lp-600"
                >
                  Jika tidak dicentang, asuransi akan mengikuti retail
                  (Tiering).
                </p>
                <div class="mt-6" style="width: 100.6%;">
                  <Select
                    :onOpenSelect="onOpenSelectInsurance"
                    :onCloseSelect="onCloseSelectInsurance"
                    :isOpenMenu="isOpenSelectInsurance"
                    :value="modelValue.insurance"
                    :onChooseSelect="onSelectInsurance"
                    :isDisabled="!modelValue.isInsurance"
                    :disabledBackground="!modelValue.isInsurance"
                    :dataSelect="insurances"
                    class="whitespace-no-wrap my-2 z-10"
                  />
                </div>
                <div class="w-full">
                  <lp-input
                    v-if="
                      modelValue.isInsurance &&
                        modelValue.insurance === 'custom-rates'
                    "
                    v-model="modelValue.customRates"
                    :error="error.customRates"
                    @change="validateCustomRates"
                    :errorCaption="errorCaptionCustomRates"
                    placeholder="e.g 20"
                    min="2"
                    max="99"
                    suffix="%"
                    :isErrorIconInput="false"
                    type="number"
                    isFloatingPrefixNumber
                  />
                </div>
              </div>
            </div>
          </template>
        </div>
        <!-- HARGA KHUSUS -->
        <template v-if="modelValue.isCustomRate === 'khusus'">
          <DataWrapper label="Versi Harga Khusus" class="w-full mb-5">
            <lp-input
              :model-value="
                isEdit
                  ? modelValue.detailData.clientCurrentRate
                      .clientVersionCustomRate
                  : modelValue.versionName
              "
              @update:model-value="
                isEdit
                  ? (modelValue.detailData.clientCurrentRate.clientVersionCustomRate = $event)
                  : (modelValue.versionName = $event)
              "
              placeholder="Masukan versi harga"
              :error="isExist"
              errorCaption="Data nama versi sudah tersedia"
              @change="() => setIsExist(false)"
              :disabled="isEdit"
            />
          </DataWrapper>

          <div class="grid grid-cols-2 gap-x-4">
            <!-- LEFT SIDE -->
            <div
              class="border-gray-lp-1400 border rounded-xl flex flex-col p-4 gap-y-4"
            >
              <div class="flex flex-col">
                <p class="text-20px text-gray-lp-300 font-bold">
                  Harga
                </p>
                <p class="text-14px text-gray-lp-600 font-normal">
                  Upload kecamatan/kota sesuai permintaan rute.
                </p>
              </div>
              <DataWrapper label="Berkas Lampiran" class="w-full" asterisk>
                <UploadFile
                  :check-column="columnToValidate"
                  :maxRows="160000"
                  type="xlsx"
                  v-model="modelValue.archiveFile"
                />
                <div class="rounded bg-gray-lp-1000 p-4 flex justify-between">
                  <div class="flex flex-row gap-x-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                    >
                      <path
                        d="M14.6666 5.74609H9.33325V8.74609H14.6666V5.74609Z"
                        fill="#21A366"
                      />
                      <path
                        d="M14.6667 8.74609H4V14.0794C4 14.4478 4.29833 14.7461 4.66667 14.7461H14C14.3683 14.7461 14.6667 14.4478 14.6667 14.0794V8.74609Z"
                        fill="#185C37"
                      />
                      <path
                        d="M14.6666 8.74609H9.33325V11.7461H14.6666V8.74609Z"
                        fill="#107C42"
                      />
                      <path
                        d="M9.33333 5.74609H4V8.74609H9.33333V5.74609Z"
                        fill="#3FA071"
                      />
                      <path
                        d="M13.9999 2.74609H9.33325V5.74609H14.6666V3.41276C14.6666 3.04443 14.3683 2.74609 13.9999 2.74609Z"
                        fill="#33C481"
                      />
                      <path
                        d="M4.66667 2.74609H9.33333V5.74609H4V3.41276C4 3.04443 4.29833 2.74609 4.66667 2.74609Z"
                        fill="#21A366"
                      />
                      <path
                        opacity="0.05"
                        d="M7.43967 5.07812H4V13.0781H7.43967C8.11733 13.0781 8.66667 12.5288 8.66667 11.8511V6.30512C8.66667 5.62746 8.11733 5.07812 7.43967 5.07812Z"
                        fill="black"
                      />
                      <path
                        opacity="0.07"
                        d="M7.40433 12.7471H4V5.19141H7.40433C7.979 5.19141 8.44467 5.65707 8.44467 6.23174V11.7067C8.44433 12.2814 7.97867 12.7471 7.40433 12.7471Z"
                        fill="black"
                      />
                      <path
                        opacity="0.09"
                        d="M7.36867 12.4118H4V5.30078H7.36867C7.84 5.30078 8.222 5.68278 8.222 6.15411V11.5584C8.22233 12.0298 7.84 12.4118 7.36867 12.4118Z"
                        fill="black"
                      />
                      <path
                        d="M7.33301 12.0807H1.99967C1.63134 12.0807 1.33301 11.7824 1.33301 11.4141V6.08073C1.33301 5.7124 1.63134 5.41406 1.99967 5.41406H7.33301C7.70134 5.41406 7.99967 5.7124 7.99967 6.08073V11.4141C7.99967 11.7824 7.70134 12.0807 7.33301 12.0807Z"
                        fill="url(#paint0_linear_6530_41742)"
                      />
                      <path
                        d="M3.26896 7.07812H4.06429L4.70963 8.32946L5.39163 7.07812H6.13463L5.11096 8.74479L6.15796 10.4115H5.37429L4.67096 9.10146L3.97063 10.4115H3.17529L4.23963 8.73879L3.26896 7.07812Z"
                        fill="white"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_6530_41742"
                          x1="1.57467"
                          y1="5.65573"
                          x2="7.68467"
                          y2="11.7657"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stop-color="#18884F" />
                          <stop offset="1" stop-color="#0B6731" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <p class="text-12px text-gray-lp-300 font-semibold">
                      Template File
                    </p>
                  </div>
                  <!-- DOWNLOAD TEMPLATE -->
                  <div
                    class="cursor-pointer"
                    @click="download(templateFileLink, templateFileName)"
                  >
                    <svg
                      width="68"
                      height="25"
                      viewBox="0 0 68 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="1.24609"
                        width="67"
                        height="23"
                        rx="5.5"
                        stroke="#A7A8AA"
                      />
                      <path
                        d="M9.23375 16.7461V9.74609H12.2938C13.0538 9.74609 13.7204 9.89276 14.2938 10.1861C14.8671 10.4794 15.3138 10.8861 15.6338 11.4061C15.9538 11.9261 16.1138 12.5394 16.1138 13.2461C16.1138 13.9461 15.9538 14.5594 15.6338 15.0861C15.3138 15.6061 14.8671 16.0128 14.2938 16.3061C13.7204 16.5994 13.0538 16.7461 12.2938 16.7461H9.23375ZM10.5338 15.6461H12.2338C12.7604 15.6461 13.2138 15.5461 13.5938 15.3461C13.9804 15.1461 14.2771 14.8661 14.4838 14.5061C14.6971 14.1461 14.8038 13.7261 14.8038 13.2461C14.8038 12.7594 14.6971 12.3394 14.4838 11.9861C14.2771 11.6261 13.9804 11.3461 13.5938 11.1461C13.2138 10.9461 12.7604 10.8461 12.2338 10.8461H10.5338V15.6461ZM19.5755 16.8161C19.0288 16.8161 18.5421 16.6994 18.1155 16.4661C17.6888 16.2261 17.3521 15.8994 17.1055 15.4861C16.8588 15.0728 16.7355 14.6028 16.7355 14.0761C16.7355 13.5428 16.8588 13.0728 17.1055 12.6661C17.3521 12.2528 17.6888 11.9294 18.1155 11.6961C18.5421 11.4628 19.0288 11.3461 19.5755 11.3461C20.1288 11.3461 20.6188 11.4628 21.0455 11.6961C21.4788 11.9294 21.8155 12.2494 22.0555 12.6561C22.3021 13.0628 22.4255 13.5361 22.4255 14.0761C22.4255 14.6028 22.3021 15.0728 22.0555 15.4861C21.8155 15.8994 21.4788 16.2261 21.0455 16.4661C20.6188 16.6994 20.1288 16.8161 19.5755 16.8161ZM19.5755 15.7461C19.8821 15.7461 20.1555 15.6794 20.3955 15.5461C20.6355 15.4128 20.8221 15.2194 20.9555 14.9661C21.0955 14.7128 21.1655 14.4161 21.1655 14.0761C21.1655 13.7294 21.0955 13.4328 20.9555 13.1861C20.8221 12.9328 20.6355 12.7394 20.3955 12.6061C20.1555 12.4728 19.8855 12.4061 19.5855 12.4061C19.2788 12.4061 19.0055 12.4728 18.7655 12.6061C18.5321 12.7394 18.3455 12.9328 18.2055 13.1861C18.0655 13.4328 17.9955 13.7294 17.9955 14.0761C17.9955 14.4161 18.0655 14.7128 18.2055 14.9661C18.3455 15.2194 18.5321 15.4128 18.7655 15.5461C19.0055 15.6794 19.2755 15.7461 19.5755 15.7461ZM24.4543 16.7461L22.4943 11.4061H23.6743L25.3543 16.1161H24.7943L26.5543 11.4061H27.6043L29.3143 16.1161H28.7643L30.4943 11.4061H31.6043L29.6343 16.7461H28.4343L26.8743 12.5761H27.2443L25.6543 16.7461H24.4543ZM35.2938 11.3461C35.7204 11.3461 36.1004 11.4294 36.4338 11.5961C36.7738 11.7628 37.0404 12.0194 37.2338 12.3661C37.4271 12.7061 37.5238 13.1461 37.5238 13.6861V16.7461H36.2738V13.8461C36.2738 13.3728 36.1604 13.0194 35.9338 12.7861C35.7138 12.5528 35.4038 12.4361 35.0038 12.4361C34.7104 12.4361 34.4504 12.4961 34.2238 12.6161C33.9971 12.7361 33.8204 12.9161 33.6938 13.1561C33.5738 13.3894 33.5138 13.6861 33.5138 14.0461V16.7461H32.2638V11.4061H33.4538V12.8461L33.2438 12.4061C33.4304 12.0661 33.7004 11.8061 34.0538 11.6261C34.4138 11.4394 34.8271 11.3461 35.2938 11.3461ZM38.9095 16.7461V9.32609H40.1595V16.7461H38.9095ZM44.0001 16.8161C43.4534 16.8161 42.9667 16.6994 42.5401 16.4661C42.1134 16.2261 41.7767 15.8994 41.5301 15.4861C41.2834 15.0728 41.1601 14.6028 41.1601 14.0761C41.1601 13.5428 41.2834 13.0728 41.5301 12.6661C41.7767 12.2528 42.1134 11.9294 42.5401 11.6961C42.9667 11.4628 43.4534 11.3461 44.0001 11.3461C44.5534 11.3461 45.0434 11.4628 45.4701 11.6961C45.9034 11.9294 46.2401 12.2494 46.4801 12.6561C46.7267 13.0628 46.8501 13.5361 46.8501 14.0761C46.8501 14.6028 46.7267 15.0728 46.4801 15.4861C46.2401 15.8994 45.9034 16.2261 45.4701 16.4661C45.0434 16.6994 44.5534 16.8161 44.0001 16.8161ZM44.0001 15.7461C44.3067 15.7461 44.5801 15.6794 44.8201 15.5461C45.0601 15.4128 45.2467 15.2194 45.3801 14.9661C45.5201 14.7128 45.5901 14.4161 45.5901 14.0761C45.5901 13.7294 45.5201 13.4328 45.3801 13.1861C45.2467 12.9328 45.0601 12.7394 44.8201 12.6061C44.5801 12.4728 44.3101 12.4061 44.0101 12.4061C43.7034 12.4061 43.4301 12.4728 43.1901 12.6061C42.9567 12.7394 42.7701 12.9328 42.6301 13.1861C42.4901 13.4328 42.4201 13.7294 42.4201 14.0761C42.4201 14.4161 42.4901 14.7128 42.6301 14.9661C42.7701 15.2194 42.9567 15.4128 43.1901 15.5461C43.4301 15.6794 43.7001 15.7461 44.0001 15.7461ZM51.067 16.7461V15.6661L50.997 15.4361V13.5461C50.997 13.1794 50.887 12.8961 50.667 12.6961C50.447 12.4894 50.1137 12.3861 49.667 12.3861C49.367 12.3861 49.0704 12.4328 48.777 12.5261C48.4904 12.6194 48.247 12.7494 48.047 12.9161L47.557 12.0061C47.8437 11.7861 48.1837 11.6228 48.577 11.5161C48.977 11.4028 49.3904 11.3461 49.817 11.3461C50.5904 11.3461 51.187 11.5328 51.607 11.9061C52.0337 12.2728 52.247 12.8428 52.247 13.6161V16.7461H51.067ZM49.387 16.8161C48.987 16.8161 48.637 16.7494 48.337 16.6161C48.037 16.4761 47.8037 16.2861 47.637 16.0461C47.477 15.7994 47.397 15.5228 47.397 15.2161C47.397 14.9161 47.467 14.6461 47.607 14.4061C47.7537 14.1661 47.9904 13.9761 48.317 13.8361C48.6437 13.6961 49.077 13.6261 49.617 13.6261H51.167V14.4561H49.707C49.2804 14.4561 48.9937 14.5261 48.847 14.6661C48.7004 14.7994 48.627 14.9661 48.627 15.1661C48.627 15.3928 48.717 15.5728 48.897 15.7061C49.077 15.8394 49.327 15.9061 49.647 15.9061C49.9537 15.9061 50.227 15.8361 50.467 15.6961C50.7137 15.5561 50.8904 15.3494 50.997 15.0761L51.207 15.8261C51.087 16.1394 50.8704 16.3828 50.557 16.5561C50.2504 16.7294 49.8604 16.8161 49.387 16.8161ZM55.921 16.8161C55.4077 16.8161 54.9443 16.7028 54.531 16.4761C54.1243 16.2428 53.8043 15.9228 53.571 15.5161C53.3377 15.1094 53.221 14.6294 53.221 14.0761C53.221 13.5228 53.3377 13.0428 53.571 12.6361C53.8043 12.2294 54.1243 11.9128 54.531 11.6861C54.9443 11.4594 55.4077 11.3461 55.921 11.3461C56.3677 11.3461 56.7677 11.4461 57.121 11.6461C57.4743 11.8394 57.7543 12.1361 57.961 12.5361C58.1677 12.9361 58.271 13.4494 58.271 14.0761C58.271 14.6961 58.171 15.2094 57.971 15.6161C57.771 16.0161 57.4943 16.3161 57.141 16.5161C56.7877 16.7161 56.381 16.8161 55.921 16.8161ZM56.071 15.7461C56.371 15.7461 56.6377 15.6794 56.871 15.5461C57.111 15.4128 57.301 15.2194 57.441 14.9661C57.5877 14.7128 57.661 14.4161 57.661 14.0761C57.661 13.7294 57.5877 13.4328 57.441 13.1861C57.301 12.9328 57.111 12.7394 56.871 12.6061C56.6377 12.4728 56.371 12.4061 56.071 12.4061C55.771 12.4061 55.501 12.4728 55.261 12.6061C55.0277 12.7394 54.8377 12.9328 54.691 13.1861C54.551 13.4328 54.481 13.7294 54.481 14.0761C54.481 14.4161 54.551 14.7128 54.691 14.9661C54.8377 15.2194 55.0277 15.4128 55.261 15.5461C55.501 15.6794 55.771 15.7461 56.071 15.7461ZM57.691 16.7461V15.4861L57.741 14.0661L57.641 12.6461V9.32609H58.881V16.7461H57.691Z"
                        fill="#4D4D4D"
                      />
                    </svg>
                  </div>
                </div>
              </DataWrapper>
              <div>
                <ToggleV2
                  :customLabel="true"
                  @click="() => toggleBasedDistrict()"
                  :model-value="modelValue.retailBasedDistrict"
                  :style-active="toggle - active"
                >
                  <template #custom-label>
                    <p class="ml-2 text-12px text-gray-lp-300 font-bold">
                      Tarif Berdasarkan Kecamatan
                    </p>
                  </template>
                </ToggleV2>
                <p class="text-12px text-gray-lp-600 font-normal">
                  Aktifkan untuk menambahkan kecamatan dari kota yang tersedia
                  di sistem retail.
                </p>
              </div>
            </div>
            <!-- RIGHT SIDE -->
            <div class="border-gray-lp-1400 border rounded-xl p-4">
              <div
                class="p-field-checkbox flex flex-row items-center mt-3 ml-2 mb-2"
              >
                <Checkbox
                  id="insurance"
                  v-model="modelValue.isInsurance"
                  :binary="true"
                />
                <label
                  class="ml-2.5 text-gray-lp-300 text-16px font-bold"
                  for="insurance"
                  >Asuransi</label
                >
              </div>
              <p class="text-12px font-normal font-montserrat text-gray-lp-600">
                Jika tidak dicentang, asuransi akan mengikuti retail (Tiering).
              </p>
              <div class="mt-6" style="width: 100.6%;">
                <Select
                  :onOpenSelect="onOpenSelectInsurance"
                  :onCloseSelect="onCloseSelectInsurance"
                  :isOpenMenu="isOpenSelectInsurance"
                  :value="modelValue.insurance"
                  :onChooseSelect="onSelectInsurance"
                  :isDisabled="!modelValue.isInsurance"
                  :disabledBackground="!modelValue.isInsurance"
                  :dataSelect="insurances"
                  class="whitespace-no-wrap my-2 z-10"
                />
              </div>
              <div class="w-full">
                <lp-input
                  v-if="
                    modelValue.isInsurance &&
                      modelValue.insurance === 'custom-rates'
                  "
                  v-model="modelValue.customRates"
                  :error="error.customRates"
                  @change="validateCustomRates"
                  :errorCaption="errorCaptionCustomRates"
                  placeholder="e.g 20"
                  min="2"
                  max="99"
                  suffix="%"
                  :isErrorIconInput="false"
                  type="number"
                  isFloatingPrefixNumber
                />
              </div>
            </div>
          </div>
        </template>
        <!-- HARGA KOMBINASI -->
        <template v-if="modelValue.isCustomRate === 'kombinasi'">
          <DataWrapper label="Versi Harga Khusus" class="w-full mb-5">
            <lp-input
              :model-value="
                isEdit
                  ? modelValue.detailData.clientCurrentRate
                      .clientVersionCustomRate
                  : modelValue.versionName
              "
              @update:model-value="
                isEdit
                  ? (modelValue.detailData.clientCurrentRate.clientVersionCustomRate = $event)
                  : (modelValue.versionName = $event)
              "
              placeholder="Masukan nama versi harga khusus"
              :error="isExist"
              errorCaption="Data nama versi sudah tersedia"
              @change="() => setIsExist(false)"
              :disabled="isEdit"
            />
          </DataWrapper>
          <hr class="my-4" />

          <div class="grid grid-cols-3 gap-x-4 mb-5">
            <DataWrapper label="Harga Normal" class="w-full">
              <SelectSearch
                class="mt-2"
                @filter="fetchVersionRates"
                :isLoading="loadingVersionRates"
                :options="versionRates"
                keyName="rateVersionName"
                keyValue="rateVersionName"
                placeholder="Pilih Versi Harga"
                v-model="modelValue.versionBasic"
                :isDisabled="isEdit"
                :disabledBackground="isEdit"
              />
            </DataWrapper>
            <DataWrapper label="3LC Origin" class="w-full">
              <MultipleSelectSearch
                modal-title="3LC Origin Terpilih"
                option-name="kota"
                customDisplayAll="Semua 3LC"
                @focus="fetchCity"
                @filter="filterCity"
                :options="cityOptions"
                v-model="modelValue.originCities"
                :isDisabled="isEdit"
                keyName="name"
                keyValue="value"
                placeholder="Pilih 3LC sesuai kebutuhan klien Anda"
                :isLoading="isLoadingCity"
                showReset
                @change="
                  {
                  }
                "
                class="mt-2"
                able-to-delete-in-modal
              />
            </DataWrapper>
            <DataWrapper label="Diskon" class="w-full">
              <lp-input
                class="mt-2"
                :format="formatFloat"
                v-model="modelValue.discount"
                :error="error.discount"
                @change="validateDiscount"
                errorCaption="Masukan diskon 0 sampai 30"
                placeholder="e.g 20"
                min="0"
                max="100"
                suffix="%"
                :disabled="isEdit"
                :disableBackground="isEdit"
              />
            </DataWrapper>
          </div>

          <div class="grid grid-cols-2 gap-x-4">
            <!-- LEFT SIDE -->
            <div
              class="border-gray-lp-1400 border rounded-xl flex flex-col p-4 gap-y-4"
            >
              <div class="flex flex-col">
                <p class="text-20px text-gray-lp-300 font-bold">
                  Harga
                </p>
                <p class="text-14px text-gray-lp-600 font-normal">
                  Upload kecamatan/kota sesuai permintaan rute.
                </p>
              </div>
              <DataWrapper label="Berkas Lampiran" class="w-full" asterisk>
                <UploadFile
                  :check-column="columnToValidate"
                  :maxRows="160000"
                  type="xlsx"
                  v-model="modelValue.archiveFile"
                />
                <div class="rounded bg-gray-lp-1000 p-4 flex justify-between">
                  <div class="flex flex-row gap-x-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="17"
                      viewBox="0 0 16 17"
                      fill="none"
                    >
                      <path
                        d="M14.6666 5.74609H9.33325V8.74609H14.6666V5.74609Z"
                        fill="#21A366"
                      />
                      <path
                        d="M14.6667 8.74609H4V14.0794C4 14.4478 4.29833 14.7461 4.66667 14.7461H14C14.3683 14.7461 14.6667 14.4478 14.6667 14.0794V8.74609Z"
                        fill="#185C37"
                      />
                      <path
                        d="M14.6666 8.74609H9.33325V11.7461H14.6666V8.74609Z"
                        fill="#107C42"
                      />
                      <path
                        d="M9.33333 5.74609H4V8.74609H9.33333V5.74609Z"
                        fill="#3FA071"
                      />
                      <path
                        d="M13.9999 2.74609H9.33325V5.74609H14.6666V3.41276C14.6666 3.04443 14.3683 2.74609 13.9999 2.74609Z"
                        fill="#33C481"
                      />
                      <path
                        d="M4.66667 2.74609H9.33333V5.74609H4V3.41276C4 3.04443 4.29833 2.74609 4.66667 2.74609Z"
                        fill="#21A366"
                      />
                      <path
                        opacity="0.05"
                        d="M7.43967 5.07812H4V13.0781H7.43967C8.11733 13.0781 8.66667 12.5288 8.66667 11.8511V6.30512C8.66667 5.62746 8.11733 5.07812 7.43967 5.07812Z"
                        fill="black"
                      />
                      <path
                        opacity="0.07"
                        d="M7.40433 12.7471H4V5.19141H7.40433C7.979 5.19141 8.44467 5.65707 8.44467 6.23174V11.7067C8.44433 12.2814 7.97867 12.7471 7.40433 12.7471Z"
                        fill="black"
                      />
                      <path
                        opacity="0.09"
                        d="M7.36867 12.4118H4V5.30078H7.36867C7.84 5.30078 8.222 5.68278 8.222 6.15411V11.5584C8.22233 12.0298 7.84 12.4118 7.36867 12.4118Z"
                        fill="black"
                      />
                      <path
                        d="M7.33301 12.0807H1.99967C1.63134 12.0807 1.33301 11.7824 1.33301 11.4141V6.08073C1.33301 5.7124 1.63134 5.41406 1.99967 5.41406H7.33301C7.70134 5.41406 7.99967 5.7124 7.99967 6.08073V11.4141C7.99967 11.7824 7.70134 12.0807 7.33301 12.0807Z"
                        fill="url(#paint0_linear_6530_41742)"
                      />
                      <path
                        d="M3.26896 7.07812H4.06429L4.70963 8.32946L5.39163 7.07812H6.13463L5.11096 8.74479L6.15796 10.4115H5.37429L4.67096 9.10146L3.97063 10.4115H3.17529L4.23963 8.73879L3.26896 7.07812Z"
                        fill="white"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_6530_41742"
                          x1="1.57467"
                          y1="5.65573"
                          x2="7.68467"
                          y2="11.7657"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stop-color="#18884F" />
                          <stop offset="1" stop-color="#0B6731" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <p class="text-12px text-gray-lp-300 font-semibold">
                      Template File
                    </p>
                  </div>
                  <!-- DOWNLOAD TEMPLATE -->
                  <div
                    class="cursor-pointer"
                    @click="download(templateFileLink, templateFileName)"
                  >
                    <svg
                      width="68"
                      height="25"
                      viewBox="0 0 68 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="0.5"
                        y="1.24609"
                        width="67"
                        height="23"
                        rx="5.5"
                        stroke="#A7A8AA"
                      />
                      <path
                        d="M9.23375 16.7461V9.74609H12.2938C13.0538 9.74609 13.7204 9.89276 14.2938 10.1861C14.8671 10.4794 15.3138 10.8861 15.6338 11.4061C15.9538 11.9261 16.1138 12.5394 16.1138 13.2461C16.1138 13.9461 15.9538 14.5594 15.6338 15.0861C15.3138 15.6061 14.8671 16.0128 14.2938 16.3061C13.7204 16.5994 13.0538 16.7461 12.2938 16.7461H9.23375ZM10.5338 15.6461H12.2338C12.7604 15.6461 13.2138 15.5461 13.5938 15.3461C13.9804 15.1461 14.2771 14.8661 14.4838 14.5061C14.6971 14.1461 14.8038 13.7261 14.8038 13.2461C14.8038 12.7594 14.6971 12.3394 14.4838 11.9861C14.2771 11.6261 13.9804 11.3461 13.5938 11.1461C13.2138 10.9461 12.7604 10.8461 12.2338 10.8461H10.5338V15.6461ZM19.5755 16.8161C19.0288 16.8161 18.5421 16.6994 18.1155 16.4661C17.6888 16.2261 17.3521 15.8994 17.1055 15.4861C16.8588 15.0728 16.7355 14.6028 16.7355 14.0761C16.7355 13.5428 16.8588 13.0728 17.1055 12.6661C17.3521 12.2528 17.6888 11.9294 18.1155 11.6961C18.5421 11.4628 19.0288 11.3461 19.5755 11.3461C20.1288 11.3461 20.6188 11.4628 21.0455 11.6961C21.4788 11.9294 21.8155 12.2494 22.0555 12.6561C22.3021 13.0628 22.4255 13.5361 22.4255 14.0761C22.4255 14.6028 22.3021 15.0728 22.0555 15.4861C21.8155 15.8994 21.4788 16.2261 21.0455 16.4661C20.6188 16.6994 20.1288 16.8161 19.5755 16.8161ZM19.5755 15.7461C19.8821 15.7461 20.1555 15.6794 20.3955 15.5461C20.6355 15.4128 20.8221 15.2194 20.9555 14.9661C21.0955 14.7128 21.1655 14.4161 21.1655 14.0761C21.1655 13.7294 21.0955 13.4328 20.9555 13.1861C20.8221 12.9328 20.6355 12.7394 20.3955 12.6061C20.1555 12.4728 19.8855 12.4061 19.5855 12.4061C19.2788 12.4061 19.0055 12.4728 18.7655 12.6061C18.5321 12.7394 18.3455 12.9328 18.2055 13.1861C18.0655 13.4328 17.9955 13.7294 17.9955 14.0761C17.9955 14.4161 18.0655 14.7128 18.2055 14.9661C18.3455 15.2194 18.5321 15.4128 18.7655 15.5461C19.0055 15.6794 19.2755 15.7461 19.5755 15.7461ZM24.4543 16.7461L22.4943 11.4061H23.6743L25.3543 16.1161H24.7943L26.5543 11.4061H27.6043L29.3143 16.1161H28.7643L30.4943 11.4061H31.6043L29.6343 16.7461H28.4343L26.8743 12.5761H27.2443L25.6543 16.7461H24.4543ZM35.2938 11.3461C35.7204 11.3461 36.1004 11.4294 36.4338 11.5961C36.7738 11.7628 37.0404 12.0194 37.2338 12.3661C37.4271 12.7061 37.5238 13.1461 37.5238 13.6861V16.7461H36.2738V13.8461C36.2738 13.3728 36.1604 13.0194 35.9338 12.7861C35.7138 12.5528 35.4038 12.4361 35.0038 12.4361C34.7104 12.4361 34.4504 12.4961 34.2238 12.6161C33.9971 12.7361 33.8204 12.9161 33.6938 13.1561C33.5738 13.3894 33.5138 13.6861 33.5138 14.0461V16.7461H32.2638V11.4061H33.4538V12.8461L33.2438 12.4061C33.4304 12.0661 33.7004 11.8061 34.0538 11.6261C34.4138 11.4394 34.8271 11.3461 35.2938 11.3461ZM38.9095 16.7461V9.32609H40.1595V16.7461H38.9095ZM44.0001 16.8161C43.4534 16.8161 42.9667 16.6994 42.5401 16.4661C42.1134 16.2261 41.7767 15.8994 41.5301 15.4861C41.2834 15.0728 41.1601 14.6028 41.1601 14.0761C41.1601 13.5428 41.2834 13.0728 41.5301 12.6661C41.7767 12.2528 42.1134 11.9294 42.5401 11.6961C42.9667 11.4628 43.4534 11.3461 44.0001 11.3461C44.5534 11.3461 45.0434 11.4628 45.4701 11.6961C45.9034 11.9294 46.2401 12.2494 46.4801 12.6561C46.7267 13.0628 46.8501 13.5361 46.8501 14.0761C46.8501 14.6028 46.7267 15.0728 46.4801 15.4861C46.2401 15.8994 45.9034 16.2261 45.4701 16.4661C45.0434 16.6994 44.5534 16.8161 44.0001 16.8161ZM44.0001 15.7461C44.3067 15.7461 44.5801 15.6794 44.8201 15.5461C45.0601 15.4128 45.2467 15.2194 45.3801 14.9661C45.5201 14.7128 45.5901 14.4161 45.5901 14.0761C45.5901 13.7294 45.5201 13.4328 45.3801 13.1861C45.2467 12.9328 45.0601 12.7394 44.8201 12.6061C44.5801 12.4728 44.3101 12.4061 44.0101 12.4061C43.7034 12.4061 43.4301 12.4728 43.1901 12.6061C42.9567 12.7394 42.7701 12.9328 42.6301 13.1861C42.4901 13.4328 42.4201 13.7294 42.4201 14.0761C42.4201 14.4161 42.4901 14.7128 42.6301 14.9661C42.7701 15.2194 42.9567 15.4128 43.1901 15.5461C43.4301 15.6794 43.7001 15.7461 44.0001 15.7461ZM51.067 16.7461V15.6661L50.997 15.4361V13.5461C50.997 13.1794 50.887 12.8961 50.667 12.6961C50.447 12.4894 50.1137 12.3861 49.667 12.3861C49.367 12.3861 49.0704 12.4328 48.777 12.5261C48.4904 12.6194 48.247 12.7494 48.047 12.9161L47.557 12.0061C47.8437 11.7861 48.1837 11.6228 48.577 11.5161C48.977 11.4028 49.3904 11.3461 49.817 11.3461C50.5904 11.3461 51.187 11.5328 51.607 11.9061C52.0337 12.2728 52.247 12.8428 52.247 13.6161V16.7461H51.067ZM49.387 16.8161C48.987 16.8161 48.637 16.7494 48.337 16.6161C48.037 16.4761 47.8037 16.2861 47.637 16.0461C47.477 15.7994 47.397 15.5228 47.397 15.2161C47.397 14.9161 47.467 14.6461 47.607 14.4061C47.7537 14.1661 47.9904 13.9761 48.317 13.8361C48.6437 13.6961 49.077 13.6261 49.617 13.6261H51.167V14.4561H49.707C49.2804 14.4561 48.9937 14.5261 48.847 14.6661C48.7004 14.7994 48.627 14.9661 48.627 15.1661C48.627 15.3928 48.717 15.5728 48.897 15.7061C49.077 15.8394 49.327 15.9061 49.647 15.9061C49.9537 15.9061 50.227 15.8361 50.467 15.6961C50.7137 15.5561 50.8904 15.3494 50.997 15.0761L51.207 15.8261C51.087 16.1394 50.8704 16.3828 50.557 16.5561C50.2504 16.7294 49.8604 16.8161 49.387 16.8161ZM55.921 16.8161C55.4077 16.8161 54.9443 16.7028 54.531 16.4761C54.1243 16.2428 53.8043 15.9228 53.571 15.5161C53.3377 15.1094 53.221 14.6294 53.221 14.0761C53.221 13.5228 53.3377 13.0428 53.571 12.6361C53.8043 12.2294 54.1243 11.9128 54.531 11.6861C54.9443 11.4594 55.4077 11.3461 55.921 11.3461C56.3677 11.3461 56.7677 11.4461 57.121 11.6461C57.4743 11.8394 57.7543 12.1361 57.961 12.5361C58.1677 12.9361 58.271 13.4494 58.271 14.0761C58.271 14.6961 58.171 15.2094 57.971 15.6161C57.771 16.0161 57.4943 16.3161 57.141 16.5161C56.7877 16.7161 56.381 16.8161 55.921 16.8161ZM56.071 15.7461C56.371 15.7461 56.6377 15.6794 56.871 15.5461C57.111 15.4128 57.301 15.2194 57.441 14.9661C57.5877 14.7128 57.661 14.4161 57.661 14.0761C57.661 13.7294 57.5877 13.4328 57.441 13.1861C57.301 12.9328 57.111 12.7394 56.871 12.6061C56.6377 12.4728 56.371 12.4061 56.071 12.4061C55.771 12.4061 55.501 12.4728 55.261 12.6061C55.0277 12.7394 54.8377 12.9328 54.691 13.1861C54.551 13.4328 54.481 13.7294 54.481 14.0761C54.481 14.4161 54.551 14.7128 54.691 14.9661C54.8377 15.2194 55.0277 15.4128 55.261 15.5461C55.501 15.6794 55.771 15.7461 56.071 15.7461ZM57.691 16.7461V15.4861L57.741 14.0661L57.641 12.6461V9.32609H58.881V16.7461H57.691Z"
                        fill="#4D4D4D"
                      />
                    </svg>
                  </div>
                </div>
              </DataWrapper>
            </div>
            <!-- RIGHT SIDE -->
            <div class="border-gray-lp-1400 border rounded-xl p-4">
              <div
                class="p-field-checkbox flex flex-row items-center mt-3 ml-2 mb-2"
              >
                <Checkbox
                  id="insurance"
                  v-model="modelValue.isInsurance"
                  :binary="true"
                />
                <label
                  class="ml-2.5 text-gray-lp-300 text-16px font-bold"
                  for="insurance"
                  >Asuransi</label
                >
              </div>
              <p class="text-12px font-normal font-montserrat text-gray-lp-600">
                Jika tidak dicentang, asuransi akan mengikuti retail (Tiering).
              </p>
              <div class="mt-6" style="width: 100.6%;">
                <Select
                  :onOpenSelect="onOpenSelectInsurance"
                  :onCloseSelect="onCloseSelectInsurance"
                  :isOpenMenu="isOpenSelectInsurance"
                  :value="modelValue.insurance"
                  :onChooseSelect="onSelectInsurance"
                  :isDisabled="!modelValue.isInsurance"
                  :disabledBackground="!modelValue.isInsurance"
                  :dataSelect="insurances"
                  class="whitespace-no-wrap my-2 z-10"
                />
              </div>
              <div class="w-full">
                <lp-input
                  v-if="
                    modelValue.isInsurance &&
                      modelValue.insurance === 'custom-rates'
                  "
                  v-model="modelValue.customRates"
                  :error="error.customRates"
                  @change="validateCustomRates"
                  :errorCaption="errorCaptionCustomRates"
                  placeholder="e.g 20"
                  min="2"
                  max="99"
                  suffix="%"
                  :isErrorIconInput="false"
                  type="number"
                  isFloatingPrefixNumber
                />
              </div>
            </div>
          </div>
        </template>
      </template>

      <!-- SECTION PERIODE ONLY SHOW IF NOT RETAIL PRICE-->
      <template #periode>
        <div v-if="isEdit" class="flex gap-x-8 w-4/5 mb-1">
        <DataWrapper label="Update harga berlaku pada" class="w-6/12">
          <DatePicker
            class="my-2"
            v-model="modelValue.priceRateExpired"
            :minDate="tomorrow"/>
        </DataWrapper>
      </div>
        <div class="flex gap-x-8 w-10/12">
          <DataWrapper :label="isEdit ? 'Tanggal mulai' : 'Dimulai Dari'" class="w-6/12">
            <DatePicker
              class="my-2"
              v-model="modelValue.priceRateStartDate"
              :minDate="new Date(new Date().setDate(new Date().getDate() + 1))"
              :disabled="isEdit"
            />
            <div
              class="text-red-lp-100 text-12px xxl:text-14px"
              v-show="validateStartEndDate"
            >
              Tanggal mulai tidak boleh lebih atau sama dengan tanggal akhir
            </div>
          </DataWrapper>
          <DataWrapper :label="isEdit ? 'Tanggal berakhir' : 'Sampai'" class="w-6/12">
            <DatePicker
              class="my-2"
              v-model="modelValue.priceRateEndDate"
              :minDate="modelValue.priceRateStartDate"
              :disabled="isEdit"
            />
            <div
              class="text-red-lp-100 text-12px xxl:text-14px"
              v-show="validateStartEndDate"
            >
              Tanggal akhir tidak boleh kurang atau sama dengan tanggal mulai
            </div>
          </DataWrapper>
        </div>
      </template>
    </CardSelectorV2>
  </div>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import CardSelectorV2 from "./card-selector-v2.vue";
import Checkbox from "primevue/checkbox";
import Select from "@/app/ui/components/check-box/index.vue";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import debounce from "lodash/debounce";
import { LocationController } from "@/app/ui/controllers/LocationController";
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import ToggleV2 from "@/app/ui/components/toggle-v2/index.vue";
import { ConfigBucketStorage } from "@/feature-flags/flags-config-bucket-storage";
import downloadFile from "@/app/infrastructures/misc/common-library/DownloadFile";

class Props {
  modelValue = prop<any>({
    required: true,
  });
  error = prop<any>({
    required: true,
  });
  customPriceOption = prop<any[]>({
    default: () => [],
  });
  customPriceOptionEdit = prop<any[]>({
    default: () => [],
  });
  validateStartEndDate = prop<any>({
    required: true,
  });
  isEdit = prop<any>({
    required: false,
  });
}
@Options({
  emits: ["change", "update:modelValue", "update:error"],
  components: {
    CardSelectorV2,
    Checkbox,
    UploadFile,
    ToggleV2,
  },
})
export default class PriceTypeForm extends Vue.with(Props) {
  created() {
    this.fetchVersionRates("");
  } 

  toggleBasedDistrict() {
    this.modelValue.retailBasedDistrict = !this.modelValue.retailBasedDistrict;
    this.$emit("update:modelValue", {
      ...this.modelValue,
      retailBasedDistrict: this.modelValue.retailBasedDistrict,
    });
  }

  onSelect(value: any) {
    this.$emit("update:modelValue", {
      ...this.modelValue,
      isCustomRate: value,
    });
  }

  onResetForm() {
    this.modelValue.versionName = "";
    this.modelValue.versionBasic = "";
    this.modelValue.discount = "";
    this.modelValue.priceRateStartDate = new Date(
      this.$moment()
        .add(1, "days")
        .toDate()
    );
    this.modelValue.priceRateExpired = new Date(
      this.$moment()
        .add(1, "days")
        .toDate()
    );
    this.modelValue.priceRateEndDate = new Date(
      this.$moment()
        .add(2, "days")
        .toDate()
    );
    this.modelValue.archiveFile = "";
    this.modelValue.retailBasedDistrict = false;
    this.modelValue.isInsurance = false;
    this.modelValue.customRates = 2;
    this.modelValue.insurance = "";
    this.modelValue.originCities = [{ name: "Semua 3LC", value: "All" }];
    this.$emit("update:modelValue", {
      ...this.modelValue,
      versionBasic: "",
      isCustomRate: "kombinasi",
      discount: "",
      priceRateStartDate: new Date(
        this.$moment()
          .add(1, "days")
          .toDate()
      ),
      priceRateExpired: new Date(
        this.$moment()
          .add(1, "days")
          .toDate()
      ),
      priceRateEndDate: new Date(
        this.$moment()
          .add(2, "days")
          .toDate()
      ),
      versionName: "",
      archiveFile: "",
      isInsurance: false,
      customRates: 2,
      insurance: "",
      originCities: [{ name: "Semua 3LC", value: "All" }],
      retailBasedDistrict: false,
    });
  }

  isOpenSelectInsurance = false;

  insurances = [
    {
      name: "Pilih tipe asuransi",
      value: "",
    },
    {
      name: "Custom Rates",
      value: "custom-rates",
    },
    {
      name: "Bundling (No Insurance Fee)",
      value: "bundling (No Insurance Fee)",
    },
  ];
  onOpenSelectInsurance() {
    this.isOpenSelectInsurance = true;
  }
  onCloseSelectInsurance() {
    this.isOpenSelectInsurance = false;
  }
  async onSelectInsurance(_: string, value: string) {
    this.onCloseSelectInsurance();
    this.modelValue.insurance = value;
    this.modelValue.customRates = 2;
    await this.$emit("update:modelValue", {
      ...this.modelValue,
      insurance: value,
      customRates: 2,
    });
    this.error.customRates = false;
    await this.$emit("update:error", { ...this.error, customRates: false });
  }

  errorCaptionCustomRates = "";
  validateCustomRates(value: string) {
    value = `0,${value}`.replace(/,/g, ".");
    if (Number(value) < 0.2) {
      this.error.customRates = true;
      this.errorCaptionCustomRates =
        "Custom rates minimum 0,2%, cek & ubah lagi.";
      this.$emit("update:error", { ...this.error, customRates: true });
      return;
    } else if (Number(value) > 0.99) {
      this.error.customRates = true;
      this.errorCaptionCustomRates =
        "Custom rates maximum 0,99%, cek & ubah lagi.";
      this.$emit("update:error", { ...this.error, customRates: true });
      return;
    } else {
      this.error.customRates = false;
      this.$emit("update:error", { ...this.error, customRates: false });
      return;
    }
  }

  templateFile = "Download.csv";
  templateFileName = "template-client-custom-rate.xlsx";
  templateFileLink = `${ConfigBucketStorage.config_bucket_dev_genesis_announcement.getValue()}/template-bulk-booking-commission.xlsx`;
  // download file
  download(url: string, fileName: string) {
    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    downloadFile(url, newFileName, ".xlsx");
  }

  // version rates
  fetchVersionRates = debounce((search: string) => {
    ClientRegistrationController.getVersionRateList({
      search: search,
    });
  }, 250);

  get versionRates() {
    return ClientRegistrationController.versionRateList;
  }

  get loadingVersionRates() {
    return ClientRegistrationController.loadingVersionRateList;
  }

  formatFloat(value: string) {
    return value
      .replace(/[^0-9,.]+/g, "")
      .replace(/\.|\.,|,,|,\./g, ",")
      .replace(/,(\d+),/g, ",$1");
  }

  validateDiscount(value: string) {
    value = value.replace(/,/g, ".");
    if (Number(value) < 0 || Number(value) > 30) {
      this.error.discount = true;
      this.$emit("update:error", { ...this.error, discount: true });
    } else {
      this.error.discount = false;
      this.$emit("update:error", { ...this.error, discount: false });
    }
  }

  // origin city
  fetchCity(search: string) {
    LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 500,
      newEndpoint: true
    });
  }
  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchCity(search);
  }, 250);
  get cityExcludeOptions() {
    return LocationController.cityData.cityData.map((e) => ({
      id: e.id,
      name: `${e.code} - ${e.name}`,
      value: `${e.code}`,
    }));
  }
  get cityOptions() {
    return [
      {
        name: "Semua 3LC",
        value: "All",
      },
      ...this.cityExcludeOptions,
    ];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }

  // Error exist
  get isExist() {
    return ClientRegistrationController.isExist;
  }

  setIsExist(val: boolean) {
    ClientRegistrationController.setIsExist(val);
  }

  get columnToValidate() {
    return [
      {
        column: "origin_city_code",
        type: "string",
      },
      {
        column: "destination_city_code",
        type: "string",
      },
      {
        column: "service_type",
        type: "string",
      },
      {
        column: "product_name",
        type: "string",
      },
      {
        column: "start_weight",
        type: "number",
      },
      {
        column: "end_weight",
        type: "string",
      },
      {
        column: "publish_rate",
        type: "number",
      },
      {
        column: "shipping_surcharge",
        type: "number",
      },
      {
        column: "document_surcharge",
        type: "number",
      },
    ];
  }
  get tomorrow() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(0, 0, 0, 0);
    return date;
  }
}
</script>
