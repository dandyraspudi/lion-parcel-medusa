<template>
  <div class="flex justify-between items-end">
    <slot name="top-left-table" />
    <div class="flex items-center">
      <Search
        v-if="isQuickSearch"
        class="w-48"
        :onInput="onSearch"
        :onClear="clearSearch"
        :value="searchValue"
        :placeholder="$t('Cari')"
      />
      <Select
        v-if="isSorting"
        class="w-32"
        :placeholder="$t('Urutkan')"
        :options="sortingOptions"
        @select="onSelectSorting"
        :selectedItem="selectedSorting"
        isCustomWidth
      />
    </div>
  </div>
  <div
    v-if="searchValue && filteredDataBySearch.length && isShowPagination"
    class="text-14px self-center pt-4"
  >
    {{ $t("Menampilkan") }}
    <span class="font-semibold">{{ renderedList.length }}</span>
    {{ $t("data dari total") }}
    <span class="font-semibold">{{ filteredDataBySearch.length }}</span>
    {{ $t("untuk") }}
    <span class="font-semibold">“{{ searchValue }}”</span>
  </div>
  <template
    v-if="(!renderedList.length || errorCause) && !loading && isShowPagination"
  >
    <table
      v-if="!renderedList.length && isHeaderEmptyActive.length"
      class="w-full"
    >
      <thead>
        <tr>
          <th
            v-for="(column, index) in isHeaderEmptyActive"
            :key="index"
            :id="`${replaceWhiteSpaces(column.name)}-${index}`"
            :style="
              `${isStickyHeader && 'position: sticky; top: 0;'} ${
                isRightFreeze &&
                index >= firstRowHeader.length - totalColumnFreeze
                  ? 'position: sticky; ' +
                    styleCustomRightFreeze(index, firstRowHeader)
                  : ''
              }
                  ${isLeftFreeze &&
                    index < totalColumnFreeze &&
                    'position: sticky; left: 0;'}
                `
            "
            :class="
              `${zIndexHeader} ${
                column.styleHead
              } text-base font-semibold text-black-lp-200 ${
                isBorderOnHeadBgWhite ? 'border-t' : ''
              } ${
                column?.bgHeaderCell
                  ? 'bg-gray-lp-1900'
                  : bgHeader || 'bg-gray-lp-700'
              } px-4 pt-5 ${
                index === 0 && !isCheckBox ? 'rounded-tl-lg' : 'rounded-none'
              } ${
                index === firstRowHeader.length - 1
                  ? 'rounded-tr-lg'
                  : 'rounded-none'
              }`
            "
            :colspan="column.colSpan"
          >
            <div
              :class="
                `${headerTextColor ||
                  'text-black-lp-300'} flex flex-row justify-center`
              "
            >
              <template v-if="!column.hide">
                <div v-sanitize-html="column.name" />
                <div
                  v-if="column.vtooltipHeader || column.onClickHeader"
                  class="cursor-pointer ml-2 text-12px text-black-lp-300"
                  @click="
                    (event) => {
                      if (!!column.onClickHeader) {
                        column.onClickHeader(column, index);
                      }
                      event.stopPropagation();
                    }
                  "
                  v-tooltip.top="
                    column.vtooltipHeader &&
                      column.vtooltipHeader(column, index)
                  "
                >
                  <Icons
                    :name="column.icon || iconNameHeader"
                    :class="
                      `w-5 ${
                        toolTipHeaderStatus === column.name
                          ? 'text-red-lp-100'
                          : (column?.disableIconHeader &&
                              !!column?.disableIconHeader(column)) ||
                            !headerTextColor
                          ? 'text-gray-lp-600'
                          : headerTextColor
                      }`
                    "
                  />
                </div>
                <div v-else-if="column.tooltipHeader" class="ml-2 relative">
                  <img
                    @mouseenter="toggleTooltipHeader($event, column.name)"
                    @mouseleave="toggleTooltipHeader($event, column.name)"
                    alt=""
                    :src="
                      toolTipHeaderStatus === column.name
                        ? require('@/app/ui/assets/svg/info-red.svg')
                        : require('@/app/ui/assets/svg/info.svg')
                    "
                  />
                  <OverlayPanel
                    v-if="column.tooltipHeader"
                    :ref="`opHeader${column.name}`"
                    appendTo="body"
                  >
                    <div
                      class="w-56"
                      v-sanitize-html="column.tooltipHeader()"
                    ></div>
                  </OverlayPanel>
                </div>
              </template>
            </div>
          </th>
        </tr>
      </thead>
    </table>
    <EmptyState
      v-if="!renderedList.length && isEmpty && !loading && !isFilter"
      :icon="iconEmpty"
      :customHeaderMessage="emptyHeaderMessage"
      :customMessage="emptyMessage"
    />
    <ErrorMessage
      v-else-if="pagination.page === 1 && searchValue === ''"
      :errorType="errorCause || 'notfound'"
      :onTryAgain="isShowTryAgainBtn ? onTryAgain : ''"
    />
    <ErrorMessage
      v-if="
        searchValue &&
          filteredDataBySearch.length === 0 &&
          pagination.page === 1
      "
      class="mb-4"
      :error-message="
        $t(`Maaf, data yang Anda cari tidak ditemukan.`, { searchValue })
      "
      :error-title="$t('Data tidak ditemukan')"
      error-image="data-not-found"
    />
    <ErrorMessage
      v-if="pagination.page !== 1"
      :errorType="errorCause || 'lastPage'"
      :onTryAgain="isShowTryAgainBtn ? onTryAgain : ''"
    />
    <div
      v-if="pagination.page > 1"
      :class="customClassPagination && hiddenPagination"
    >
      <Pagination
        :onNext="nextPage"
        :onPrevious="prevPage"
        :page="pagination.page"
        :isButtonNext="renderedList.length >= pagination.limit"
        :totalData="renderedList.length"
        :toPage="toPage"
        :isShowCaption="isShowCaptionPagination"
        :paginationWidth="paginationWidth"
      />
    </div>
  </template>
  <div
    v-else
    :class="
      `${borderTop && 'border-t'} ${borderBottom &&
        'border-b'} ${!isStickyHeader &&
        'overflow-y-auto'} border-gray-lp-200 relative ${!isNoPaddingBottom &&
        'pb-18'}`
    "
  >
    <div
      id="table-parent"
      class="overflow-auto flex flex-col table-freeze cursor-pointer"
      :style="
        `width: ${
          (isLeftFreeze || isRightFreeze) && !isPinnedScrollBottom
            ? 100 - totalPercentFreeze * totalColumnFreeze
            : 100
        }%;
        ${(isLeftFreeze || isRightFreeze) &&
          isPinnedScrollBottom &&
          `max-height: calc(calc(100vh / var(--viewport-scale)) - ${
            !isTabList ? pinnedSubstractHeight : '295px'
          });`}`
      "
      :class="
        `${isPinnedScrollBottom &&
          ((isRightFreeze && 'pinned-scroll-r-freeze') ||
            (isLeftFreeze && 'pinned-scroll-l-freeze'))}`
      "
      @scroll.passive="onScrollTableParent"
    >
      <div
        v-if="isCheckBox && isDownloadCheckBox && selectedCheckbox.length > 0"
      >
        <div class="flex flex-row gap-4 mt-6" v-if="!customContentHeadCheckbox">
          <p class="text-black-lp-300">
            {{ selectedCheckbox.length }} Row{{
              selectedCheckbox.length > 1 ? "s" : ""
            }}
            Selected
          </p>
          <span
            @click="onClearCheckbox"
            class="text-red-lp-300 font-semibold cursor-pointer"
            >Clear</span
          >
          <div
            @click="onDownloadResi"
            class="flex flex-row gap-2 cursor-pointer"
          >
            <img
              :src="require('@/app/ui/assets/svg/download.svg')"
              alt="download"
              class="w-5 max-w-none"
            />
            <span class="text-red-lp-300 font-semibold">Download Resi</span>
          </div>
          <div
            @click="onDownloadForm"
            class="flex flex-row gap-2 cursor-pointer"
          >
            <img
              :src="require('@/app/ui/assets/svg/download.svg')"
              alt="download"
              class="w-5 max-w-none"
            />
            <span class="text-red-lp-300 font-semibold">Download Form</span>
          </div>
        </div>
      </div>
      <slot name="contentHeadCheckbox"></slot>
      <table
        id="table-key"
        :class="
          `${
            isCheckBox && marginTopCheckbox ? 'mt-6' : isSpaceTop ? 'mt-4 lg:mt-6 xl:mt-8' : ''
          } w-full ${(isLeftFreeze || isRightFreeze) &&
            'table-fixed'} ${isSpaceBottom && 'mb-24'}`
        "
        :style="
          `${((isLeftFreeze || isRightFreeze) &&
            isPinnedScrollBottom &&
            `border-collapse: separate; border-spacing: 0;`) ||
            ''}`
        "
        aria-describedby="data-table-genesis"
      >
        <thead>
          <tr v-if="firstRowHeader.length">
            <th
              :class="
                `${zIndexHeader} w-12 font-semibold ${bgHeader ||
                  'bg-gray-lp-700'} text-12px xxl:text-14px px-4 py-2 lg:py-3 xl:py-4 rounded-tl-lg`
              "
              v-if="isCheckBox"
              id="header-checkboxes"
              :style="`${isStickyHeader && 'position: sticky; top: 0;'}`"
            >
              <Checkbox
                name="check-table-all"
                v-model="isSelectAll"
                @click="onSelectAll"
                :binary="true"
                :disabled="!filteredCheckboxLength > 0 || loading"
              />
              {{ emitSelectedCheckbox }}
            </th>
            <th
              v-for="(column, index) in firstRowHeader"
              :key="index"
              :id="`${replaceWhiteSpaces(column.name)}-${index}`"
              :style="
                `${isStickyHeader && 'position: sticky; top: 0;'} ${
                  isRightFreeze &&
                  index >= firstRowHeader.length - totalColumnFreeze
                    ? 'position: sticky; ' +
                      styleCustomRightFreeze(index, firstRowHeader)
                    : ''
                }
                    ${isLeftFreeze &&
                      index < totalColumnFreeze &&
                      'position: sticky; left: 0;'}
                  `
              "
              :class="
                `${zIndexHeader} ${
                  column.styleHead
                } text-base font-semibold text-black-lp-200 ${
                  isBorderOnHeadBgWhite ? 'border-t' : ''
                } ${
                  column?.bgHeaderCell
                    ? 'bg-gray-lp-1900'
                    : bgHeader || 'bg-gray-lp-700'
                } ${compactDesign ? 'px-3' : 'px-4'} pt-5 ${
                  index === 0 && !isCheckBox ? 'rounded-tl-lg' : 'rounded-none'
                } ${
                  index === firstRowHeader.length - 1
                    ? 'rounded-tr-lg'
                    : 'rounded-none'
                }`
              "
              :colspan="column.colSpan"
            >
              <div
                :class="
                  `${headerTextColor ||
                    'text-black-lp-300'} flex flex-row ${firstRowHeaderAlignment}`
                "
              >
                <template v-if="!column.hide">
                  <div v-sanitize-html="column.name" />
                  <div
                    v-if="column.vtooltipHeader || column.onClickHeader"
                    class="cursor-pointer ml-2 text-12px text-black-lp-300"
                    @click="
                      (event) => {
                        if (!!column.onClickHeader) {
                          column.onClickHeader(column, index);
                        }
                        event.stopPropagation();
                      }
                    "
                    v-tooltip.top="
                      column.vtooltipHeader &&
                        column.vtooltipHeader(column, index)
                    "
                  >
                    <Icons
                      :name="column.icon || iconNameHeader"
                      :class="
                        `w-5 ${
                          toolTipHeaderStatus === column.name
                            ? 'text-red-lp-100'
                            : (column?.disableIconHeader &&
                                !!column?.disableIconHeader(column)) ||
                              !headerTextColor
                            ? 'text-gray-lp-600'
                            : headerTextColor
                        }`
                      "
                    />
                  </div>
                  <div v-else-if="column.tooltipHeader" class="ml-2 relative">
                    <img
                      @mouseenter="toggleTooltipHeader($event, column.name)"
                      @mouseleave="toggleTooltipHeader($event, column.name)"
                      alt=""
                      :src="
                        toolTipHeaderStatus === column.name
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                    />
                    <OverlayPanel
                      v-if="column.tooltipHeader"
                      :ref="`opHeader${column.name}`"
                      appendTo="body"
                    >
                      <div
                        class="w-56"
                        v-sanitize-html="column.tooltipHeader()"
                      ></div>
                    </OverlayPanel>
                  </div>
                </template>
              </div>
            </th>
          </tr>
          <tr v-if="secondRowHeader.length">
            <th
              :class="
                `${zIndexHeader} w-12 font-semibold ${bgHeader ||
                  'bg-gray-lp-700'} text-12px xxl:text-14px px-4 py-2 lg:py-3 xl:py-4 ${roundedHeaderLeft || 'rounded-l-lg'}`
              "
              v-if="isCheckBox"
              id="header-checkboxes"
              :style="`${isStickyHeader && 'position: sticky; top: 0;'}`"
            >
              <Checkbox
                name="check-table-all"
                v-model="isSelectAll"
                @click="onSelectAll"
                :binary="true"
                :disabled="!filteredCheckboxLength > 0 || loading"
              />
              {{ emitSelectedCheckbox }}
            </th>
            <th
              v-for="(column, index) in secondRowHeader"
              :key="index"
              :id="`${replaceWhiteSpaces(column.name)}-${index}`"
              :style="
                `${isStickyHeader && 'position: sticky; top: 0;'} ${
                  isRightFreeze &&
                  index >= secondRowHeader.length - totalColumnFreeze
                    ? 'position: sticky; ' +
                      styleCustomRightFreeze(index, secondRowHeader)
                    : ''
                }
                    ${isLeftFreeze &&
                      index < totalColumnFreeze &&
                      'position: sticky; left: 0;'}
                  `
              "
              :class="
                `${zIndexHeader} ${
                  column.styleHead
                } text-base font-semibold text-black-lp-200 ${bgHeader ||
                  'bg-gray-lp-700'} px-4 pt-5`
              "
              :colspan="column.colSpan"
            >
              <div
                :class="
                  `${headerTextColor ||
                    'text-black-lp-300'} flex flex-row justify-center`
                "
              >
                <template v-if="!column.hide">
                  <div v-sanitize-html="column.name" />
                  <div
                    v-if="column.vtooltipHeader || column.onClickHeader"
                    class="cursor-pointer ml-2 text-12px text-black-lp-300"
                    @click="
                      (event) => {
                        if (!!column.onClickHeader) {
                          column.onClickHeader(column, index);
                        }
                        event.stopPropagation();
                      }
                    "
                    v-tooltip.top="
                      column.vtooltipHeader &&
                        column.vtooltipHeader(column, index)
                    "
                  >
                    <Icons
                      :name="column.icon || iconNameHeader"
                      :class="
                        `w-5 ${
                          toolTipHeaderStatus === column.name
                            ? 'text-red-lp-100'
                            : (column?.disableIconHeader &&
                                !!column?.disableIconHeader(column)) ||
                              !headerTextColor
                            ? 'text-gray-lp-600'
                            : headerTextColor
                        }`
                      "
                    />
                  </div>
                  <div v-else-if="column.tooltipHeader" class="ml-2 relative">
                    <img
                      @mouseenter="toggleTooltipHeader($event, column.name)"
                      @mouseleave="toggleTooltipHeader($event, column.name)"
                      alt=""
                      :src="
                        toolTipHeaderStatus === column.name
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                    />
                    <OverlayPanel
                      v-if="column.tooltipHeader"
                      :ref="`opHeader${column.name}`"
                      appendTo="body"
                    >
                      <div
                        class="w-56"
                        v-sanitize-html="column.tooltipHeader()"
                      ></div>
                    </OverlayPanel>
                  </div>
                </template>
              </div>
            </th>
          </tr>
          <tr>
            <th
              :class="
                `${zIndexHeader} w-12 font-semibold ${bgHeader ||
                  'bg-gray-lp-700'} text-12px xxl:text-14px px-4 py-2 lg:py-3 xl:py-4 rounded-l-lg`
              "
              v-if="isCheckBox"
              id="header-checkboxes"
              :style="`${isStickyHeader && 'position: sticky; top: 0px;'}`"
            >
              <Checkbox
                v-if="!isHideHeadCheckbox"
                name="check-table-all"
                v-model="isSelectAll"
                @click="onSelectAll"
                :binary="true"
                :disabled="!filteredCheckboxLength > 0 || loading"
              />
              {{ emitSelectedCheckbox }}
            </th>
            <th
              v-for="(column, index) in columns"
              :key="index"
              :id="`${replaceWhiteSpaces(column.name)}-${index}`"
              :style="
                `${
                  isStickyHeader
                    ? secondRowHeader.length
                      ? 'position: sticky; top: 63px;'
                      : 'position: sticky; top: 0px;'
                    : ''
                } ${
                  isRightFreeze && index >= columns.length - totalColumnFreeze
                    ? 'position: sticky; ' +
                      styleCustomRightFreeze(index, columns)
                    : ''
                }
                  ${isLeftFreeze &&
                    index < totalColumnFreeze &&
                    'position: sticky; left: 0;'}
                `
              "
              :class="
                `${zIndexHeader} ${
                  column.styleHead
                } text-base font-semibold text-black-lp-200 ${
                  isBorderOnHeadBgWhite ? 'border-b' : ''
                } ${bgHeader || 'bg-gray-lp-700'} ${
                  compactDesign ? 'px-3' : 'px-4'
                } ${customColumnPaddingVertical ? customColumnPaddingVertical :
                  secondRowHeader.length || compactDesign
                    ? 'py-2 lg:py-3 xl:py-4'
                    : 'py-3 lg:py-4 xl:py-5'
                } ${index === 0 && !isCheckBox && (roundedHeaderLeft || 'rounded-l-lg')} ${index ===
                  columns.length - 1 && (roundedHeaderRight || 'rounded-r-lg')} ${
                  !!column?.bgHeaderCell ? 'bg-gray-lp-1900' : ''
                }`
              "
            >
              <div
                :class="
                  `${headerTextColor || 'text-black-lp-300'} ${
                    column.styleHead
                  } flex flex-row w-full`
                "
              >
                <template v-if="!column.hide">
                  <div v-sanitize-html="column.name" />
                  <div
                    v-if="column.vtooltipHeader || column.onClickHeader"
                    class="cursor-pointer ml-2 text-12px text-black-lp-300"
                    @click="
                      (event) => {
                        if (!!column.onClickHeader) {
                          column.onClickHeader(column, index);
                        }
                        event.stopPropagation();
                      }
                    "
                    v-tooltip.top="
                      column.vtooltipHeader &&
                        column.vtooltipHeader(column, index)
                    "
                  >
                    <Icons
                      :name="column.icon || iconNameHeader"
                      :class="
                        `w-5 ${
                          toolTipHeaderStatus === column.name
                            ? 'text-red-lp-100'
                            : (column?.disableIconHeader &&
                                !!column?.disableIconHeader(column)) ||
                              !headerTextColor
                            ? `${
                                isBorderOnHeadBgWhite
                                  ? 'text-gray-lp-300'
                                  : 'text-gray-lp-600'
                              }`
                            : headerTextColor
                        }`
                      "
                    />
                  </div>
                  <div v-else-if="column.tooltipHeader" class="ml-2 relative">
                    <img
                      @mouseenter="toggleTooltipHeader($event, column.name)"
                      @mouseleave="toggleTooltipHeader($event, column.name)"
                      alt=""
                      :src="
                        toolTipHeaderStatus === column.name
                          ? require('@/app/ui/assets/svg/info-red.svg')
                          : require('@/app/ui/assets/svg/info.svg')
                      "
                    />
                    <OverlayPanel
                      v-if="column.tooltipHeader"
                      :ref="`opHeader${column.name}`"
                      appendTo="body"
                    >
                      <div
                        class="w-56"
                        v-sanitize-html="column.tooltipHeader()"
                      ></div>
                    </OverlayPanel>
                  </div>
                  <span
                    v-if="column.asterisk"
                    class="text-red-lp-300 font-normal pl-1"
                    >*</span
                  >
                </template>
              </div>
            </th>
          </tr>
        </thead>
        <tbody v-show="loadingMainTable">
          <template v-for="(item, index) in batchRender" :key="index">
            <tr
              @click="isDetailAble ? onClick(item) : () => {}"
              :class="
                `${
                  onHiglightData(index)
                    ? 'bg-aqua-lp-200'
                    : item[keyRowColor]
                    ? rowColor
                    : 'hover:bg-gray-lp-100'
                } ${isDetailAble && 'cursor-pointer'}`
              "
              @mouseenter="onHoverRow($event, index)"
              @mouseleave="onLeaveHoverRow($event, index)"
            >
              <OverlayPanel
                v-if="ableToHoverPerRow"
                :ref="`hoverRow${index}`"
                appendTo="body"
              >
                <div v-sanitize-html="hoverTemplate(item, index)"></div>
              </OverlayPanel>
              <td
                v-if="isCheckBox"
                @click="(event) => event.stopPropagation()"
                :class="
                  `w-12 relative px-4 py-3 lg:py-4 xl:py-5 text-12px xxl:text-14px ${
                    item?.isCargo
                      ? 'checkbox-gray'
                      : item?.isAlreadyRTC
                      ? 'checkbox-red-transparent'
                      : ''
                  } ${borderRowColor || 'border-gray-lp-400'} ${
                    index === renderedList.length - 1
                      ? 'border-t border-b'
                      : index !== 0 && 'border-t'
                  }`
                "
                :disabled="item?.isCargo"
              >
                <Checkbox
                  v-if="filteredCheckbox(item) && !customModelCheckbox"
                  :name="`check-table-row${index}`"
                  v-model="selectedCheckbox"
                  :value="item"
                />
                <div
                  v-else-if="customModelCheckbox"
                  class="relative"
                  @mouseenter="onHoverCustomCheckbox($event, index, item)"
                  @mouseleave="onLeaveHoverCustomCheckbox($event, index)"
                >
                  <div
                    v-if="onCheckCustomCheckbox(item) === 'grey'"
                    class="bg-gray-lp-600 rounded"
                    style="height:20px; width:20px;"
                  >
                    <Icons
                      name="check"
                      class="text-white"
                      style="width:18px;height:18px; padding-bottom: 2px; padding-left:2.5px;"
                    />
                  </div>
                  <div
                    v-if="onCheckCustomCheckbox(item) === 'yellow'"
                    class="rounded"
                    style="height:20px; width:20px; background-color: #FAB713;"
                  >
                    <Icons
                      name="clock-v2"
                      class="text-white"
                      style="width:18px;height:18px; padding-bottom:2px; padding-left:2.5px;"
                    />
                  </div>
                  <Checkbox
                    v-if="onCheckCustomCheckbox(item) === 'red'"
                    @change="onUpdateReadyToDelete(item)"
                    :name="`check-table-row${index}`"
                    v-model="item.isAlreadyRTC"
                    binary
                    :value="item"
                  />
                  <Checkbox
                    v-if="onCheckCustomCheckbox(item) === 'empty'"
                    @change="onUpdateReadyToCargo(item)"
                    :name="`check-table-row${index}`"
                    v-model="item.isAbleRTC"
                    binary
                    :value="item"
                  />
                  <OverlayPanel
                    v-if="
                      (customModelCheckbox && !item.isAbleRTC) ||
                        item.isCargo ||
                        item.isRtcProcess
                    "
                    :ref="`hoverCheckbox${index}`"
                    appendTo="body"
                    :class="
                      `custom-overlay-default custom-overlay-${
                        onCheckCustomCheckbox(item) != 'yellow'
                          ? 'grey'
                          : 'yellow'
                      }`
                    "
                  >
                    <div class="relative">
                      <div
                        class="arrow-left"
                        style="border: 1px solid #E0E0E0; border-right: none; border-bottom: none; left: -23px; top: 4px; width: 10px; height: 10px"
                      />
                      <p
                        class="font-montserrat text-12px text-center"
                        :class="
                          `${
                            onCheckCustomCheckbox(item) == 'yellow'
                              ? 'text-chocolate-lp-300'
                              : 'text-black-lp-300'
                          }`
                        "
                      >
                        {{ messageTooltipCargo(item) }}
                      </p>
                    </div>
                  </OverlayPanel>
                </div>
              </td>
              <td
                class="relative"
                v-for="(column, indexColumn) in columns"
                :key="indexColumn"
                :style="
                  `${
                    isRightFreeze &&
                    indexColumn >= columns.length - totalColumnFreeze
                      ? `position: sticky; background: ${
                          onHiglightData(index) ? '#EAFCFF' : 'white'
                        };` + styleCustomRightFreeze(indexColumn, columns)
                      : ''
                  }
                  ${isLeftFreeze &&
                    indexColumn < totalColumnFreeze &&
                    'position: sticky; left: 0; background: white'}
                `
                "
                :class="
                  `${column.styleCustom} ${
                    compactDesign ? 'px-3 py-2' : 'px-4 py-3 lg:py-4 xl:py-5'
                  } text-12px xxl:text-14px ${borderRowColor ||
                    'border-gray-lp-400'} ${
                    index === renderedList.length - 1
                      ? 'border-t border-b'
                      : index !== 0 && 'border-t'
                  } ${isLeftFreeze &&
                    indexColumn < totalColumnFreeze &&
                    'absolute left-0 bg-white flex items-center'}
                  ${column.advancedStyle && column.advancedStyle(item)} ${
                    column?.bgRowCell && column?.bgRowCell(item)
                      ? 'bg-gray-lp-1900'
                      : ''
                  }`
                "
              >
                <OverlayPanel
                  v-if="column.toolTip"
                  :ref="`op${column.name}${index}`"
                  appendTo="body"
                >
                  <div
                    style="word-wrap: break-word;"
                    v-sanitize-html="column.toolTip(item, index)"
                    class="whitespace-nowrap"
                  ></div>
                </OverlayPanel>
                <div v-if="column.key === 'input-cell'" class="flex flex-col">
                  <LpInput v-bind="column.render(item, index)" />
                </div>
                <div
                  v-else-if="
                    column.key !== 'download_column' &&
                      column.key !== 'download_column_button' &&
                      column.key !== 'actionable_column' &&
                      column.key !== 'button_column' &&
                      column.key !== 'double_button_column'
                  "
                  :class="`flex ${column.styleCustom} ${column.styleRender}`"
                >
                  <div class="flex items-center max-w-full">
                    <Icons
                      v-if="column.putIcon"
                      :name="column.putIcon(item).iconName"
                      :class="`pr-1 ${column.putIcon(item).style}`"
                    />
                    <div
                      @click="
                        (event) => {
                          if (
                            !!column?.onClickValue &&
                            !isDisableClickValue(column, item, index)
                          ) {
                            column?.onClickValue(
                              item,
                              index,
                              column?.columnKey
                            );
                          }
                          event.stopPropagation();
                        }
                      "
                      @mouseenter="
                        (event) => onHoverValue(event, column, item, index)
                      "
                      @mouseleave="
                        (event) => onHoverValue(event, column, item, index)
                      "
                      :class="
                        `${
                          isDisableClickValue(column, item, index)
                            ? 'cursor-not-allowed'
                            : !!column?.onClickValue &&
                              columnNameActive === column.name &&
                              isIndexActive === index
                            ? 'cursor-pointer'
                            : ''
                        } ${
                          !!column.isUnderline
                            ? 'hover:underline'
                            : 'no-underline'
                        } max-w-full`
                      "
                      :style="
                        !!column.isUnderline
                          ? 'text-decoration-color: #00875A;'
                          : ''
                      "
                      v-sanitize-html="
                        !!column.render && column.render(item, index)
                      "
                      v-tooltip.bottom="
                        column.vtooltip ? column.vtooltip(item) : ''
                      "
                    />
                    <div
                      v-if="column.toolTip && column.toolTip(item, index)"
                      class="ml-1 relative"
                    >
                      <img
                        v-if="!column.hideIconTooltip"
                        @mouseenter="toggleInfoPanel($event, column, index)"
                        @mouseleave="toggleInfoPanel($event, column, index)"
                        :src="
                          column.isEmbargo
                            ? require('@/app/ui/assets/svg/warning-red.svg')
                            : toolTipStatus[column.name] === index
                            ? require('@/app/ui/assets/svg/info-red.svg')
                            : require('@/app/ui/assets/svg/info.svg')
                        "
                        alt=""
                        class="w-20px max-w-none"
                      />
                    </div>
                  </div>
                </div>
                <div
                  v-else-if="column.key === 'download_column'"
                  :class="`flex flex-col ${column.styleCustom}`"
                >
                  <div
                    v-for="(list, index) in column.downloadList(item, index)"
                    :key="index"
                  >
                    <div v-show="list.fileName !== ''" class="flex flex-row">
                      <div class="overflow-ellipsis text-left">
                        {{ list.name }} :
                      </div>
                      <div
                        class="text-red-lp-100 underline ml-2 cursor-pointer"
                        @click="
                          (event) => {
                            download(list.url, list.fileName);
                            event.stopPropagation();
                          }
                        "
                      >
                        {{ list.fileName }}
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  v-else-if="column.key === 'download_column_button'"
                  :class="`flex flex-col ${column.styleCustom}`"
                >
                  <div
                    v-for="(list, index) in column.downloadList(item, index)"
                    :key="index"
                  >
                    <lp-button
                      :title="list.title"
                      :textColor="list.textColor"
                      :flat="list.flat"
                      :iconLeft="list.icon"
                      :outline="list.outline"
                      :dense="list.flat"
                      @click="
                        (event) => {
                          list.action();
                          event.stopPropagation();
                        }
                      "
                    />
                  </div>
                </div>
                <div
                  v-else-if="
                    column.key === 'actionable_column' &&
                      column.showButton(item, index)
                  "
                  :class="
                    `flex gap-x-3 ${column.styleCustom || 'items-center'}`
                  "
                >
                  <template v-if="groupAction || !!column?.onClickValue">
                    <div class="flex flex-row">
                      <div class="flex flex-col">
                        <div
                          v-if="!!column?.render"
                          v-sanitize-html="column?.render(item)"
                          @click="
                            (event) => {
                              column?.onClickValueCell?.(item, index);
                              event.stopPropagation();
                            }
                          "
                        />
                        <div
                          v-if="!!column?.customValue"
                          v-sanitize-html="column?.customValue(item)"
                          @click="
                            (event) => {
                              column?.clickCustomValue &&
                                column?.clickCustomValue(item, index);
                              event.stopPropagation();
                            }
                          "
                        />
                      </div>
                      <div
                        @click="
                          (event) => {
                            if (!isDisableClickValue(column, item, index)) {
                              if (!!column?.onClickValue) {
                                column?.onClickValue(item, index);
                              } else {
                                toggleMultiple(event, index, column?.columnKey);
                              }
                            }
                            event.stopPropagation();
                          }
                        "
                        v-tooltip.bottom="
                          column.vtooltip ? column.vtooltip(item) : ''
                        "
                        :class="
                          isDisableClickValue(column, item, index)
                            ? 'cursor-not-allowed'
                            : ''
                        "
                      >
                        <div
                          v-if="iconName || column.icon"
                          :class="[column.iconStyle || 'py-[1px]']"
                          v-tooltip.bottom="
                            column.iconTooltip ? column.iconTooltip(item) : ''
                          "
                        >
                          <Icons
                            :name="column.icon || iconName"
                            :class="
                              `w-5 text-${
                                isDisableClickValue(column, item, index)
                                  ? 'gray-lp-600'
                                  : column.iconColor || iconColor
                              }`
                            "
                          />
                        </div>
                        <button v-else class="focus:outline-none ">
                          <div
                            :class="
                              `py-1 px-4 bg-white rounded border ${borderRowColor ||
                                'border-gray-lp-400'} text-gray-lp-600`
                            "
                            style="box-shadow: 0 0 2px 0.5px #e0e0e0"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              fill="none"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fill="currentColor"
                                d="M6 10c0 .53-.21 1.04-.586 1.414C5.04 11.79 4.53 12 4 12c-.53 0-1.04-.21-1.414-.586C2.21 11.04 2 10.53 2 10c0-.53.21-1.04.586-1.414C2.96 8.21 3.47 8 4 8c.53 0 1.04.21 1.414.586C5.79 8.96 6 9.47 6 10zm6 0c0 .53-.21 1.04-.586 1.414C11.04 11.79 10.53 12 10 12c-.53 0-1.04-.21-1.414-.586C8.21 11.04 8 10.53 8 10c0-.53.21-1.04.586-1.414C8.96 8.21 9.47 8 10 8c.53 0 1.04.21 1.414.586C11.79 8.96 12 9.47 12 10zm4 2c.53 0 1.04-.21 1.414-.586C17.79 11.04 18 10.53 18 10c0-.53-.21-1.04-.586-1.414C17.04 8.21 16.53 8 16 8c-.53 0-1.04.21-1.414.586C14.21 8.96 14 9.47 14 10c0 .53.21 1.04.586 1.414.375.375.884.586 1.414.586z"
                              />
                            </svg>
                          </div>
                        </button>
                      </div>
                    </div>

                    <OverlayPanel
                      :ref="`op${index}`"
                      appendTo="body"
                      style="width: auto;"
                    >
                      <template
                        v-for="option in groupOptions(item, columnKey)"
                        :key="option.label"
                      >
                        <LpButton
                          @click="
                            (event) => {
                              option.clickFunction(item, index);
                              $refs[`op${index}`]?.hide();
                            }
                          "
                          class="w-52"
                          flat
                          dense
                          :iconLeft="option.icon"
                          :title="option.label"
                        />
                        <hr v-if="index < groupOptions(item).length - 1" />
                      </template>
                    </OverlayPanel>
                  </template>
                  <template
                    v-if="
                      deleteAction || renderedList[index]['customDeleteAction']
                    "
                  >
                    <lp-button
                      class="w-6"
                      icon="trash-red"
                      @mouseenter="toggleTooltip"
                      @mouseleave="toggleTooltip"
                      flat
                      dense
                      @click="
                        (event) => {
                          $emit('delete-item', item);
                          event.stopPropagation();
                        }
                      "
                    />
                    <OverlayPanel
                      ref="deleteOp"
                      appendTo="body"
                      style="width: auto;"
                    >
                      <div class="text-12px">
                        {{ deleteTooltip }}
                      </div>
                    </OverlayPanel>
                  </template>
                  <template v-if="customButtonAction">
                    <lp-button
                      v-if="dynamicCustomButtonAction"
                      v-bind="!!column.render && column.render(item)"
                      @click="
                        (event) => {
                          customButtonAction.clickFunction(item, index);
                          event.stopPropagation();
                        }
                      "
                    />
                    <lp-button
                      v-else
                      v-bind="customButtonAction"
                      @click="
                        (event) => {
                          customButtonAction.clickFunction(item, index);
                          event.stopPropagation();
                        }
                      "
                    />
                  </template>
                </div>
                <div
                  v-else-if="
                    column.key === 'actionable_column' &&
                      !column.showButton(item)
                  "
                  class="flex gap-x-4"
                >
                  -
                </div>
                <template v-else-if="column.key === 'button_column'">
                  <div
                    v-if="column.styleButton(item, index).chip"
                    v-sanitize-html="column.styleButton(item, index).chip"
                  />
                  <div v-else-if="column.styleButton(item, index)">
                    <lp-button
                      v-bind="column.styleButton(item, index)"
                      @click="
                        (event) => {
                          column
                            .styleButton(item, index)
                            .clickFunction(item, index);
                          column.styleButton(item, index).groupOptions &&
                            toggleButtonColumn(event, index, column?.name);
                          event.stopPropagation();
                        }
                      "
                      @mouseenter="
                        column.styleButton(item, index).toolTip &&
                          toggleTooltipButtonColumn($event, index)
                      "
                      @mouseleave="
                        column.styleButton(item, index).toolTip &&
                          toggleTooltipButtonColumn($event, index)
                      "
                    />
                    <div
                      v-if="!!column.styleButton(item, index).render"
                      v-sanitize-html="
                        column.styleButton(item, index).render(item)
                      "
                    ></div>
                  </div>
                  <OverlayPanel
                    v-if="column.styleButton(item, index).toolTip"
                    :ref="`opBtnColumn${index}`"
                    appendTo="body"
                    style="width: auto;"
                  >
                    <div class="text-12px">
                      {{ column.styleButton(item, index).toolTip }}
                    </div>
                  </OverlayPanel>
                  <OverlayPanel
                    v-if="column.styleButton(item, index).groupOptions"
                    :ref="`op${index}${column.name}`"
                    appendTo="body"
                    :class="
                      column.styleButton(item, index).groupOptionsClass || ''
                    "
                  >
                    <template
                      v-for="(option, groupIndex) in column.styleButton(
                        item,
                        index
                      ).groupOptions"
                      :key="option.label"
                    >
                      <LpButton
                        @click="
                          (event) => {
                            option.clickFunction(item, index);
                            $refs[`op${index}${column.name}`]?.hide();
                          }
                        "
                        :class="option.customClass || 'w-auto'"
                        flat
                        dense
                        :iconLeft="option.icon"
                        :title="option.label"
                        :iconV2="option.iconV2"
                        :iconV2Fill="option.iconV2Fill"
                        :iconColor="option.iconColor"
                        :textColor="option.textColor"
                        :sizeIcon="option.sizeIcon"
                        :iconGroupHoverColor="option.textColor"
                      />
                      <hr
                        v-if="
                          groupIndex <
                            column.styleButton(item, index).groupOptions
                              .length -
                              1
                        "
                      />
                    </template>
                  </OverlayPanel>
                </template>
                <template v-else-if="column.key === 'double_button_column'">
                  <div
                    v-if="column.styleButton(item, index).chip"
                    v-sanitize-html="column.styleButton(item, index).chip"
                  />
                  <div
                    v-else-if="column.styleButton(item, index)"
                    :class="
                      column.styleButtonTwo(item, index)
                        ? 'flex justify-between gap-x-2 items-center'
                        : ''
                    "
                  >
                    <lp-button
                      v-bind="column.styleButton(item, index)"
                      :class="
                        column.styleButtonTwo(item, index) ? 'flex-grow-0' : ''
                      "
                      @click="
                        (event) => {
                          column
                            .styleButton(item, index)
                            .clickFunction(item, index);
                          column.styleButton(item, index).groupOptions &&
                            toggleMultiple(event, index);
                          event.stopPropagation();
                        }
                      "
                      @mouseenter="
                        column.styleButton(item, index).toolTip &&
                          toggleTooltipButtonColumn($event, index)
                      "
                      @mouseleave="
                        column.styleButton(item, index).toolTip &&
                          toggleTooltipButtonColumn($event, index)
                      "
                    />
                    <lp-button
                      v-if="column.styleButtonTwo(item, index)"
                      v-bind="column.styleButtonTwo(item, index)"
                      :class="
                        column.styleButtonTwo(item, index) ? 'flex-grow-0' : ''
                      "
                      @click="
                        (event) => {
                          column
                            .styleButtonTwo(item, index)
                            .clickFunction(item, index);
                          column.styleButtonTwo(item, index).groupOptions &&
                            toggleMultiple(event, index);
                          event.stopPropagation();
                        }
                      "
                      @mouseenter="
                        column.styleButtonTwo(item, index).toolTip &&
                          toggleTooltipButtonTwoColumn($event, index)
                      "
                      @mouseleave="
                        column.styleButtonTwo(item, index).toolTip &&
                          toggleTooltipButtonTwoColumn($event, index)
                      "
                      :sizeIcon="column.styleButtonTwo(item, index).sizeIcon"
                    />
                    <div
                      v-if="!!column.styleButton(item, index).render"
                      v-sanitize-html="
                        column.styleButton(item, index).render(item)
                      "
                    ></div>
                  </div>
                  <OverlayPanel
                    v-if="column.styleButton(item, index).toolTip"
                    :ref="`opBtnColumn${index}`"
                    appendTo="body"
                    style="width: auto;"
                  >
                    <div class="text-12px">
                      {{ column.styleButton(item, index).toolTip }}
                    </div>
                  </OverlayPanel>
                  <OverlayPanel
                    v-if="column.styleButtonTwo(item, index).toolTip"
                    :ref="`opBtnTwoColumn${index}`"
                    appendTo="body"
                    :style="{
                      width: 'auto',
                      backgroundColor: column.styleButtonTwo(item, index).toolTipBackground,
                      color: column.styleButtonTwo(item, index).toolTipTextColor
                    }"
                  >
                    <div class="text-12px">
                      {{ column.styleButtonTwo(item, index).toolTip }}
                    </div>
                  </OverlayPanel>
                  <OverlayPanel
                    v-if="column.styleButton(item, index).groupOptions"
                    :ref="`op${index}`"
                    appendTo="body"
                    :class="
                      column.styleButton(item, index).groupOptionsClass || ''
                    "
                  >
                    <template
                      v-for="(option, groupIndex) in column.styleButton(
                        item,
                        index
                      ).groupOptions"
                      :key="option.label"
                    >
                      <LpButton
                        @click="
                          (event) => {
                            option.clickFunction(item, index);
                            $refs[`op${index}`]?.hide();
                          }
                        "
                        :class="option.customClass || 'w-auto'"
                        flat
                        dense
                        :iconLeft="option.icon"
                        :title="option.label"
                        :iconV2="option.iconV2"
                        :iconV2Fill="option.iconV2Fill"
                        :iconColor="option.iconColor"
                        :textColor="option.textColor"
                      />
                      <hr
                        v-if="
                          groupIndex <
                            column.styleButton(item, index).groupOptions
                              .length -
                              1
                        "
                      />
                    </template>
                  </OverlayPanel>
                  <OverlayPanel
                    v-if="column.styleButtonTwo(item, index).groupOptions"
                    :ref="`op${index}`"
                    appendTo="body"
                    :class="
                      column.styleButtonTwo(item, index).groupOptionsClass || ''
                    "
                  >
                    <template
                      v-for="(option, groupIndex) in column.styleButtonTwo(
                        item,
                        index
                      ).groupOptions"
                      :key="option.label"
                    >
                      <LpButton
                        @click="
                          (event) => {
                            option.clickFunction(item, index);
                            $refs[`op${index}`]?.hide();
                          }
                        "
                        :class="option.customClass || 'w-auto'"
                        flat
                        dense
                        :iconLeft="option.icon"
                        :title="option.label"
                        :iconV2="option.iconV2"
                        :iconV2Fill="option.iconV2Fill"
                        :iconColor="option.iconColor"
                        :textColor="option.textColor"
                      />
                      <hr
                        v-if="
                          groupIndex <
                            column.styleButtonTwo(item, index).groupOptions
                              .length -
                              1
                        "
                      />
                    </template>
                  </OverlayPanel>
                </template>
                <div
                  v-if="column.promoLabel && item.isPromo"
                  class="flex flex-row"
                >
                  <div
                    v-for="(promo, index) in column.promoLabel(item)?.promos"
                    :key="index"
                    class="flex"
                  >
                    <div
                      class="flex flex-row items-center bg-green-lp-700 text-white text-10px px-1 rounded-md mb-1"
                      @mouseenter="onOpenTooltipPromo($event, promo.id)"
                      @mouseleave="onOpenTooltipPromo($event, promo.id)"
                    >
                      <p>{{ promo.amount }}</p>
                      <Icons name="info" class="w-3 ml-1" />
                    </div>
                    <span
                      v-if="
                        index !== column.promoLabel(item)?.promos.length - 1 &&
                          column.promoLabel(item)?.promos.length > 1
                      "
                      class=" text-red-lp-300 text-16px bold mx-1"
                      >+</span
                    >
                    <OverlayPanel
                      :ref="`infoPromo${promo.id}`"
                      appendTo="body"
                      class="text-center"
                      style="width: 200px"
                    >
                      <p class="text-12px">{{ promo.desc }}</p>
                    </OverlayPanel>
                  </div>
                </div>
              </td>
            </tr>
            <tr v-if="item.expand">
              <td :colspan="columns.length" class="z-0">
                <slot name="expand-row" :item="item" :index="index" />
              </td>
            </tr>
          </template>
          <tr v-if="infiniteScroll && data" id="infinite-table-row">
            <td></td>
          </tr>
        </tbody>
        <tbody v-show="loading">
          <tr v-for="index in 5" :key="index" class="cursor-wait">
            <td
              v-for="indexColumn in columns.length"
              :key="indexColumn"
              :class="
                `px-4 py-6 xl:py-6 text-12px xxl:text-14px border-b ${borderRowColor ||
                  'border-gray-lp-400'}`
              "
            >
              <Skeleton height="1.3rem" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div
    v-if="
      showRightShadow && !isWFull && !errorCause && !renderedList.length === 0
    "
    class="table-freeze-zero-shadow"
    :style="`height: calc(100% - ${shadowYStart}px); top: ${shadowYStart}px;`"
  />
  <div
    v-if="
      !loading &&
        data.length &&
        !hidePagination &&
        !errorCause &&
        isShowPagination
    "
    :class="customClassPagination"
  >
    <Pagination
      v-if="paginationStyle === 'v1'"
      :onNext="nextPage"
      :onPrevious="prevPage"
      :page="pagination.page"
      :isButtonNext="renderedList.length >= pagination.limit"
      :totalData="renderedList.length"
      :toPage="toPage"
      :isShowCaption="isShowCaptionPagination"
      :paginationWidth="paginationWidth"
      :pagination-style="paginationStyle"
      :isThereIsBottonWidget="isThereIsBottonWidget"
    />
    <Pagination
      v-else-if="paginationStyle === 'v2' && filteredDataBySearch.length > 0"
      :onNext="nextPage"
      :onPrevious="prevPage"
      :page="pagination.page"
      :totalData="filteredDataBySearch.length"
      :first="firstOfTable"
      :last="lastOfTable"
      :availablePage="availablePage"
      :toPage="toDirectPage"
      :paginationWidth="paginationWidth"
      :pagination-style="paginationStyle"
    />
    <PaginationV3
      v-else-if="paginationStyle === 'v3' && filteredDataBySearch.length > 0"
      v-model:pagination="pagination"
      @set-page="toPageV3"
      :renderedData="data.length"
      :paginationWidth="paginationWidth"
      :paginationPaddingVertical="paginationV3PaddingVertical"
    />
  </div>
</template>

<script lang="ts">
import { PropType } from "vue";
import { Options, Vue, prop } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import OverlayPanel from "primevue/overlaypanel";
import Checkbox from "primevue/checkbox";
import debounce from "lodash/debounce";
import {
  downloadFile,
  replaceWhiteSpaces
} from "@/app/infrastructures/misc/Utils";
import Select from "@/app/ui/components/custom-dropdown/index.vue";
import PaginationV3 from "@/app/ui/components/pagination-v3/index.vue";
import { Pagination } from "@/domain/entities/Pagination";
import InputText from "primevue/inputtext";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";

class Props {
  isShowTryAgainBtn = prop<boolean>({
    default: false,
    type: Boolean
  });
  columns = prop<Array<any>>({
    default: [],
    type: Array
  });
  data = prop<Array<any>>({
    default: [],
    type: Array
  });
  onClick = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  isDetailAble = prop<boolean>({
    default: false,
    type: Boolean
  });
  loading = prop<boolean>({
    default: false,
    type: Boolean
  });
  borderTop = prop<boolean>({
    default: true,
    type: Boolean
  });
  borderBottom = prop<boolean>({
    default: true,
    type: Boolean
  });
  autoHeight = prop<boolean>({
    default: false,
    type: Boolean
  });
  pagination = prop<Pagination>({
    default: () => {
      return new Pagination(1, 10, 0);
    },
    type: Object
  });
  isShowCaptionPagination = prop<boolean>({
    default: true,
    type: Boolean
  });
  freezeColumn = prop<number>({
    default: 1,
    type: Number
  });
  totalPercentFreeze = prop<number>({
    default: 12,
    type: Number
  });
  totalColumnFreeze = prop<number>({
    default: 0,
    type: Number
  });
  isLeftFreeze = prop<boolean>({
    default: false,
    type: Boolean
  });
  isRightFreeze = prop<boolean>({
    default: true,
    type: Boolean
  });
  groupAction = prop<boolean>({
    default: false,
    type: Boolean
  });
  groupOptions = prop<Function>({
    default: Function as PropType<() => void>,
    type: Function
  });
  deleteAction = prop<boolean>({
    type: Boolean,
    default: false
  });
  customDeleteAction = prop<string>({
    type: String,
    default: ""
  });
  deleteTooltip = prop<string>({
    type: String,
    default: "Hapus"
  });
  bgHeader = prop<string>({
    type: String,
    default: ""
  });
  iconNameHeader = prop<string>({
    type: String,
    default: "info"
  });
  borderRowColor = prop<string>({
    type: String,
    default: ""
  });
  headerTextColor = prop<string>({
    type: String,
    default: ""
  });
  // button action
  iconName = prop<string>({
    default: "",
    type: String
  });
  iconColor = prop<string>({
    default: "gray-lp-600",
    type: String
  });
  zIndexHeader = prop<string>({
    default: "z-10",
    type: String
  });
  roundedHeaderLeft = prop<string>({
    default: "",
    type: String
  });
  roundedHeaderRight = prop<string>({
    default: "",
    type: String
  });
  customButtonAction = prop<any>({
    required: false
  });
  dynamicCustomButtonAction = prop<any>({
    required: false
  });
  hidePagination = prop<boolean>({
    default: false,
    type: Boolean
  });
  isShowPagination = prop<boolean>({
    default: true,
    type: Boolean
  });
  customClassPagination = prop<string>({
    type: String,
    default: "absolute w-full bottom-0"
  });
  isHardPagination = prop<boolean>({
    type: Boolean,
    default: false
  });
  isSpaceBottom = prop<boolean>({
    type: Boolean,
    default: false
  });
  errorCause = prop<string>({
    default: "",
    type: String
  });
  showRightShadow = prop<boolean>({
    default: false,
    type: Boolean
  });
  onTryAgain = prop<Function>({
    type: Function,
    default: Function as PropType<() => void>
  });
  noResizeTableFreezeIndex = prop<string>({
    type: String,
    default: ""
  });
  shadowYStart = prop<string>({
    type: String,
    default: "142"
  });
  isCheckBox = prop<boolean>({
    type: Boolean,
    default: false
  });
  isDownloadCheckBox = prop<boolean>({
    type: Boolean,
    default: true
  });
  filterCheckBox = prop<Function>({
    type: Function,
    default: () => true
  });
  checkedData = prop<Array<any>>({
    type: Array,
    default: []
  });
  readyToProcess = prop<Array<any>>({
    type: Array,
    default: []
  });
  readyToDelete = prop<Array<any>>({
    type: Array,
    default: []
  });
  paginationWidth = prop<string>({
    default: "w-full",
    type: String
  });
  // pin scroll bottom
  isPinnedScrollBottom = prop<boolean>({
    default: true,
    type: Boolean
  });
  pinnedSubstractHeight = prop<string>({
    default: "225px",
    type: String
  });
  isNoPaddingBottom = prop<boolean>({
    default: false,
    type: Boolean
  });
  isQuickSearch = prop<boolean>({
    default: false,
    type: Boolean
  });
  isSorting = prop<boolean>({
    default: false,
    type: Boolean
  });
  paginationStyle = prop<string>({
    default: "v1",
    type: String
  });
  isStickyHeader = prop<boolean>({
    default: true,
    type: Boolean
  });
  infiniteScroll = prop<boolean>({
    default: false,
    type: Boolean
  });
  firstRowHeader = prop<Array<any>>({
    default: [],
    type: Array
  });
  secondRowHeader = prop<Array<any>>({
    default: [],
    type: Array
  });
  isEmpty = prop<boolean>({
    default: false,
    type: Boolean
  });
  isFilter = prop<boolean>({
    default: false,
    type: Boolean
  });
  isSpaceTop = prop<boolean>({
    default: true,
    type: Boolean
  });
  marginTopCheckbox = prop<boolean>({
    default: true,
    type: Boolean
  });
  ableToHoverPerRow = prop<boolean>({
    default: false,
    type: Boolean
  });
  hoverTemplate = prop<Function>({
    type: Function,
    default: () => true
  });
  isTabList = prop<boolean>({
    default: false,
    type: Boolean
  });
  emptyHeaderMessage = prop<string>({
    default: "",
    type: String
  });
  emptyMessage = prop<string>({
    default: "Oops.. Belum ada data yang dapat ditampilkan",
    type: String
  });
  isHideHeadCheckbox = prop<boolean>({
    default: false,
    type: Boolean
  });
  customContentHeadCheckbox = prop<boolean>({
    default: false,
    type: Boolean
  });
  customModelCheckbox = prop<boolean>({
    default: false,
    type: Boolean
  });
  highlightData = prop<Array<any>>({
    default: [],
    type: Array
  });
  isThereIsBottonWidget = prop<boolean>({
    default: false,
    type: Boolean
  });
  iconEmpty = prop<string>({
    default: "noData_empty",
    type: String
  });
  isGroupRow = prop<boolean>({
    default: false,
    required: false,
    type: Boolean
  });
  keyRowColor = prop<string>({
    default: "",
    type: String
  });
  rowColor = prop<string>({
    default: "",
    type: String
  });
  isBorderOnHeadBgWhite = prop<boolean>({
    default: false,
    type: Boolean
  });
  compactDesign = prop<boolean>({
    default: false,
    type: Boolean
  });
  isHeaderEmptyActive = prop<Array<any>>({
    default: [],
    type: Array
  });
  paginationV3PaddingVertical = prop<string>({
    default: "py-6",
    type: String
  });
  firstRowHeaderAlignment = prop<string>({
    default: "justify-center",
    type: String
  });
  customColumnPaddingVertical = prop<string>({
    default: "",
    type: String
  });
   hiddenPagination = prop<string>({
    default: "hidden",
    type: String
  });
}
@Options({
  inheritAttrs: false,
  components: {
    Skeleton,
    Tooltip,
    OverlayPanel,
    Checkbox,
    Select,
    PaginationV3,
    InputText
  },
  emits: [
    "request",
    "delete-item",
    "clearCheckbox",
    "downloadCheckbox",
    "update:checkedData",
    "update:readyToProcess",
    "update:readyToDelete"
  ],
  watch: {
    renderedList() {
      this.addItemsInBatches(this.renderedList);
    }
  }
})
export default class Table extends Vue.with(Props) {
  mounted() {
    this.setResponsiveTable();
    this.initInfiniteScroll();
  }

  //pagination logic
  requestNewData() {
    this.$emit("request");
    this.isSelectAll = false;
    this.selectedCheckbox = [];
  }
  nextPage() {
    if (this.isHardPagination) {
      if (this.pagination.page === this.availablePage) {
        return;
      }
    }
    this.pagination.page++;
    this.$nextTick(() => {
      this.scrollToTop();
    });
    this.requestNewData();
  }

  prevPage() {
    if (this.pagination.page === 1) {
      return;
    }
    this.pagination.page--;
    this.$nextTick(() => {
      this.scrollToTop();
    });
    this.requestNewData();
  }

  toPage(value: number) {
    this.pagination.page = Number(value);
    this.$nextTick(() => {
      this.scrollToTop();
    });
    this.requestNewData();
  }
  toPageV3(value: number) {
    if (value === this.pagination.page) {
      return;
    }
    this.pagination.page = value;
    this.$nextTick(() => {
      this.scrollToTop();
    });
    this.requestNewData();
  }
  toDirectPage(value: number) {
    this.pagination.page = value;
    this.$nextTick(() => {
      this.scrollToTop();
    });
  }
  scrollToTop() {
    const el = document.getElementById("table-parent");
    if (!el) {
      return;
    }
    el.scroll({
      top: 0
    });
  }

  togglePanel(event: any) {
    const refs: any = this.$refs;
    refs.op.toggle(event);
  }
  columnKey = "";
  toggleMultiple(event: any, index: number, columnKey: string) {
    const refs: any = this.$refs;
    refs[`op${index}`]?.toggle(event);
    this.columnKey = columnKey;
  }
  toggleButtonColumn(event: any, index: number, name: string) {
    const refs: any = this.$refs;
    refs[`op${index}${name}`]?.toggle(event);
  }
  toggleTooltip(event: any) {
    const refs: any = this.$refs;
    refs.deleteOp.toggle(event);
  }
  toggleTooltipButtonColumn(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`opBtnColumn${index}`].toggle(event);
  }
  toggleTooltipButtonTwoColumn(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`opBtnTwoColumn${index}`].toggle(event);
  }
  toolTipStatus: Array<any> = [];
  toggleInfoPanel(event: any, column: any, index: number) {
    const refs: any = this.$refs;
    this.toolTipStatus[column.name] =
      this.toolTipStatus[column.name] === index ? -1 : index;
    refs[`op${column.name}${index}`]?.toggle(event);
  }
  toolTipHeaderStatus = "";
  toggleTooltipHeader(event: any, columnName: string) {
    const refs: any = this.$refs;
    this.toolTipHeaderStatus =
      this.toolTipHeaderStatus === columnName ? "" : columnName;
    refs[`opHeader${columnName}`].toggle(event);
  }

  getSizeTable(): number {
    const elementFooter = document.querySelector("#table-key");
    return (elementFooter && elementFooter.getBoundingClientRect().width) || 0;
  }

  initialTableSize = 0;
  initialIsOverflow = false;
  isWFull = false;

  setResponsiveTable() {
    if (this.isRightFreeze || this.isLeftFreeze) {
      setInterval(() => {
        const tableParent = document.querySelector("#table-parent");
        if (this.initialTableSize === 0) {
          this.initialTableSize = (tableParent && tableParent.scrollWidth) || 0;
        }
        this.isWFull =
          (tableParent && this.initialTableSize <= tableParent.clientWidth) ||
          false;
      }, 100);
    }
  }

  get getWindowScreen(): number {
    return window.screen.width;
  }

  styleCustomLeftFreeze(index: number) {
    const width =
      this.isLeftFreeze &&
      index < this.totalColumnFreeze &&
      `width: ${this.totalPercentFreeze}%;`;
    const shadow =
      index === this.totalColumnFreeze - 1 &&
      `box-shadow: 3px 0 5px -2px #e0e0e0;`;
    const margin =
      this.totalColumnFreeze !== 1 &&
      `margin-left: ${this.totalPercentFreeze}%;`;

    return `${width} ${shadow} ${margin}`;
  }

  styleCustomRightFreeze(index: number, data: Array<any>) {
    const shadow =
      index === data.length - this.totalColumnFreeze &&
      `box-shadow: -3px 0 5px -2px #e0e0e0; margin-left: 8px;`;

    let offsetWidth = 0;
    let indexColumnId = "";
    let indexColumnElement = null;
    for (let i = index + 1; i < data.length; i++) {
      indexColumnId = replaceWhiteSpaces(`${data[i].name}-${i}`);
      indexColumnElement = document.getElementById(indexColumnId);
      if (indexColumnElement) {
        offsetWidth += indexColumnElement.offsetWidth;
      }
    }
    const stickyPosition = `right: ${offsetWidth}px;`;

    return `${stickyPosition} ${shadow}}`;
  }

  // checkbox
  isSelectAll = false;
  selectedCheckbox: any[] = [];
  get emitSelectedCheckbox() {
    const selected = this.selectedCheckbox;
    this.$emit("update:checkedData", selected);
    return "";
  }

  onUpdateReadyToCargo(item: any) {
    if (item.isAbleRTC) {
      this.readyToProcess.push(item);
    } else {
      const indexElm = this.readyToProcess.findIndex(
        (key: any) => item.bagId === key.bagId
      );
      this.readyToProcess.splice(indexElm, 1);
    }
    this.$emit("update:readyToProcess", this.readyToProcess);
  }

  onUpdateReadyToDelete(item: any) {
    if (!item.isAlreadyRTC) {
      this.readyToDelete.push(item);
    } else {
      const indexElm = this.readyToDelete.findIndex(
        (key: any) => item.bagId === key.bagId
      );
      this.readyToDelete.splice(indexElm, 1);
    }
    this.$emit("update:readyToDelete", this.readyToDelete);
  }

  onSelectAll() {
    this.selectAllDebounce(this.data);
  }

  selectAllDebounce = debounce((data: any) => {
    if (this.isSelectAll) {
      if (this.filterCheckBox) {
        this.selectedCheckbox = data.filter((item: any) =>
          this.filterCheckBox(item)
        );
      } else {
        this.selectedCheckbox = data;
      }
    } else {
      this.selectedCheckbox = [];
    }
  }, 500);

  onClearCheckbox() {
    this.selectedCheckbox = [];
    this.isSelectAll = false;
    this.$emit("clearCheckbox", this.selectedCheckbox);
  }
  onDownloadResi() {
    this.$emit("downloadResi", this.selectedCheckbox);
  }

  onDownloadForm() {
    this.$emit("downloadForm", this.selectedCheckbox);
  }
  // download file
  download(url: string, fileName: string) {
    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    downloadFile(url, newFileName, ".csv");
  }

  // scroll bottom
  scrollPosition = 0;
  onScrollTableParent(e: any) {
    if (e.target.scrollLeft === this.scrollPosition) {
      return;
    }
    this.scrollPosition = e.target.scrollLeft;
  }

  // filtered checkbox
  filteredCheckbox(item: any) {
    if (this.filterCheckBox) {
      return this.filterCheckBox(item);
    }
    return true;
  }

  // quick search
  searchValue = "";
  onSearch(val: string) {
    this.toDirectPage(1);
    this.searchValue = val;
  }
  clearSearch() {
    this.toDirectPage(1);
    this.searchValue = "";
    this.requestNewData();
  }

  // sorting
  get sortingOptions() {
    return [
      {
        value: "desc",
        name: this.$t("Terbaru")
      },
      {
        value: "asc",
        name: this.$t("Terlama")
      }
    ];
  }
  selectedSorting = {
    value: "",
    name: ""
  };
  onSelectSorting(val: any) {
    if (val.value === this.selectedSorting.value) {
      this.selectedSorting = {
        value: "",
        name: ""
      };
      return;
    }
    this.selectedSorting = val;
  }

  get groupNames() {
    let groupNames = this.prepareEenderedList.map((list) => list.group);
    groupNames = [...new Set(groupNames)];
    groupNames = groupNames.filter((g) => g);

    return groupNames;
  }

  get renderedList() {
    const tempList = [...this.prepareEenderedList];

    // move group row to last array
    if (this.isGroupRow) {
      this.groupNames.forEach((group) => {
        tempList.forEach(() => {
          tempList.push(
            tempList.splice(
              tempList.findIndex((list) => {
                return list.group.toLowerCase() == group.toLowerCase();
              }),
              1
            )[0]
          );
        });
      });
    }
    return tempList;
  }

  get prepareEenderedList() {
    if (this.isHardPagination) {
      return this.filteredDataBySearch.slice(
        this.pagination.limit * (this.pagination.page - 1),
        this.pagination.limit +
          this.pagination.limit * (this.pagination.page - 1)
      );
    }
    if (
      this.hidePagination ||
      (this.isQuickSearch && this.searchValue.length)
    ) {
      return this.filteredDataBySearch;
    }
    return this.data;
  }
  get filteredCheckboxLength() {
    return this.data.filter((item: any) => this.filteredCheckbox(item)).length;
  }
  get filteredDataBySearch() {
    const dataFiltered = this.data.filter((item: any) => {
      for (const idx in item) {
        if (Object.prototype.hasOwnProperty.call(item, idx)) {
          const data = item[idx];
          if (
            JSON.stringify(data !== undefined ? data : "")?.includes(
              this.searchValue
            )
          ) {
            return true;
          }
        }
      }
    });
    if (this.selectedSorting.value === "desc") {
      return dataFiltered.reverse();
    }
    return dataFiltered;
  }
  get availablePage() {
    return (
      ((this.filteredDataBySearch.length / this.pagination.limit) >> 0) +
      (this.filteredDataBySearch.length % this.pagination.limit > 0 ? 1 : 0)
    );
  }
  get firstOfTable() {
    return 1 + this.pagination.limit * (this.pagination.page - 1);
  }
  get lastOfTable() {
    return (
      this.renderedList.length +
      this.pagination.limit * (this.pagination.page - 1)
    );
  }

  replaceWhiteSpaces = replaceWhiteSpaces;

  // able click on value
  columnNameActive = "";
  isIndexActive = 0;
  onHoverValue(event: any, column: any, item: any, index: number) {
    this.columnNameActive = column.name;
    this.isIndexActive = index;
    if (column.hideIconTooltip && item.reasonFailed.length > 50)
      this.toggleInfoPanel(event, column, index);
  }
  isDisableClickValue(column: any, item: any, index: number) {
    return (
      !!column.disableButtonValue && !!column.disableButtonValue(item, index)
    );
  }

  async initInfiniteScroll() {
    if (this.infiniteScroll && this.data.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              this.data.length <
              this.pagination.page * this.pagination.limit
            ) {
              return;
            }
            this.pagination.page++;
            this.requestNewData();
          }
        });
      }, {});

      const element: any = document.querySelector("#infinite-table-row");
      observer.observe(element);
    }
  }

  // hover on row
  hoverRowIndex = -1;
  onHoverRow(event: any, index: number) {
    if (!this.ableToHoverPerRow) return;
    const refs: any = this.$refs;
    refs[`hoverRow${index}`]?.show(event);
    this.hoverRowIndex = index;
  }
  onLeaveHoverRow(event: any, index: number) {
    if (!this.ableToHoverPerRow) return;
    const refs: any = this.$refs;
    refs[`hoverRow${index}`]?.hide();
    this.hoverRowIndex = -1;
  }

  onHoverCustomCheckbox(event: any, index: number, item: any) {
    if (!this.customModelCheckbox) return;
    const refs: any = this.$refs;
    refs[`hoverCheckbox${index}`]?.show(event);
    this.messageTooltipCargo(item);
    this.hoverRowIndex = index;
  }

  onLeaveHoverCustomCheckbox(_: any, index: number) {
    if (!this.customModelCheckbox) return;
    const refs: any = this.$refs;
    refs[`hoverCheckbox${index}`]?.hide();
    this.hoverRowIndex = -1;
  }

  messageTooltipCargo(item: any) {
    if (item.isCargo) return "Telah mendapatkan No. kargo";
    if (item.isRtcProcess) return "Dalam proses Siap Dikargo/RTC";
    if (item.isAlreadyRTC) return "Telah Siap Dikargo";
    else if (!item.isAbleRTC) return "Pilih untuk proses ke Siap Dikargo";
  }

  onHiglightData(indexArr: number) {
    return this.highlightData.includes(indexArr);
  }

  get loadingMainTable() {
    return this.infiniteScroll ? true : !this.loading;
  }

  onCheckCustomCheckbox(item: any) {
    if (item?.isCargo) {
      return "grey";
    } else if (item?.isRtcProcess) {
      return "yellow";
    } else if (item?.isAlreadyRTC) {
      return "red";
    }
    return "empty";
  }

  refs: any = {};
  onOpenTooltipPromo(event: any, index: number) {
    const refs: any = this.$refs;
    refs[`infoPromo${index}`].toggle(event);
  }

  isHasGroupRow(group: string, index: number): boolean {
    const groupName = this.groupNames.find((g) => g === group);
    if (!groupName) return false;
    else {
      const idx = this.renderedList.findIndex(
        (list) => list.group === groupName
      );
      return idx === index;
    }
  }

  batchList: any[] = [];

  get batchThreshold() {
    return FlagsMedusa.config_table_v2_batch_threshold.getValue();
  }

  get batchSize() {
    return FlagsMedusa.config_table_v2_batch_size.getValue();
  }

  get batchRender() {
    if (
      this.batchThreshold &&
      this.renderedList.length <= this.batchThreshold
    ) {
      return this.renderedList;
    }
    return this.batchList;
  }

  addItemsInBatches = async (list: any[]) => {
    if (this.batchThreshold && list.length <= this.batchThreshold) return;
    this.batchList = [];
    const steps = Math.ceil(list.length / this.batchSize);
    for (let step = 0; step < steps; step++) {
      if (step) await new Promise((resolve) => setTimeout(resolve, 16));
      const batch = step * this.batchSize;
      this.batchList.push(...list.slice(batch, batch + this.batchSize));
    }
  };
}
</script>

<style scoped>
.table-freeze::-webkit-scrollbar {
  background: transparent;
  height: 10px;
  left: -10px;
}
.table-freeze::-webkit-scrollbar-track {
  background: #ebecf0;
  @apply rounded-lg;
}
.table-freeze::-webkit-scrollbar-thumb {
  width: 3px;
  background: #d4d5d8;
  @apply rounded-lg;
}
.table-freeze::-webkit-scrollbar-corner {
  background-color: transparent;
}
.table-freeze-zero-shadow {
  width: 1px;
  position: absolute;
  right: -8px;
  box-shadow: -10px 0px 10px 1px rgba(0, 0, 0, 0.4);
}
#table-parent ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
#table-parent ::v-deep(.p-focus) {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
#table-parent ::v-deep(.p-checkbox:hover) {
  border-color: #f9bdc8 !important;
}
#table-parent
  ::v-deep(.p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box:hover) {
  @apply border-red-lp-100;
}

#table-parent
  .checkbox-red-transparent
  ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #dc8f92 !important;
  border-color: #dc8f92 !important;
}
#table-parent .checkbox-red-transparent ::v-deep(.p-focus) {
  border-color: #dc8f92 !important;
}
#table-parent .checkbox-red-transparent ::v-deep(.p-checkbox:hover) {
  border-color: #dc8f92 !important;
}
#table-parent
  .checkbox-red-transparent
  ::v-deep(.p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box:hover) {
  background-color: #dc8f92;
}

#table-parent .checkbox-gray ::v-deep(.p-checkbox .p-checkbox-box.p-highlight) {
  background-color: #a7a8aa !important;
  border-color: #a7a8aa !important;
}
#table-parent .checkbox-gray ::v-deep(.p-focus) {
  border-color: #a7a8aa !important;
  box-shadow: 0 0 0 0.2rem #a7a8aa !important;
}
#table-parent .checkbox-gray ::v-deep(.p-checkbox:hover) {
  border-color: #a7a8aa !important;
}
#table-parent
  .checkbox-gray
  ::v-deep(.p-checkbox:not(.p-checkbox-disabled) .p-checkbox-box:hover) {
  background-color: #a7a8aa;
}

.lp-checkbox .pinned-scroll-r-freeze {
  width: 100%;
  display: flex;
  position: relative;
}
.pinned-scroll-l-freeze {
  width: 100%;
  margin-left: 0;
  display: flex;
  position: relative;
}
.border-vertical-separation:after {
  content: "";
  position: absolute;
  top: 25%;
  right: 0;
  border-right: 1px solid #e0e0e0;
  height: 50%;
}
.border-horizontal-separation:after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 5%;
  border-bottom: 1px solid #e0e0e0;
  width: 90%;
}
</style>
<style>
.custom-overlay-default {
  left: 312px !important;
  margin-top: -32px !important;
  margin-bottom: 0 !important;
}

.custom-overlay-default:after,
.custom-overlay-default:before {
  content: none;
}

.custom-overlay-default .p-overlaypanel-content {
  padding: 12px 16px 12px 16px !important;
}

.custom-overlay-grey {
  border: 1px solid #e0e0e0;
}

.custom-overlay-yellow {
  border: 1px solid #f09035;
  background-color: #fefae8;
}

.custom-overlay-yellow .arrow-left {
  background-color: #fefae8;
  border-top: 1px solid #f09035 !important;
  border-left: 1px solid #f09035 !important;
}
</style>
