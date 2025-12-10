<template>
<div
    v-click-outside="
      () => {
        if (isChevron) {
          openFilter = true;
          $emit('opened', true);
          isChevron = false;
        } else if (openFilter) {
          openFilter = false;
          $emit('opened', false);
        }
      }
    "
>
  <div
    :class="
      `advanced-filter inline-block relative bottom-0 left-0 text-12px xxl:text-14px mr-2 ${
        openFilter
          ? isDateRange
            ? 'w-500px'
            : `${isSeparateContent ? customWidthSeparateContent : customWidth || customDropdownWidth|| 'w-332px'}`
          : `${isSeparateContent ? customWidthSeparateContent: customWidth || 'w-332px sm:w-32 md:w-32 lg:w-32 xxl:w-32'}`
      }`
    "
  >
    <div
      :class="
        `${customFilterButton} ${
          openFilter && !isDisabled && !isSeparateContent ? 'rounded-t' : 'rounded'
        } text-gray-lp-300 leading-tight px-3 ${customPaddingVerticalHeader} xxl:py-2.5 pr-8 font-normal
         ${disabledBackground ? 'bg-gray-lp-1500': ''}`
      "
      style="cursor:pointer"
      @click="
        () => {
          openFilter = !openFilter;
          $emit('opened', openFilter);
        }
      "
    >
      <div class="flex flex-row gap-x-1">
        <svg :class="`${disabledBackground && 'opacity-50'}`" v-show="showIconFilter" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path fill-rule="evenodd" clip-rule="evenodd" d="M3.33334 2.5C3.01897 2.5 2.73135 2.67692 2.58957 2.9575C2.44779 3.23808 2.47597 3.57458 2.66246 3.82767L7.41228 10.2739V16.6667C7.41228 16.9705 7.57764 17.2502 7.84382 17.3967C8.11 17.5432 8.43481 17.5332 8.69149 17.3707L12.2003 15.1485C12.4415 14.9957 12.5877 14.73 12.5877 14.4444V10.2739L17.3376 3.82767C17.524 3.57458 17.5522 3.23808 17.4104 2.9575C17.2687 2.67692 16.981 2.5 16.6667 2.5H3.33334ZM8.9165 9.50567L4.9825 4.16667H15.0175L11.0835 9.50567C10.978 9.64888 10.9211 9.82211 10.9211 10V13.9858L9.07895 15.1525V10C9.07895 9.82211 9.02202 9.64888 8.9165 9.50567Z" :fill="((sumFilter + addSumFilter) !== 0) ? '#B82025' : '#4D4D4D'"/>
        </svg>
        <span :class="`${isDisabled && 'opacity-50'} ${customTitleFilter}`">
          {{ title }}
          <span class="text-red-lp-100"
          v-show="showCountFilter"
            >{{
              sumFilter + addSumFilter !== 0
                ? `(${sumFilter + addSumFilter})`
                : ""
            }}
          </span>
        </span>
      </div>
      <div
        v-show="showChevron"
        class="absolute inset-y-0 right-0 flex items-center px-2"
        style="cursor: pointer"
      >
        <img
          v-if="openFilter"
          src="@/app/ui/assets/svg/chevron-up.svg"
          :class="`w-4  ${sumFilter + addSumFilter > 0 ? 'arrow-red' : ''}`"
          alt="up"
        />
        <img
          v-else
          src="@/app/ui/assets/svg/chevron-down.svg"
          :class="`w-4  ${sumFilter + addSumFilter > 0 ? 'arrow-red' : ''}`"
          @click="
            () => {
              isChevron = true;
            }
          "
          alt="down"
        />
      </div>
    </div>
    <div
      class="w-full absolute z-50"
      style="border-bottom: 85px solid transparent"
      v-show="openFilter && !isDisabled && !isSeparateContent"
    >
      <div
        :class="
          `select bg-white border border-t-0 border-gray-lp-400 rounded-b-md px-4 ${isScroll &&
            'overflow-y-auto'} overflow-x-show`
        "
        :style="{ maxHeight: customMaxHeight }"      >
        <div v-if="(sumFilter + addSumFilter > 0) && showResetText" class="flex justify-end p-2">
          <div
            v-if="!isButtonApply"
            @click="() => resetfilter(true)"
            class="cursor-pointer flex-initial items-end text-red-lp-100"
          >
            Reset
          </div>
        </div>
        <div
          v-if="isCustomDropdown"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleCustomDropdown }}
          </div>
          <CustomDropdown
            v-model:isExpand="customDropdownOpened"
            :options="customDropdownOptions"
            @select="onSelectCustomDropdown"
            :placeholder="customDropdownPlaceholder"
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.customDropdown"
          />
        </div>
        <div v-if="isPeriode" class="px-1 py-3 border-b border-gray-lp-400">
          <slot name="top"></slot>
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ isNewPeriodTitle ? periodeTitle : accountIsNonForeign ? `Periode ${periodeTitle}` : `${periodeTitle} Period` }}
          </div>
          <!-- startdate -->
          <template v-if="withMaxMinDate">
            <Pickers
              @selected="onChange"
              v-model="filterData.periodeStart"
              :placeholder="$t('bookingShipment.placeholderSelect.selectDate')"
              class="w-full mb-1 picker"
              @month-change="() => (isChevron = true)"
              :maxDate="maxStartDatePeriode"
            />
            <!-- enddate -->
            <Pickers
              v-if="!isPeriodeStartOnly"
              @selected="onChange"
              v-model="filterData.periodeEnd"
              :placeholder="$t('bookingShipment.placeholderSelect.selectDate')"
              class="w-full picker"
              @month-change="() => (isChevron = true)"
              :maxDate="maxEndDatePeriode"
              :minDate="filterData.periodeStart"
            />
          </template>
          <template v-else>
            <Pickers
              @selected="onChange"
              v-model="filterData.periodeStart"
              :placeholder="$t('bookingShipment.placeholderSelect.selectDate')"
              class="w-full mb-1 picker"
              @month-change="() => (isChevron = true)"
            />
            <!-- enddate -->
            <Pickers
              v-if="!isPeriodeStartOnly"
              @selected="onChange"
              v-model="filterData.periodeEnd"
              :placeholder="$t('bookingShipment.placeholderSelect.selectDate')"
              class="w-full picker"
              @month-change="() => (isChevron = true)"
            />
          </template>
        </div>
        <div
          v-show="isOriginDestination"
          :class="{
                    'px-1 border-gray-lp-400': true,
                    'border-b': isDestination ,
                    'py-3': isDestination, 
                    'pt-3': !isDestination, 
                  }"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ customSelectCityTitle || $t('bookingShipment.column.districtOriginCity') }}
          </div>
          <SelectSearchV2
            v-if="isOrigin"
            @chevron="e => (isChevron = e)"
            @filter="e => fetchOriginDestination(e, 'origin')"
            @focus="
              () => {
                fetchOriginDestination(formOrigin, 'origin');
              }
            "
            :isLoading="loadingOriginDestination"
            :options="originList"
            keyName="name"
            keyValue="code"
            :placeholder="customSelectCityPlaceHolder || $t('bookingShipment.placeholderSelect.selectDistrictOriginCity')"
            v-model="form.origin"
            @update:modelValue="onChangeOrigin"
            class="mb-2"
            :key="resetSelectSearch"
          />
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px my-2"
            v-if="isDestination"
          >
            {{ $t('bookingShipment.column.districtDestinationCity') }}
          </div>
          <SelectSearchV2
            v-if="isDestination"
            @chevron="e => (isChevron = e)"
            @filter="e => fetchOriginDestination(e, 'destination')"
            @focus="
              () => {
                fetchOriginDestination(formDestination, 'destination');
              }
            "
            :isLoading="loadingOriginDestination"
            :options="destinationList"
            keyName="name"
            keyValue="code"
            :placeholder="$t('bookingShipment.placeholderSelect.SelectDistrictDestinationCity')"
            v-model="form.destination"
            @update:modelValue="onChangeDestination"
            :key="resetSelectSearch"
          />
        </div>
        <div
          v-show="isClientPartner"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ clientPartnerTitle }}
          </div>
          <div
            v-if="isChooseTypeAccount"
            class="flex flex-row gap-y-4 mx-2 my-4 city-exclude-radio"
          >
            <div
              class="p-field-radiobutton gap-x-3 flex flex-row"
              @click="onChangeRadioValue"
            >
              <RadioButton
                id="type1"
                name="city-exclude"
                value="partner"
                v-model="radioValue"
              />
              <label for="type1" class="cursor-pointer">Partner</label>
            </div>
            <div
              class="p-field-radiobutton ml-2 gap-x-3 flex flex-row"
              @click="onChangeRadioValue"
            >
              <RadioButton
                id="type2"
                name="city-exclude"
                value="client"
                v-model="radioValue"
              />
              <label for="type2" class="cursor-pointer">Client</label>
            </div>
          </div>
          <SelectSearchV2
            @chevron="e => (isChevron = e)"
            @filter="fetchClientPartner"
            @focus="
              () => {
                fetchClientPartner(formClient);
              }
            "
            :isLoading="loadingClientPartner"
            :options="clientPartnerData"
            keyName="name"
            keyValue="code"
            :placeholder="clientPartnerPlaceholder"
            v-model="form.client"
            @update:modelValue="onChangeClient"
            :key="resetSelectSearch"
            :isDisabled="!radioValue && isChooseTypeAccount"
          />
        </div>
        <div v-if="isPhoneNumber">
          <div class="px-1 py-3 font-semibold flex gap-2 items-end">
            <DataWrapper :label="$t('bookingShipment.list.filter.shipperPhoneNumber')" class="w-full">
              <div class="flex gap-2 items-end">
              <SelectPhoneCountry
                column="Penerima"
                prefixWidth="w-2/5"
                :phone="phoneSender"
                :code="phoneCodeSender"
                :flag="phoneFlagSender"
                @setPhone="setPhoneSender"
                @setPhoneCode="setPhoneCodeSender"
                @setPhoneFlag="setPhoneFlagSender"
              />
              <lp-button
                :disabled="!phoneSender"
                :title="$t('Cari')"
                textColor="white"
                @click="onSearchPhoneSender"
              />
            </div>
            </DataWrapper>
          </div>
          <div class="px-1 py-1 font-semibold flex gap-2 items-end">
            <DataWrapper :label="$t('bookingShipment.list.filter.recipientPhoneNumber')" class="w-full">
              <div class="flex gap-2 items-end">
              <SelectPhoneCountry
                column="Penerima"
                prefixWidth="w-2/5"
                :phone="phoneReceiver"
                :code="phoneCodeReceiver"
                :flag="phoneFlagReceiver"
                @setPhone="setPhoneReceiver"
                @setPhoneCode="setPhoneCodeReceiver"
                @setPhoneFlag="setPhoneFlagReceiver"
              />
              <lp-button
                :disabled="!phoneReceiver"
                :title="$t('Cari')"
                textColor="white"
                @click="onSearchPhoneReceiver"
              />
            </div>
            </DataWrapper>
          </div>
        </div>
        <div v-if="isProduct" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleProductCustom }}
          </div>
          <custom-dropdown
            :placeholder="$t('bookingShipment.list.filter.selectServiceType')"
            :value="
              filterData.product.length
                ? `${filterData.product.length} ${$t('bookingShipment.list.filter.serviceType')}`
                : ''
            "
          >
            <div class="w-1/2 pl-2.5 py-2 border-r border-gray-lp-400">
              <div
                v-for="(product, index) in productOptions"
                :key="index"
                class="p-field-checkbox mt-1"
              >
                <Checkbox
                  v-if="index < 5"
                  name="product"
                  :id="index"
                  :value="product.code"
                  v-model="filterData.product"
                  @click="onChange"
                />
                <label v-if="index < 5" :for="index" class="ml-2.5">{{
                  product.name
                }}</label>
              </div>
            </div>
            <div class="w-1/2 pl-2.5 py-2">
              <div
                v-for="(product, index) in productOptions"
                :key="index"
                class="p-field-checkbox mt-1.5"
              >
                <Checkbox
                  v-if="index > 4"
                  name="product"
                  :id="index"
                  :value="product.code"
                  v-model="filterData.product"
                  @click="onChange"
                />
                <label v-if="index > 4" :for="index" class="ml-2.5">{{
                  product.name
                }}</label>
              </div>
            </div>
          </custom-dropdown>
        </div>
        <div v-if="isProductDropdown" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleProductCustomDropdown }}
          </div>
          <CustomDropdown
            class="w-full custom-select"
            isCustomWidth
            :isDisabled="true"
            :selectedItem="filterData.customDropdown"
            :isCustomChevronDisable="isCustomDropdownChevronDisabled"
          />
        </div>
        <div
          v-if="isStatusPayment"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status Pembayaran
          </div>
          <CustomDropdown
            v-model:isExpand="paymentStatusOpen"
            :options="paymentStatusOptions"
            @select="onSelectPaymentStatus"
            placeholder="Pilih status pembayaran"
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.paymentStatus"
          />
        </div>
        <div
          v-if="isShowDateRange"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleDateRange }}
          </div>
          <TimeRangePicker
            class="w-full"
            :startDate="filterData.startDateRange"
            :endDate="filterData.endDateRange"
            @select="setPeriode"
            :default="defaultDateRange"
            isCloseDateAfterSelect
            ref="dateRangeFilter"
          />
        </div>
        <div v-if="isStatus" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status {{ isLastStatus ? "Terakhir" : "" }}
          </div>
          <custom-dropdown
            :placeholder="$t('bookingShipment.list.filter.selectStatus')"
            :value="filterData.status.length ? selectedStatus : ''"
            v-model:isExpand="statusOpened"
          >
            <div class="w-1/2 py-1 pr-1 border-r border-gray-lp-400">
              <div
                v-for="(status, index) in statusOptions"
                :key="index.toString()"
              >
                <div
                  v-if="index < Math.round(statusOptions.length / 2)"
                  :class="
                    `w-full py-1 mt-1 pl-2 hover:text-red-lp-100 ${filterData.status ===
                      status.value && `text-red-lp-100`}`
                  "
                  style="cursor:pointer"
                  @click="() => onSelectStatus(status)"
                >
                  {{ status.name }}
                </div>
              </div>
            </div>
            <div class="w-1/2 py-1 pl-1">
              <div
                v-for="(status, index) in statusOptions"
                :key="index.toString()"
              >
                <div
                  v-if="index > Math.round(statusOptions.length / 2 - 1)"
                  :class="
                    `w-full py-1 mt-1 pl-2 hover:text-red-lp-100 ${filterData.status ===
                      status.value && `text-red-lp-100`}`
                  "
                  style="cursor:pointer"
                  @click="() => onSelectStatus(status)"
                >
                  {{ status.name }}
                </div>
              </div>
            </div>
          </custom-dropdown>
        </div>
          <div
            v-if="isNestedStatus"
            class="relative px-1 py-3 border-b border-gray-lp-400"
          >
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              Status
            </div>
            <custom-dropdown
              :placeholder="$t('bookingShipment.list.filter.selectStatus')"
              :value="
                `${
                  filterData.nestedStatus.length
                    ? `${filterData.nestedStatus.length} Status`
                    : ''
                }`
              "
              v-model:isExpand="statusOpened"
              customClassExpand="relative block"
              customClassHeight=""
            >
              <div class="w-full py-4 px-3">
                <div
                  v-for="(status, index) in nestedStatusOptions"
                  :key="index.toString()"
                >
                  <div class="flex flex-row mb-3">
                    <Checkbox
                      binary
                      :modelValue="isParentSelected(index)"
                      @click="() => selectParentStatus(index)"
                    />
                    <button
                      class="w-full flex flex-row justify-between items-center"
                      @click="
                        () => {
                          status.isExpand = !status.isExpand;
                        }
                      "
                    >
                      <div class="ml-3">
                        {{ status.name }}
                      </div>
                      <img
                        :src="
                          require(`@/app/ui/assets/svg/chevron-${
                            status.isExpand ? 'up' : 'down'
                          }.svg`)
                        "
                        alt="chevron-up"
                        class="w-4"
                      />
                    </button>
                  </div>
                  <div v-if="status.isExpand" class="pl-8 overflow-y-scroll">
                    <button
                      v-for="child in status.children"
                      :key="child.name"
                      class="flex flex-row items-center mb-3"
                      @click="() => selectChildNestedStatus(child.value)"
                    >
                      <Checkbox
                        binary
                        :modelValue="
                          filterData.nestedStatus.includes(child.value)
                        "
                      />
                      <div class="ml-3">{{ child.name }}</div>
                    </button>
                  </div>
                </div>
              </div>
            </custom-dropdown>
          </div>
        <div
          v-if="isCOD"
          class="relative px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Tipe COD
          </div>
          <div class="p-field-checkbox">
            <Checkbox
              id="binary"
              v-model="filterData.COD"
              :binary="true"
              @click="onChange"
            />
            <label class="ml-2.5" for="binary">Cash On Delivery</label>
          </div>
          <div v-if="isPAD" class="p-field-checkbox mt-1.5">
            <Checkbox
              id="binary"
              v-model="filterData.PAD"
              :binary="true"
              @click="onChange"
            />
            <label class="ml-2.5" for="binary">Payment At Delivery</label>
          </div>
          <div v-if="isDFOD" class="p-field-checkbox mt-1.5">
            <Checkbox
              id="binary"
              v-model="filterData.DFOD"
              :binary="true"
              @click="onChange"
            />
            <label class="ml-2.5" for="binary">Delivery Fee On Delivery</label>
          </div>
        </div>
        <div v-if="isAsuransi" class="relative px-1 py-3">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ $t('bookingShipment.list.filter.shipmentInsurance') }}
          </div>
          <div
            v-for="(item, index) in asuransiOptions"
            :key="index"
            class="p-field-checkbox mt-1.5"
          >
            <Checkbox
              :id="`asuransi${index}`"
              name="asuransi"
              :value="item.code"
              v-model="filterData.asuransi"
              @click="onChange"
            />
            <label :for="`asuransi${index}`" class="ml-2.5">{{
              accountIsForeign ? item.name.replace("Insurance", "") : item.name.replace("Insurance", "")
            }}</label>
          </div>
        </div>
        <div v-if="isCustomCheckbox" class="relative px-1 py-3">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleCustomCheckbox }}
          </div>
          <div
            v-for="(item, index) in customCheckboxOptions"
            :key="index"
            class="p-field-checkbox mt-1.5"
          >
            <Checkbox
              :id="`customCheckbox${index}`"
              name="customCheckbox"
              :value="item.value"
              v-model="filterData.customCheckbox"
              @click="onChange"
            />
            <label :for="`customCheckbox${index}`" class="ml-2.5">
              {{ item.name }}
            </label>
          </div>
        </div>
        <div v-if="isType" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleTypeCustom }}
          </div>
          <CustomDropdown
            v-model:isExpand="typeOpened"
            :options="typeOptions"
            @select="onSelectType"
            :placeholder="customPlaceholder"
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.type"
          />
        </div>
        <div v-if="isCreatedBy" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Created By
          </div>
          <SelectSearchV2
            placeholder="Pilih"
            v-model="form.createdBy"
            :options="listActor"
            @filter="fetchActors"
            keyName="createdName"
            keyValue="createdId"
            :isLoading="isLoadingActors"
            class="my-2"
            @update:modelValue="onSelectCreatedBy"
          />
        </div>
        <div v-if="bookingSource" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Sumber Booking
          </div>
          <CustomDropdown
            v-model:isExpand="bookingSourceOpened"
            :options="bookingSourceOptions"
            @select="onSelectBookingSource"
            placeholder="Pilih sumber booking"
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.bookingSource"
          />
        </div>
        <div v-if="appliedTo" class="px-1 py-3 border-b border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Komisi Untuk
          </div>
          <CustomDropdown
            v-model:isExpand="appliedToOpened"
            :options="appliedToOptions"
            @select="onSelectAppliedTo"
            placeholder="Pilih "
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.appliedTo"
          />
        </div>
        <div
          v-if="shipmentPrefix"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Shipment ID
          </div>
          <SelectSearchV2
            @chevron="e => (isChevron = e)"
            @filter="fetchShipmentId"
            @focus="fetchShipmentId"
            :options="shipmentPrefixOptions"
            keyName="name"
            keyValue="prefix"
            placeholder="Pilih shipment ID"
            v-model="form.shipmentPrefix"
            @update:modelValue="onChangeShipmentPrefix"
            :key="resetSelectSearch"
          />
        </div>
        <div
          :class="`px-1 ${isCityOrigin || isCityDestination ? 'py-3' : 'pt-3'}`"
        >
          <div class="pb-3" v-show="isCityOrigin">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              {{ customTitlePlaceholderCity }}
            </div>
            <SelectSearchV2
              @chevron="e => (isChevron = e)"
              @filter="fetchCityOrigin"
              @focus="
                () => {
                  fetchCityOrigin(formCityOrigin);
                }
              "
              :isLoading="loadingCityOrigin"
              :options="cityOriginData"
              keyName="name"
              keyValue="code"
              :placeholder="`${$t('Pilih')} ${customTitlePlaceholderCity}`"
              v-model="form.cityOrigin"
              @update:modelValue="onChangeCityOrigin"
              :key="resetSelectSearch"
            />
          </div>
          <div v-show="isCityDestination">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              {{ customTitlePlaceholderCityDestination }}
            </div>
            <SelectSearchV2
              @chevron="e => (isChevron = e)"
              @filter="fetchCityDestination"
              @focus="
                () => {
                  fetchCityDestination(formCityDestination);
                }
              "
              :isLoading="loadingCityDestination"
              :options="cityDestinationData"
              keyName="name"
              keyValue="code"
              :placeholder="`${$t('Pilih')} ${customTitlePlaceholderCityDestination}`"
              v-model="form.cityDestination"
              @update:modelValue="onChangeCityDestination"
              :key="resetSelectSearch"
            />
          </div>
        </div>
        <div
          v-if="isFetchConsolidator"
          class="px-1 py-3 border-t border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Nama Konsol
          </div>
          <template
            v-if="
              isFetchConsolidator &&
                filterData.cityOriginCode &&
                !loadingConsoleData
            "
          >
            <LpInput
              v-if="consolidatorData.length === 1"
              :modelValue="filterData.console.name"
              disabled
            />
            <CustomDropdown
              v-else
              v-model:isExpand="isOpenConsole"
              :options="consolidatorData"
              @select="onChangeConsole"
              placeholder="Pilih nama konsol"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.console"
            />
          </template>
          <SelectSearchV2
            v-else
            @filter="filterConsolidatorByCity"
            :isLoading="loadingConsoleData"
            :options="consolidatorData"
            keyName="name"
            keyValue="id"
            placeholder="Ketik atau pilih nama konsol"
            v-model="filterData.console"
            @change="onChangeConsole"
          />
        </div>
        <div
          v-if="isAirport"
          class="px-1 my-2 py-3 border-t border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ customTitlePlaceholderAirportCode }}
          </div>
          <SelectSearchV2
            class="mt-1.5"
            @filter="fetchAirport"
            @focus="fetchAirport"
            :isLoading="isLoadingAirport"
            :options="optionAirport"
            keyName="airportName"
            keyValue="airportCode"
            :placeholder="`${$t('Pilih')} ${customTitlePlaceholderAirportCode}`"
            v-model="form.airport"
            @update:modelValue="onChangeAirport"
            :key="resetSelectSearch"
          />
        </div>
        <div
          v-if="productBookingShipment"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            {{ titleProductCustom }}
          </div>
          <SelectSearchV2
            @chevron="e => (isChevron = e)"
            @focus="fetchProduct"
            @filter="filterProduct"
            :isLoading="isLoadingProduct"
            :options="shipmentProductOptions"
            keyName="name"
            keyValue="name"
            placeholder="Pilih produk"
            v-model="form.shipmentProduct"
            @update:modelValue="onChangeProduct"
            :key="resetSelectSearch"
          />
        </div>
        <div v-if="commodity" class="px-1 py-3 border-t border-gray-lp-400">
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Komoditas
          </div>
          <SelectSearchV2
            @chevron="e => (isChevron = e)"
            @focus="fetchCommodity"
            @filter="filterCommodity"
            :isLoading="isLoadingCommodity"
            :options="commodityOptions"
            keyName="commodity_name"
            keyValue="commodity_code"
            placeholder="Pilih komoditas"
            v-model="form.commodity"
            @update:modelValue="onChangeCommodity"
            :key="resetSelectSearch"
          />
        </div>
        <div
          v-if="isStatusGoodTax"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status
          </div>
          <div
            v-for="option in statusGoodTaxOptions"
            :key="option.value"
            class="flex flex-col gap-y-4 mx-2 my-4 city-exclude-radio"
          >
            <div class="p-field-radiobutton gap-x-3 flex flex-row">
              <RadioButton
                :id="`radio-${option.value}`"
                name="city-exclude"
                :value="option.value"
                v-model="form.statusGoodTax"
                @change="onChangeStatusGoodTaxValue"
              />
              <label :for="`radio-${option.value}`" class="cursor-pointer">{{
                option.name
              }}</label>
            </div>
          </div>
        </div>

        <div v-if="isTopupVerification">
          <!-- Partner Name -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              Nama Partner
            </div>
            <CustomDropdown
              v-model:isExpand="partnerNameOpened"
              :options="partnerNameOptions"
              @select="onSelectPartnerName"
              placeholder="Pilih nama partner"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.partnerName"
            />
          </div>

          <!-- Topup Status -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              {{ $t('bookingShipment.list.filter.status') }}
            </div>
            <CustomDropdown
              v-model:isExpand="topupStatusOpened"
              :options="topupStatusOptions"
              @select="onSelectTopupStatus"
              :placeholder="$t('bookingShipment.list.filter.selectStatus')"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.topupStatus"
            />
          </div>

          <!-- Bank Name -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              Nama Bank Penerima
            </div>
            <CustomDropdown
              v-model:isExpand="bankNameOpened"
              :options="bankNameOptions"
              @select="onSelectBankName"
              placeholder="Pilih bank penerima"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.bankName"
            />
          </div>

          <!-- Verification topup by -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              Diverifikasi Oleh
            </div>
            <CustomDropdown
              v-model:isExpand="verificationTopupByOpened"
              :options="verificationTopupByOptions"
              @select="onSelectVerificationTopupBy"
              placeholder="Pilih nama"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.verificationTopupBy"
            />
          </div>
        </div>

        <div v-if="isTopupApproval">
          <!-- Topup Status -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              {{ $t('bookingShipment.list.filter.status') }}
            </div>
            <CustomDropdown
              v-model:isExpand="topupStatusOpened"
              :options="topuspApprovalStatusOptions"
              @select="onSelectTopupStatus"
              :placeholder="$t('bookingShipment.list.filter.selectStatus')"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.topupStatus"
            />
          </div>

          <!-- Bank Name -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              Nama Bank Penerima
            </div>
            <CustomDropdown
              v-model:isExpand="bankNameOpened"
              :options="bankNameOptions"
              @select="onSelectBankName"
              placeholder="Pilih bank penerima"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.bankName"
            />
          </div>

          <!-- Verification topup by -->
          <div class="px-1 py-3 border-b border-gray-lp-400">
            <div
              class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
            >
              Diverifikasi Oleh
            </div>
            <CustomDropdown
              v-model:isExpand="verificationTopupByOpened"
              :options="verificationTopupByOptions"
              @select="onSelectVerificationTopupBy"
              placeholder="Pilih nama"
              class="w-full custom-select"
              isCustomWidth
              :selectedItem="filterData.verificationTopupBy"
            />
          </div>
        </div>

        <!-- messaging -->
        <div
          v-if="isMessagingEventStatus"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status Berita
          </div>
          <CustomDropdown
            :options="messagingEventStatusOptions"
            @select="onSelectMessagingEventStatus"
            placeholder="Pilih"
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.messagingEventStatus"
          />
        </div>
        <div
          v-if="isMessagingMessageStatus"
          class="px-1 py-3 border-b border-gray-lp-400"
        >
          <div
            class="font-semibold text-gray-lp-300 text-12px xxl:text-14px mb-2"
          >
            Status Pesan
          </div>
          <CustomDropdown
            :options="messagingMessageStatusOptions"
            @select="onSelectMessagingMessageStatus"
            placeholder="Pilih"
            class="w-full custom-select"
            isCustomWidth
            :selectedItem="filterData.messagingMessageStatus"
          />
        </div>
        <div v-if="isButtonApply" class="flex z-50 sticky bottom-0 pb-2 border-t border-gray-lp-400 bg-white">
          <div class="w-6/12 pl-2 pr-1 mt-2">
            <LpButton
              color="white"
              textColor="red-lp-100"
              title="Reset"
              customClass="border border-red-lp-100"
              outline
              @click="resetToDefaultFilter"
              isWidthFull
            />
          </div>
          <div class="w-6/12 pr-2 pl-1 mt-2">
            <LpButton
              color="red-lp-100"
              textColor="white"
              title="Terapkan"
              @click="applyFilter"
              isWidthFull
            />
          </div>
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
    <div
      v-show="openFilter && !isDisabled && isSeparateContent"
      class="absolute z-50 mt-4 bg-white"
      :style="`width: ${widthSeparateContent};`"
    >
    <div
      :class="`select bg-white border border-gray-lp-400 rounded-md ${isScroll && 'overflow-y-auto'} overflow-x-show`"
      :style="{ maxHeight: customMaxHeightSeparateContent }"
    >
     <slot name="custom-filter"> </slot>
    </div>
    </div>
</div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import { Options, prop, Vue } from "vue-class-component";
import SelectSearchV2 from "@/app/ui/components/select-search/index.vue";
import { RouteController } from "../../controllers/RouteController";
import { ClientController } from "../../controllers/ClientController";
import Checkbox from "primevue/checkbox";
import CustomDropdown from "@/app/ui/components/custom-dropdown/index.vue";
import { LocationController } from "../../controllers/LocationController";
import debounce from "lodash/debounce";
import { BookingController } from "@/app/ui/controllers/BookingController";
import { CargoController } from "../../controllers/CargoController";
import { TopupApprovalController } from "../../controllers/TopupApprovalController";
import { TopUpVerificationController } from "../../controllers/TopUpVerificationController";
import { BookingCommissionController } from "@/app/ui/controllers/BookingCommissionControllers";
import { CommodityController } from "@/app/ui/controllers/CommodityController";
import { ShipmentPrefix } from "@/domain/entities/ShipmentBooking";
import RadioButton from "primevue/radiobutton";
import { EVENT_STATUS_OPTIONS } from "@/app/ui/views/messaging-service-configuration/MessagingServiceConfigurationUtils";
import { RequestListCommodity } from "@/data/payload/api/CommodityApiRequest";
import { PartnerController } from "../../controllers/PartnerController";
import SelectPhoneCountry from "@/app/ui/views/shipment/booking/component/select-phone-country.vue";
import { AccountController } from "../../controllers/AccountController";
import { ShipmentBookingController } from "@/app/ui/controllers/ShipmentBookingController";
import { OptionsClass } from "@/domain/entities/MainApp";

class Props {
  title = prop<string>({
    default: "Filter",
    type: String
  });
  showIconFilter = prop<boolean>({
    default: false,
    type: Boolean
  });
  isSeparateContent = prop<boolean>({
    default: false,
    type: Boolean
  });
  showCountFilter = prop<boolean>({
    default: true,
    type: Boolean
  })
  showChevron = prop<boolean>({
    default: true,
    type: Boolean
  });
  customTitleFilter = prop<string>({
    default: "",
    type: String
  });
  isCustomCheckbox = prop<boolean>({
    default: false,
    type: Boolean
  });
  titleCustomCheckbox = prop<string>({
    default: "",
    type: String
  });
  customCheckboxList = prop<any[]>({
    default: [],
    type: Array
  });
  isCustomDropdown = prop<boolean>({
    default: false,
    type: Boolean
  });
  titleCustomDropdown = prop<string>({
    default: "",
    type: String
  });
  customDropdownPlaceholder = prop<string>({
    default: "Pilih",
    type: String
  });
  customDropdownList = prop<any[]>({
    default: [],
    type: Array
  });
  isPeriode = prop<boolean>({
    default: false,
    type: Boolean
  });
  periodeTitle = prop<string>({
    default: "Booking",
    type: String
  });
  isOriginDestination = prop<boolean>({
    default: false,
    type: Boolean
  });
  isOrigin = prop<boolean>({
    default: true,
    type: Boolean
  });
  isDestination = prop<boolean>({
    default: true,
    type: Boolean
  });
  titleCityCustom = prop<string>({
    default: "Kecamatan, Kota Asal & Tujuan",
    type: String
  });
  placeholderOriginCustom = prop<string>({
    default: "Masukan kec. kota asal",
    type: String
  });
  isClientPartner = prop<boolean>({
    default: false,
    type: Boolean
  });
  isProduct = prop<boolean>({
    default: false,
    type: Boolean
  });
  isProductDropdown = prop<boolean>({
    default: false,
    type: Boolean
  });
  isStatus = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCOD = prop<boolean>({
    default: false,
    type: Boolean
  });
  isPAD = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDFOD = prop<boolean>({
    default: false,
    type: Boolean
  });
  isAsuransi = prop<boolean>({
    default: false,
    type: Boolean
  });
  titleTypeCustom = prop<string>({
    default: "Type",
    type: String
  });
  isType = prop<boolean>({
    default: false,
    type: Boolean
  });
  isActivityCod = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  modelValue = prop<any>({
    required: true
  });
  addSumFilter = prop<number>({
    default: 0,
    type: Number
  });
  isCityOrigin = prop<boolean>({
    default: false,
    type: Boolean
  });
  isCityDestination = prop<boolean>({
    default: false,
    type: Boolean
  });
  isScroll = prop<boolean>({
    default: true,
    type: Boolean
  });
  isAirport = prop<boolean>({
    default: false,
    type: Boolean
  });
  customTypeList = prop<any[]>({
    default: [
      { name: "COD Earning", value: "cod_earning" },
      { name: "COD Fee", value: "cod_fee" }
    ],
    type: Array
  });
  bookingSourceList = prop<any[]>({
    default: [
      { name: "POS", value: "pos" },
      { name: "Client", value: "client" }
    ],
    type: Array
  });
  bookingSource = prop<boolean>({
    default: false,
    type: Boolean
  });
  appliedToList = prop<any[]>({
    default: [
      { name: "Booking Shipment", value: "shipment" },
      { name: "Booking Client", value: "for_client" },
      { name: "Booking Conventional", value: "manual" }
    ],
    type: Array
  });
  appliedTo = prop<boolean>({
    default: false,
    type: Boolean
  });
  shipmentPrefixList = prop<any[]>({
    default: [],
    type: Array
  });
  shipmentPrefix = prop<boolean>({
    default: false,
    type: Boolean
  });
  titleProductCustom = prop<string>({
    default: "Produk",
    type: String
  });
  titleProductCustomDropdown = prop<string>({
    default: "Produk",
    type: String
  });
  customPlaceholder = prop<string>({
    default: "Pilih",
    type: String
  });
  commodityList = prop<any[]>({
    default: [],
    type: Array
  });
  commodity = prop<boolean>({
    default: false,
    type: Boolean
  });
  productBookingShipment = prop<boolean>({
    default: false,
    type: Boolean
  });
  clientPartnerTitle = prop<string>({
    default: "Booked For",
    type: String
  });
  clientPartnerPlaceholder = prop<string>({
    default: "Pilih client/partner",
    type: String
  });
  clientPartnerType = prop<string>({
    default: "",
    type: String
  });
  isCreatedBy = prop<boolean>({
    default: false,
    type: Boolean
  });
  isTopupVerification = prop<boolean>({
    default: false,
    type: Boolean
  });
  isTopupApproval = prop<boolean>({
    default: false,
    type: Boolean
  });
  customMaxHeight = prop<string>({
    default: "80vh",
    type: String
  });
  ableProductAll = prop<boolean>({
    default: false,
    type: Boolean
  });
  ableOriginAll = prop<boolean>({
    default: false,
    type: Boolean
  });
  ableDestinationAll = prop<boolean>({
    default: false,
    type: Boolean
  });
  ableCommodityAll = prop<boolean>({
    default: false,
    type: Boolean
  });
  isMessagingEventStatus = prop<boolean>({
    default: false,
    type: Boolean
  });
  isMessagingMessageStatus = prop<boolean>({
    default: false,
    type: Boolean
  });
  isManualDeductSaldo = prop<boolean>({
    default: false,
    type: Boolean
  });
  isChooseTypeAccount = prop<boolean>({
    default: false,
    type: Boolean
  });
  isStatusGoodTax = prop<boolean>({
    default: false,
    type: Boolean
  });
  isLastStatus = prop<boolean>({
    default: false,
    type: Boolean
  });
  isStatusPayment = prop<boolean>({
    default: false,
    type: Boolean
  });
  isDateRange = prop<boolean>({
    default: false,
    type: Boolean
  });
  titleDateRange = prop<string>({
    default: "Tanggal",
    type: String
  });
  defaultDateRange = prop<string>({
    default: "custom",
    type: String
  });
  isFetchConsolidator = prop<boolean>({
    default: false,
    type: Boolean
  });
  customTitlePlaceholderCity = prop<string>({
    default: "Kota Asal",
    type: String
  });
  customTitlePlaceholderAirportCode = prop<string>({
    default: "Kode Bandara Tujuan",
    type: String
  });
  customTitlePlaceholderCityDestination = prop<string>({
    default: "Kota Tujuan",
    type: String
  });
  isAddedStatus = prop<boolean>({
    default: false,
    type: Boolean
  });
  isPhoneNumber = prop<boolean>({
    default: false,
    type: Boolean
  });
  isPeriodeStartOnly = prop<boolean>({
    default: false,
    type: Boolean
  });
  isNewPeriodTitle = prop<boolean>({
    default: false,
    type: Boolean
  });
  withMaxMinDate = prop<boolean>({
    default: true,
    type: Boolean
  });
  isNestedStatus = prop<boolean>({
    default: false,
    required: false,
    type: Boolean
  });
  customSenderPhone = prop<string>({
    default: "",
    type: String
  });
  customSelectCityTitle = prop<string>({
    default: "",
    type: String
  });
  customSelectCityPlaceHolder = prop<string>({
    default: "",
    type: String
  });
  isButtonApply = prop<boolean>({
    default: false,
    type: Boolean
  });
  customWidth = prop<string>({
    default: "",
    type: String
  });
  disabledBackground = prop<boolean>({
    default: false,
    type: Boolean
  })
  showResetText = prop<boolean>({
    default: true,
    type: Boolean
  });
  customDropdownWidth = prop<string>({
    default: "",
    type: String
  });
  customPaddingVerticalHeader = prop<string>({
    default: 'py-2.5',
    type: String
  })
  isStatusReturn = prop<boolean>({
    default: false,
    type: Boolean
  })
  isCargoType = prop<boolean>({
    default: false,
    type: Boolean
  })
  productDefaultSelected = prop<string>({
    default: "",
    type: String
  })
  widthSeparateContent = prop<string>({
    default: "450px",
    type: String
  })
  customMaxHeightSeparateContent = prop<string>({
    default: "80vh",
    type: String
  })
  customWidthSeparateContent = prop<string>({
    default: "",
    type: String
  })
  customFilterButton = prop<string>({
    default: "bg-white border border-gray-lp-400",
    type: String
  })
  isCustomDropdownChevronDisabled = prop<boolean>({
    default: false,
    type: Boolean
  });
  isFilterOnlyInterpack = prop<boolean>({
    default: false,
    type: Boolean
  });
}
@Options({
  emits: ["opened", "change", "reset", "update:modelValue", "changeFilter", "resetFilter"],
  components: {
    SelectSearchV2,
    Checkbox,
    CustomDropdown,
    RadioButton,
    SelectPhoneCountry
  },
  directives: {
    "click-outside": {
      beforeMount: function(el, binding) {
        const ourClickEventHandler = (event: any) => {
          if (!el.contains(event.target) && el !== event.target) {
            binding.value(event);
          }
        };
        el.__vueClickEventHandler__ = ourClickEventHandler;
        document.addEventListener("click", ourClickEventHandler);
      },
      unmounted: function(el) {
        document.removeEventListener("click", el.__vueClickEventHandler__);
      }
    }
  },
  watch: {
    openFilter() {
      if(!this.openFilter) {
        this.phoneSender = this.filterData.phoneSender;
        this.phoneReceiver = this.filterData.phoneReceiver;
      }
    }
  }
})
export default class Filter extends Vue.with(Props) {
  mounted() {
    this.filterProductsDelivery("");
    this.getInsurancesTypeDelivery();
    if (this.isTopupVerification || this.isTopupApproval) {
      ClientController._onGetListPartner({
        page: 1,
        limit: 50,
        search: "",
        partnerType: "pos"
      });
      this.fetchBankList();
      TopupApprovalController.getActorVerifiedList();
    }
    if (this.isManualDeductSaldo) {
      this.fetchActors("");
    }
    if (this.isFetchConsolidator) {
      this.filterConsolidatorByCity("");
    }
    this.filterData.phoneSender = this.customSenderPhone || ShipmentBookingController.advanceFilterData.phoneSender
    this.setPhoneSender(this.filterData.phoneSender)
  }
  isChevron = false;
  openFilter = false;
  resetSelectSearch = 0;
  resetfilter(value = true) {
    // reset date range
    const refs: any = this.$refs.dateRangeFilter;

    if (refs) {
      refs.dates = { start: null, end: null };
      refs.onDateSelected();
    }

    this.filterData = {
      periodeStart: "",
      periodeEnd: "",
      originCode: "",
      destinationCode: "",
      clientPartnerId: "",
      clientPartner: "",
      clientPartnerName: "",
      status: "",
      product: [],
      COD: false,
      PAD: false,
      DFOD: false,
      asuransi: [],
      cityOriginCode: "",
      cityDestinationCode: "",
      type: { name: "", value: "" },
      createdById: "",
      createdBy: { name: "", value: "" },
      airport: "",
      bookingSource: { name: "", value: "" },
      appliedTo: { name: "", value: "" },
      shipmentPrefix: "",
      commodity: "",
      partnerName: { name: "", value: "" },
      topupStatus: { name: "", value: "" },
      paymentStatus: { name: "", value: "" },
      startDateRange: "",
      endDateRange: "",
      bankName: { name: "", value: "" },
      verificationTopupBy: { name: "", value: "" },
      shipmentProduct: "",
      messagingEventStatus: { name: "", value: "" },
      messagingMessageStatus: { name: "", value: "" },
      statusGoodTax: "",
      customDropdown: { name: this.productDefaultSelected, value: this.productDefaultSelected },
      customCheckbox: [],
      console: "",
      phoneReceiver: "",
      phoneSender: "",
      nestedStatus: [],
      districtId: ""
    };
    this.form = {
      origin: "",
      destination: "",
      client: "",
      status: "",
      cityOrigin: "",
      cityDestination: "",
      airport: "",
      commodity: "",
      shipmentPrefix: "",
      shipmentProduct: "",
      createdBy: "",
      statusGoodTax: ""
    };
    this.phoneReceiver = "";
    this.phoneCodeReceiver = "+62";
    this.phoneFlagReceiver = "indonesia";
    this.phoneSender = "";
    this.phoneCodeSender = this.accountIsNonForeign ? "+62" : "+60";
    this.phoneFlagSender = this.accountIsNonForeign ?  "indonesia" : "malaysia";
    this.resetSelectSearch++;
    this.$emit("reset", value);
    this.radioValue = "";
  }

  // filter data to be sent
  // important!! if modify this property, please update resetFilter() as well
  filterData: any = {
    periodeStart: "",
    periodeEnd: "",
    originCode: "",
    destinationCode: "",
    clientPartnerId: "",
    clientPartner: "",
    clientPartnerName: "",
    status: "",
    product: [],
    COD: false,
    PAD: false,
    asuransi: [],
    cityOriginCode: "",
    cityDestinationCode: "",
    type: { name: "", value: "" },
    createdById: "",
    createdBy: { name: "", value: 0 },
    airport: "",
    bookingSource: { name: "", value: "" },
    appliedTo: { name: "", value: "" },
    shipmentPrefix: "",
    commodity: "",
    partnerName: { name: "", value: "" },
    topupStatus: { name: "", value: "" },
    paymentStatus: { name: "Sudah Lunas", value: "paid" },
    startDateRange: "",
    endDateRange: "",
    bankName: { name: "", value: "" },
    verificationTopupBy: { name: "", value: "" },
    shipmentProduct: "",
    messagingEventStatus: { name: "", value: "" },
    messagingMessageStatus: { name: "", value: "" },
    statusGoodTax: "",
    customDropdown: { name: this.productDefaultSelected, value: this.productDefaultSelected },
    customCheckbox: [],
    console: "",
    phoneReceiver: "",
    phoneSender: "",
    nestedStatus: [],
    districtId: ""
  };

  // form for select-search
  // important!! if modify this property, please update resetFilter() as well
  form: any = {
    origin: "",
    destination: "",
    client: "",
    status: "",
    cityOrigin: "",
    cityDestination: "",
    airport: "",
    commodity: "",
    shipmentPrefix: "",
    shipmentProduct: "",
    createdBy: "",
    statusGoodTax: ""
  };

  // nested status filted options
  nestedStatusOptions = [
    {
      name: "Status ongoing",
      isExpand: false,
      children: [
        {
          name: "BKD",
          value: "BKD"
        },
        {
          name: "PUP",
          value: "PUP"
        },
        {
          name: "STI-SC",
          value: "STI-SC"
        },
        {
          name: "STI",
          value: "STI"
        },
        {
          name: "BAGGING",
          value: "BAGGING"
        },
        {
          name: "CARGO PLANE",
          value: "CARGO PLANE"
        },
        {
          name: "CARGO TRUCK",
          value: "CARGO TRUCK"
        },
        {
          name: "CARGO TRAIN",
          value: "CARGO TRAIN"
        },
        {
          name: "CARGO SHIP",
          value: "CARGO SHIP"
        },
        {
          name: "PICKUP TRUCK",
          value: "PICKUP TRUCK"
        },
        {
          name: "DROPOFF TRUCK",
          value: "DROPOFF TRUCK"
        },
        {
          name: "TRANSIT",
          value: "TRANSIT"
        },
        {
          name: "STI-DEST",
          value: "STI-DEST"
        },
        {
          name: "HND",
          value: "HND"
        },
        {
          name: "DEL",
          value: "DEL"
        },
        {
          name: "STT REMOVE",
          value: "STT REMOVE"
        },
        {
          name: "STT ADJUSTED",
          value: "STT ADJUSTED"
        },
        {
          name: "HAL",
          value: "HAL"
        },
        {
          name: "ODA",
          value: "ODA"
        },
        {
          name: "OCC",
          value: "OCC"
        },
        {
          name: "STO-SC",
          value: "STO-SC"
        },
        {
          name: "OCC-HAL",
          value: "OCC-HAL"
        },
        {
          name: "OCC-EXP",
          value: "OCC-EXP"
        },
        {
          name: "OCC-IMP",
          value: "OCC-IMP"
        },
        {
          name: "INTHND",
          value: "INTHND"
        },
        {
          name: "INT-STI",
          value: "INT-STI"
        },
        {
          name: "IN-HUB",
          value: "IN-HUB"
        },
        {
          name: "OUT-HUB",
          value: "OUT-HUB"
        },
        {
          name: "KONDISPATCH",
          value: "KONDISPATCH"
        },
        {
          name: "STLDISPATCH",
          value: "STLDISPATCH"
        },
        ...(this.isAccountCountryMY || this.isInternalAccount ? [{
          name: "RCC-IMP",
          value: "RCC-IMP"
        }] : [])
      ],
    },
    {
      name: "Status bermasalah",
      isExpand: false,
      children: [
        {
          name: "DEX",
          value: "DEX"
        }, 
        {
          name: "SCRAP",
          value: "SCRAP"
        }, 
        {
          name: "SHORTLAND",
          value: "SHORTLAND"
        }, 
        {
          name: "MIS-ROUTE",
          value: "MIS-ROUTE"
        }, 
        {
          name: "CODREJ",
          value: "CODREJ"
        }, 
        {
          name: "MISSING",
          value: "MISSING"
        }, 
        {
          name: "DAMAGE",
          value: "DAMAGE"
        }, 
        {
          name: "NOT RECEIVED",
          value: "NOT RECEIVED"
        }, 
        {
          name: "MISBOOKING",
          value: "MISBOOKING"
        },
        {
          name: "REJECTED",
          value: "REJECTED"
        },
      ],
    },
    {
      name: "Status final",
      isExpand: false,
      children: [
        {
          name: "POD",
          value: "POD",
        },
        {
          name: "CNX",
          value: "CNX",
        },
        {
          name: "RTS",
          value: "RTS",
        },
        {
          name: "CLAIM",
          value: "CLAIM",
        },
        {
          name: "CI",
          value: "CI",
        },
        {
          name: "RTSHQ",
          value: "RTSHQ",
        },
        {
          name: "STT ADJUSTED POD",
          value: "STT ADJUSTED POD",
        },
        {
          name: "REROUTE",
          value: "REROUTE",
        },
        {
          name: "CNXCD",
          value: "CNXCD",
        },
        {
          name: "HALCD",
          value: "HALCD",
        },
        {
          name: "SCRAPCD",
          value: "SCRAPCD",
        },
      ],
    }
  ]


  closeFilter() {
    this.openFilter = false;
  }

  // Origin destination
  fetchOriginDestination = (search: string, type: string) => {
    search = search.split("-")[0];
    if (this.isOriginDestination) {
      if (search.length === 0) {
        if (type === "origin") {
          this.filterData.originCode = "";
          this.form.origin = "";
        } else if (type === "destination") {
          this.filterData.destinationCode = "";
          this.form.destination = "";
        }
        RouteController.getLocationSearchList({
          type: type,
          page: 1,
          limit: 10,
          search: "jaka"
        });
      } else if (search.length > 2) {
        RouteController.getLocationSearchList({
          type: type,
          page: 1,
          limit: 10,
          search: search
        });
      }
    }
  };
  get loadingOriginDestination() {
    return RouteController.isLoadingLocation;
  }

  get originList() {
    return RouteController.locationSearchOriginList.locationSearchData;
  }

  get destinationList() {
    return RouteController.locationSearchDestinationList.locationSearchData;
  }

  onChangeOrigin() {
    this.filterData.originCode = this.form.origin.code || "";
    this.filterData.districtId = this.form.origin.id || ""
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  onChangeCommodity() {
    this.filterData.commodity = this.form.commodity.commodity_code || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  onChangeProduct() {
    this.filterData.shipmentProduct = this.form.shipmentProduct.value || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  applyFilter() {
    this.$emit("changeFilter", this.filterData);
  }

  resetToDefaultFilter() {
    this.resetfilter()
    ShipmentBookingController.setAdvanceFilterData({
      periodeStart: "",
      periodeEnd: "",
      originCode: "",
      destinationCode: "",
      clientPartnerId: "",
      status: "",
      product: [],
      COD: false,
      PAD: false,
      DFOD: false,
      asuransi: [],
      nestedStatus: []
    });
    this.$emit("resetFilter");
  }

  // client
  fetchClientPartner(search: string) {
    if (this.isClientPartner && !this.isChooseTypeAccount) {
      if (search.length === 0) {
        this.filterData.clientPartner = "";
        this.form.client = "";
        ClientController._onGetListPartner({
          page: 1,
          limit: 50,
          search: search,
          partnerType: this.clientPartnerType
        });
      } else if (search.length > 2) {
        ClientController._onGetListPartner({
          page: 1,
          limit: 50,
          search: search,
          partnerType: this.clientPartnerType
        });
      }
    } else {
      if (search.length === 0) {
        this.filterData.clientPartner = "";
        this.form.client = "";
        ClientController._onGetListPartner({
          page: 1,
          limit: 50,
          search: search,
          partnerType: this.clientPartnerType,
          type: this.radioValue,
          isParent: true
        });
      } else if (search.length > 2) {
        ClientController._onGetListPartner({
          page: 1,
          limit: 50,
          search: search,
          partnerType: this.clientPartnerType,
          type: this.radioValue,
          isParent: true
        });
      }
    }
  }

  get loadingClientPartner() {
    return ClientController.isLoading;
  }

  get clientPartnerData() {
    return ClientController.clientPartnerData;
  }

  onChangeClient() {
    this.filterData.clientPartner = this.form.client.code;
    this.filterData.clientPartnerId = this.form.client.id;
    this.filterData.clientPartnerName = this.form.client.name;
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  // city origin
  fetchCityOrigin(search: string) {
    search = search || "";
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    if (this.isCityOrigin) {
      if (search.length === 0) {
        this.filterData.cityOriginCode = "";
        this.form.cityOrigin = "";
        LocationController.getCityList({
          page: 1,
          limit: 10,
          search: search,
          status: ""
        });
      } else if (search.length > 2) {
        LocationController.getCityList({
          page: 1,
          limit: 10,
          search: search,
          status: ""
        });
      }
    }
  }
  get loadingCityOrigin() {
    return LocationController.isLoading;
  }
  get cityOriginData() {
    const listData = LocationController.cityData.cityData
      .filter(item => item.name !== "")
      .map(item => {
        return { ...item, name: `${item.code} - ${item.name}` };
      });

    return this.ableOriginAll
      ? [{ id: 0, name: "All", code: "" }, ...listData]
      : listData;
  }
  async onChangeCityOrigin() {
    this.filterData.cityOriginCode = this.form.cityOrigin.code || "";

    if (this.isFetchConsolidator) {
      this.filterData.console = "";
      PartnerController.setLoadingConsolidatorsByCity(true);
      const isSuccess = await this.filterConsolidatorByCity("");

      if (isSuccess && this.form.cityOrigin.code) {
        this.filterData.console = this.consolidatorData.length
          ? this.consolidatorData[0]
          : "";
      }
    }
    this.onChange();
  }

  // city destination
  fetchCityDestination(search: string) {
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    if (this.isCityDestination) {
      if (search.length === 0) {
        this.filterData.cityDestinationCode = "";
        this.form.cityDestination = "";
        LocationController.getCityList({
          page: 1,
          limit: 10,
          search: search,
          status: ""
        });
      } else if (search.length > 2) {
        LocationController.getCityList({
          page: 1,
          limit: 10,
          search: search,
          status: ""
        });
      }
    }
  }
  get loadingCityDestination() {
    return LocationController.isLoading;
  }
  get cityDestinationData() {
    const listData = LocationController.cityData.cityData
      .filter(item => item.name !== "")
      .map(item => {
        return { ...item, name: `${item.code} - ${item.name}` };
      });

    return this.ableDestinationAll
      ? [{ id: 0, name: "All", code: "" }, ...listData]
      : listData;
  }
  onChangeCityDestination() {
    this.filterData.cityDestinationCode = this.form.cityDestination.code || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  //status
  statusOpened = false;
  selectedStatus = "";
  get statusOptions() {
    const statusFilter = [
      { name: "BKD", value: "bkd" },
      { name: "PUP", value: "pup" },
      { name: "STI-SC", value: "sti-sc" },
      { name: "STO-SC", value: "sto-sc" },
      { name: "STI", value: "sti" },
      { name: "BAGGING", value: "bagging" },
      { name: "ECARGO", value: "ecargo" },
      { name: "TRUCK", value: "truck" },
      { name: "TRANSIT", value: "transit" },
      { name: "STI-DEST", value: "sti-dest" },
      { name: "STO-DEST", value: "sto-dest" },
      { name: "STI DEST-SC", value: "sti dest-sc" },
      { name: "STO DEST-SC", value: "sto dest-sc" },
      { name: "DEL", value: "del" },
      { name: "POD", value: "pod" },
      { name: "STT ADJUSTED POD", value: "STT ADJUSTED POD" },
      { name: "DEX", value: "dex" },
      { name: "CNX", value: "cnx" },
      { name: "STT REMOVE", value: "stt remove" },
      { name: "SCRAP", value: "scrap" },
      { name: "SHORTLAND", value: "shortland" },
      { name: "MIS-ROUTE", value: "mis-route" },
      { name: "STT ADJUSTED", value: "stt adjusted" },
      { name: "HAL", value: "hal" },
      { name: "ODA", value: "oda" },
      { name: "CODREJ", value: "codrej" },
      { name: "SDEX", value: "sdex" },
      { name: "SPOD", value: "spod" },
      { name: "REJECTED", value: "rejected" },
      { name: "REROUTE", value: "reroute" },
      { name: "MISBOOKING", value: "misbooking" },
      { name: "RTS", value: "rts" },
      { name: "RTSHQ", value: "rtshq" },
      { name: "TFDREQ", value: "tfdreq" },
      { name: "DELTRF", value: "deltrf" },
      { name: "TFDCNC", value: "tfdcnc" },
      { name: "CNXCD", value: "cnxcd" },
      { name: "OCC-HAL", value: "occ-hal" },
      { name: "OCC-EXP", value: "occ-exp" },
      { name: "OCC-IMP", value: "occ-imp" },
      { name: "INTHND", value: "inthnd" },
      { name: "INT-STI", value: "int-sti" }
    ];

    if (this.isAddedStatus) {
      statusFilter.splice(1, 0, { name: "PUP-C", value: "pup-c" });
    }
    return statusFilter;
  }
  onSelectStatus(status: any) {
    if (this.filterData.status === status.value) {
      this.filterData.status = "";
    } else {
      this.filterData.status = status.value;
    }
    this.selectedStatus = status.name;
    this.statusOpened = false;
    this.onChange();
  }
  //product
  filterProductsDelivery = debounce((search: string) => {
    if (this.isProduct) {
      BookingController.getProductsDelivery({
        search: search,
        page: 1,
        limit: 99,
        status: "active"
      });
    }
  }, 250);

  get productOptions() {
    const listData = BookingController.productsDelivery.data.map((e: any) => ({
      id: e.id,
      name: e.name === "INTERPACKMAXI" ? "INTERPACK MAXI" : e.name,
      code: e.name,
      status: e.status
    }));

    const filterData = this.isFilterOnlyInterpack ? listData.filter(item => item.name === "INTERPACK" || item.code === "INTERPACKMAXI") : listData;

    return this.ableProductAll
      ? [
          {
            id: 0,
            name: "ALL",
            code: "",
            status: ""
          },
          ...filterData
        ]
      : filterData;
  }

  //cod
  COD = false;

  //asuransi
  getInsurancesTypeDelivery = debounce(() => {
    if (this.isAsuransi) {
      BookingController.getInsuranceTypesDelivery({
        insuranceConfig: 2
      });
    }
  }, 250);
  get asuransiOptions() {
    return BookingController.allInsuranceTypeDelivery.data.map((e: any) => ({
      name: e.name.replace("Asuransi", ""),
      code: e.name.replace("Asuransi", "Insurance")
    }));
  }

  // custom checkbox
  get customCheckboxOptions() {
    return this.customCheckboxList;
  }

  get sumFilterCity() {
    const originCityCalc =
      this.form.cityOrigin?.name === "All" ? 1 : this.filterData.cityOriginCode;
    const destinationCityCalc =
      this.form.cityDestination?.name === "All"
        ? 1
        : this.filterData.cityDestinationCode;
    return (
      (this.filterData.originCode ? 1 : 0) +
      (this.filterData.destinationCode ? 1 : 0) +
      (originCityCalc ? 1 : 0) +
      (destinationCityCalc ? 1 : 0)
    );
  }
  get sumFilterDateAndCreatedBy() {
    return (
      (this.filterData.periodeStart ? 1 : 0) +
      (this.filterData.periodeEnd ? 1 : 0) +
      (this.filterData.startDateRange || this.filterData.endDateRange ? 1 : 0) +
      (this.filterData.createdBy.name ? 1 : 0) +
      (this.filterData.createdById ? 1 : 0) +
      (this.filterData.verificationTopupBy.name ? 1 : 0)
    );
  }
  get sumFilterBookingRelated() {
    const commodityCalc =
      this.form.commodity?.name === "All" ? 1 : this.filterData.commodity;
    const shipmentPrefixCalc =
      this.form.shipmentPrefix?.name === "All"
        ? 1
        : this.filterData.shipmentPrefix;
    const shipmentProductCalc =
      this.form.shipmentProduct?.name === "All"
        ? 1
        : this.filterData.shipmentProduct;
    return (
      (shipmentPrefixCalc ? 1 : 0) +
      (commodityCalc ? 1 : 0) +
      (shipmentProductCalc ? 1 : 0) +
      this.filterData.product.length +
      (this.filterData.bookingSource.name ? 1 : 0) +
      (this.filterData.appliedTo.name ? 1 : 0) +
      (this.filterData.COD.toString() == "true" ? 1 : 0) +
      (this.filterData.PAD ? 1 : 0) +
      this.filterData.asuransi.length +
      (this.filterData.status ? 1 : 0) +
      (this.filterData.statusGoodTax ? 1 : 0)
    );
  }
  get sumFilterBalanceRelated() {
    return (
      (this.filterData.partnerName.name ? 1 : 0) +
      (this.filterData.topupStatus.name ? 1 : 0) +
      (this.filterData.bankName.name ? 1 : 0) +
      (this.isStatusPayment && this.filterData.paymentStatus.name ? 1 : 0)
    );
  }
  get sumFilter() {
    // arrange same as filterdata
    return (
      this.sumFilterCity +
      this.sumFilterBalanceRelated +
      this.sumFilterBookingRelated +
      this.sumFilterDateAndCreatedBy +
      (this.filterData.clientPartner ? 1 : 0) +
      (this.filterData.type.name ? 1 : 0) +
      (this.filterData.airport ? 1 : 0) +
      (this.filterData.messagingEventStatus?.value ? 1 : 0) +
      (this.filterData.messagingMessageStatus?.value ? 1 : 0) +
      (this.filterData.customDropdown.name ? 1 : 0) +
      (this.filterData.console ? 1 : 0) +
      this.filterData.customCheckbox.length +
      (this.isPhoneNumber && this.filterData.phoneReceiver ? 1 : 0) +
      (this.isPhoneNumber && this.filterData.phoneSender ? 1 : 0)
    );
  }

  onChange() {
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  get formOrigin() {
    let origin = "";
    if (this.form.origin["name"]) {
      origin = this.form.origin["name"];
    } else {
      origin = this.form.origin;
    }
    return origin;
  }

  get formDestination() {
    let destination = "";
    if (this.form.destination["name"]) {
      destination = this.form.destination["name"];
    } else {
      destination = this.form.destination;
    }
    return destination;
  }

  get formClient() {
    let client = "";
    if (this.form.client["name"]) {
      client = this.form.client["name"];
    } else {
      client = this.form.client;
    }
    return client;
  }

  get formCityDestination() {
    let city = "";
    if (this.form.cityDestination["name"]) {
      city = this.form.cityDestination["name"];
    } else {
      city = this.form.cityDestination;
    }
    return city;
  }

  get formCityOrigin() {
    let city = "";
    if (this.form.cityOrigin["name"]) {
      city = this.form.cityOrigin["name"];
    } else {
      city = this.form.cityOrigin;
    }
    return city;
  }

  // customDropdown
  customDropdownOpened = false;
  selectedcustomDropdown = "";
  get customDropdownOptions() {
    return this.customDropdownList;
  }
  onSelectCustomDropdown(data: any) {
    if (this.filterData.customDropdown.value === data.value) {
      this.filterData.customDropdown = { name: "", value: "" };
    } else {
      this.filterData.customDropdown = data;
    }
    this.selectedcustomDropdown = data.name;
    this.customDropdownOpened = false;
    this.onChange();
  }

  // type
  typeOpened = false;
  selectedType = "";
  get typeOptions() {
    return this.customTypeList;
  }
  onSelectType(type: any) {
    if (this.filterData.type.value === type.value) {
      this.filterData.type = { name: "", value: "" };
    } else {
      this.filterData.type = type;
    }
    this.selectedType = type.name;
    this.typeOpened = false;
    this.onChange();
  }

  // created by
  createdByOpened = false;
  selectedCreatedBy = "";

  onSelectCreatedBy() {
    this.filterData.createdById = this.form.createdBy.createdId;
    this.onChange();
  }

  createdByName = "";

  createdBySelect = false;

  onOpenCreatedBySelect() {
    this.createdBySelect = true;
  }

  onCloseCreatedBySelect() {
    this.createdBySelect = false;
  }

  fetchActors = debounce((search: string) => {
    return ClientController.getListOfActor(search);
  }, 250);

  get listActor() {
    return ClientController.actors;
  }

  get isLoadingActors() {
    return ClientController.isLoadingActor;
  }

  // airport code
  fetchAirport(search: string) {
    search = search || "";
    search = search.split(" - ").length > 1 ? search.split(" - ")[1] : search;
    const destination = this.form.cityDestination;
    CargoController.getAirportListDestination({
      airportCode: "",
      cityCode: destination ? destination.code : search,
      page: 1,
      limit: 10
    });
  }
  get isLoadingAirport() {
    return CargoController.isLoadingAirport;
  }
  get optionAirport() {
    return CargoController.airportDataDestination.data.map(airport => ({
      ...airport,
      airportName: `${airport.airportCode} - ${airport.airportName}`
    }));
  }
  onChangeAirport() {
    this.filterData.airport = this.form.airport.airportCode || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  statusGoodTaxOptions = [
    {
      name: "Pending",
      value: "pending"
    },
    {
      name: "Active",
      value: "active"
    },
    {
      name: "Expired",
      value: "inactive"
    }
  ];
  onChangeStatusGoodTaxValue() {
    this.filterData.statusGoodTax = this.form.statusGoodTax || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  // booking source
  bookingSourceOpened = false;
  selectedBookingSource = "";
  get bookingSourceOptions() {
    return this.bookingSourceList;
  }

  onSelectBookingSource(type: any) {
    if (this.filterData.bookingSource === type.value) {
      this.filterData.bookingSource = { name: "", value: "" };
    } else {
      this.filterData.bookingSource = type;
    }
    this.selectedBookingSource = type.name;
    this.bookingSourceOpened = false;
    this.onChange();
  }

  // applied to
  appliedToOpened = false;
  appliedToSource = "";
  get appliedToOptions() {
    return this.appliedToList;
  }

  onSelectAppliedTo(type: any) {
    if (this.filterData.appliedTo === type.value) {
      this.filterData.appliedTo = { name: "", value: "" };
    } else {
      this.filterData.appliedTo = type;
    }
    this.appliedToSource = type.name;
    this.appliedToOpened = false;
    this.onChange();
  }

  // shipment prefix
  shipmentIdOptions: ShipmentPrefix[] = [];
  async fetchShipmentId() {
    this.shipmentIdOptions = await BookingCommissionController.fetchListShipmentPrefix();
  }

  get shipmentPrefixOptions() {
    const listData = this.shipmentIdOptions.map((e: any) => {
      return {
        name: e.name,
        prefix: e.prefix
      };
    });

    return [{ name: "All", prefix: "" }, ...listData];
  }

  // commodity
  commodityValueSearch = "";
  fetchCommodity(search: string) {
    CommodityController.getCommodityList(
      new RequestListCommodity({
        search: search,
        commodityStatus: "active"
      })
    );
  }
  filterCommodity = debounce((search: string) => {
    this.commodityValueSearch = search;
    this.fetchCommodity(search);
  }, 250);
  get commodityOptions() {
    const data = CommodityController.commodities.data;
    if (this.commodityValueSearch) return data;
    return [
      {
        commodity_id: 0,
        commodity_name: "All",
        commodity_code: ""
      },
      ...data
    ];
  }
  get isLoadingCommodity() {
    return CommodityController.isLoading;
  }

  onChangeDestination() {
    this.filterData.destinationCode = this.form.destination.code || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  onChangeShipmentPrefix() {
    this.filterData.shipmentPrefix = this.form.shipmentPrefix.prefix || "";
    this.$emit("change", this.filterData);
    this.$emit("update:modelValue", this.filterData);
  }

  // partner name
  partnerNameOpened = false;
  selectedPartnerName = "";
  get partnerNameOptions() {
    return ClientController.clientPartnerData.map(e => ({
      name: e.name,
      value: e.code
    }));
  }
  onSelectPartnerName(items: any) {
    if (this.filterData.partnerName.value === items.value) {
      this.filterData.partnerName = { name: "", value: "" };
    } else {
      this.filterData.partnerName = items;
    }
    this.selectedPartnerName = items.name;
    this.partnerNameOpened = false;
    this.onChange();
  }

  // topup status
  topupStatusOpened = false;
  selectedTopupStatus = "";
  get topupStatusOptions() {
    return [
      { name: "Pending", value: "pending" },
      { name: "Verified", value: "verified" },
      { name: "Approved", value: "approved" },
      { name: "Verification Rejected", value: "verification_rejected" },
      { name: "Rejected", value: "rejected" }
    ];
  }
  onSelectTopupStatus(items: any) {
    if (this.filterData.topupStatus.value === items.value) {
      this.filterData.topupStatus = { name: "", value: "" };
    } else {
      this.filterData.topupStatus = items;
    }
    this.selectedTopupStatus = items.name;
    this.topupStatusOpened = false;
    this.onChange();
  }

  get topuspApprovalStatusOptions() {
    return [
      { name: "Verified", value: "verified" },
      { name: "Approved", value: "approved" },
      { name: "Rejected", value: "rejected" }
    ];
  }

  // payment status
  paymentStatusOpen = false;
  selectedPaymentStatus = "";

  onSelectPaymentStatus(items: any) {
    if (this.filterData.paymentStatus.value === items.value) {
      this.filterData.paymentStatus = { name: "", value: "" };
    } else {
      this.filterData.paymentStatus = items;
    }
    this.selectedPaymentStatus = items.name;
    this.paymentStatusOpen = false;
    if (
      this.isStatusPayment &&
      this.filterData.paymentStatus.value === "unpaid"
    ) {
      this.filterData.startDateRange = "";
      this.filterData.endDateRange = "";
    }
    this.onChange();
  }

  get paymentStatusOptions() {
    return [
      { name: "Kurang Bayar", value: "unpaid" },
      { name: "Sudah Lunas", value: "paid" }
    ];
  }

  //date range picker
  get isShowDateRange() {
    const paymentValue = this.filterData.paymentStatus.value === "paid";
    const isStatusPayment = this.isStatusPayment ? paymentValue : true;
    return this.isDateRange ? isStatusPayment : false;
  }
  setPeriode(value: Array<any>) {
    this.filterData.startDateRange = value[0];
    this.filterData.endDateRange = value[1];
    this.onChange();
  }

  // bank name
  bankNameOpened = false;
  selectedBankName = "";
  bankFromApi: any[] = [];
  async fetchBankList() {
    this.bankFromApi = await TopUpVerificationController.getListBank();
  }
  get bankNameOptions() {
    return this.bankFromApi.map((item: any) => {
      return {
        name: item,
        value: item
      };
    });
  }
  onSelectBankName(items: any) {
    if (this.filterData.bankName.value === items.value) {
      this.filterData.bankName = { name: "", value: "" };
    } else {
      this.filterData.bankName = items;
    }
    this.selectedBankName = items.name;
    this.bankNameOpened = false;
    this.onChange();
  }

  // verification topup by
  verificationTopupByOpened = false;
  selectedVerificationTopupBy = "";
  get verificationTopupByOptions() {
    return TopupApprovalController.actorVerifiedList.map(e => ({
      name: e.actorName,
      value: e.actorId
    }));
  }
  onSelectVerificationTopupBy(items: any) {
    if (this.filterData.verificationTopupBy.value === items.value) {
      this.filterData.verificationTopupBy = { name: "", value: "" };
    } else {
      this.filterData.verificationTopupBy = items;
    }
    this.selectedVerificationTopupBy = items.name;
    this.verificationTopupByOpened = false;
    this.onChange();
  }

  // product
  fetchProduct(search: string) {
    BookingController.getProductsDelivery({
      search: search,
      page: 1,
      limit: 99,
      status: "active"
    });
  }

  filterProduct = debounce((search: string) => {
    this.fetchProduct(search);
  }, 250);

  get shipmentProductOptions() {
    return [
      {
        id: 0,
        name: "All",
        value: ""
      },
      ...BookingController.productsDelivery.data.map((e: any) => ({
        id: e.id,
        name: e.name,
        value: e.name
      }))
    ];
  }
  get isLoadingProduct() {
    return BookingController.loadingProductsDelivery;
  }

  // messaging service configuration
  get messagingEventStatusOptions() {
    return EVENT_STATUS_OPTIONS;
  }

  onSelectMessagingEventStatus(items: any) {
    if (this.filterData.messagingEventStatus.value === items.value) {
      this.filterData.messagingEventStatus = { name: "", value: "" };
    } else {
      this.filterData.messagingEventStatus = items;
    }
    this.onChange();
  }
  messagingMessageStatusOptions = [
    { name: "Waiting", value: "waiting" },
    { name: "Active", value: "active" },
    { name: "Nearly Expired", value: "nearly-expired" },
    { name: "Expired", value: "expired" }
  ];
  onSelectMessagingMessageStatus(items: any) {
    if (this.filterData.messagingMessageStatus.value === items.value) {
      this.filterData.messagingMessageStatus = { name: "", value: "" };
    } else {
      this.filterData.messagingMessageStatus = items;
    }
    this.onChange();
  }
  //radio
  radioValue = "";
  onChangeRadioValue() {
    if (this.radioValue === "partner") {
      this.radioValue = "partner";
    }
    if (this.radioValue === "client") {
      this.radioValue = "client";
    }
  }

  get maxStartDatePeriode() {
    if (this.filterData.periodeStart === "" && this.filterData.periodeEnd) {
      return this.filterData.periodeEnd;
    }

    return this.$moment(this.filterData.periodeEnd).isSameOrAfter(
      this.filterData.periodeStart
    )
      ? this.filterData.periodeEnd
      : new Date();
  }

  get maxEndDatePeriode() {
    if (this.filterData.periodeStart === "") {
      return new Date();
    }
    return this.$moment(this.filterData.periodeStart).isAfter(
      this.filterData.periodeEnd
    )
      ? this.filterData.periodeStart
      : new Date();
  }

  // consol
  isOpenConsole = false;
  filterConsolidatorByCity(search: string) {
    return PartnerController.getConsolidatorsByCity({
      search: search,
      page: 1,
      limit: 10,
      cityCode: this.filterData.cityOriginCode,
      type: "console",
      status: ""
    });
  }
  get loadingConsoleData() {
    return PartnerController.loadingConsolidatorsByCity;
  }
  get consolidatorData() {
    return PartnerController.consolidatorsByCity.consolidatorByCityData.map(
      e => ({
        id: e.id,
        value: e.id,
        name: `${e.name}`
      })
    );
  }

  onChangeConsole(value: any) {
    this.filterData.console = value;
    this.onChange();
  }

  // phone receiver
  phoneReceiver = "";
  phoneCodeReceiver = "+62";
  phoneFlagReceiver = "indonesia";
  setPhoneReceiver(val: string) {
    this.phoneReceiver = val;
    if(!val && this.filterData.phoneReceiver) {
      this.filterData.phoneReceiver = val;
      this.$emit("change", this.filterData);
    }
  }

  setPhoneCodeReceiver(val: string) {
    this.phoneCodeReceiver = val;
  }

  setPhoneFlagReceiver(val: string) {
    this.phoneFlagReceiver = val;
  }

  onSearchPhoneReceiver() {
    this.filterData.phoneReceiver = `${this.phoneCodeReceiver.substring(1)}${
      this.phoneReceiver
    }`;
    this.$emit("change", this.filterData);
  }

  // phone sender
  phoneSender = "";
  phoneCodeSender = this.accountIsNonForeign ? "+62" : "+60";
  phoneFlagSender = this.accountIsNonForeign ? "indonesia" : "malaysia";
  setPhoneSender(val: string) {
    this.phoneSender = val;
    if(!val && this.filterData.phoneSender) {
      this.filterData.phoneSender = val;
      this.$emit("change", this.filterData);
    }
  }

  setPhoneCodeSender(val: string) {
    this.phoneCodeSender = val;
  }

  setPhoneFlagSender(val: string) {
    this.phoneFlagSender = val;
  }

  onSearchPhoneSender() {
    this.filterData.phoneSender = `${this.phoneCodeSender.substring(1)}${
      this.phoneSender
    }`;
    this.$emit("change", this.filterData);
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

 
  isParentSelected(index: number) {
    const statuses = this.nestedStatusOptions[index].children.map((status) => status.value.toUpperCase())

    return !statuses.map(status => this.filterData.nestedStatus.includes(status)).includes(false);
  }

  selectParentStatus(index: number) {
    const statuses = this.nestedStatusOptions[index].children.map((status) => status.value.toUpperCase())

    if (this.isParentSelected(index)) {
      statuses.forEach((status) => {
        this.filterData.nestedStatus = this.filterData.nestedStatus.filter((stat:string) => stat.toUpperCase() !== status)
      })
    } else {
      this.filterData.nestedStatus = [
        ...this.filterData.nestedStatus,
        ...statuses
      ]
    }

    this.$emit("change", this.filterData)
  }

  selectChildNestedStatus(status: string): void {
    if (this.filterData.nestedStatus.includes(status)) {
      this.filterData.nestedStatus = this.filterData.nestedStatus.filter((stat: string) => stat.toUpperCase() !== status.toUpperCase());
    } else {
      this.filterData.nestedStatus = [
        ...this.filterData.nestedStatus,
        status
      ]
    }

    this.$emit("change", this.filterData);
  }

  get isAccountCountryMY() {
    return AccountController.accountData.account_type_detail.countryCode?.toLowerCase() === 'my';
  }

  get isInternalAccount() {
    return AccountController.accountData.isInternalAccount;
  }
}
</script>
<style scoped>
.advanced-filter ::v-deep(.select) {
  padding: 0 5px;
}
.advanced-filter ::v-deep(.custom-select .select) {
  padding: 8px 12px;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar) {
  background: transparent;
  width: 4px;
  left: -10px;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-track) {
  background: transparent;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-thumb) {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.advanced-filter ::v-deep(.select::-webkit-scrollbar-corner) {
  background-color: transparent;
}
.city-exclude-radio ::v-deep(.p-radiobutton .p-radiobutton-box.p-highlight) {
  border-color: #b82025;
  background: #fff;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton
    .p-radiobutton-box:not(.p-disabled):not(.p-highlight):hover) {
  border-color: #b82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton-box.p-highlight .p-radiobutton-icon) {
  background: #b82025;
}
.city-exclude-radio
  ::v-deep(.p-radiobutton .p-radiobutton-box:not(.p-disabled).p-focus) {
  box-shadow: 0 0 0 0.2rem rgba(0, 0, 0, 0);
}
</style>

<style>
.picker {
  flex-direction: column;
}
.picker > div {
  @apply w-full;
}
.picker span > div {
  position: fixed !important;
  display: block !important;
  min-width: 0px !important;
  width: 410px !important;
  min-height: 0px !important;
  height: 450px !important;
  left: 20vw !important;
  top: 10vh !important;
}
.advanced-filter .p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.advanced-filter .p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.advanced-filter .p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
.arrow-red {
  -webkit-filter: invert(40%) grayscale(100%) brightness(40%) sepia(100%)
    hue-rotate(-50deg) saturate(400%) contrast(2);
  filter: grayscale(100%) brightness(40%) sepia(100%) hue-rotate(-50deg)
    saturate(600%) contrast(0.8);
}
</style>