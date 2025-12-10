<template>
  <div
    style="box-shadow: 0 0 15px 0 #e0e0e0;"
    :class="
      `${
        isCollapse
          ? 'hidden w-17'
          : 'absolute z-30 top-0 left-0 flex w-60 xxl:w-64'
      }
       bg-gray-lp-700 h-screen flex-col text-12px xxl:text-14px ${!this.isMobileMode ? 'md:flex md:relative' : ''}`
    "
    v-click-outside="clickOutside"
  >
    <div
      class="flex flex-row items-center border-b border-gray-lp-400 relative"
      :class="{
        'px-2 py-2 mt-2 justify-center': isCollapse,
        'px-4 py-4': !isCollapse
      }"
    >
      <img
        v-if="isCollapse"
        :src="
          require(`@/app/ui/assets/svg/logo${
            isSenderAccount ? '-lion' : ''
          }.svg`)
        "
        style="width: 27px"
        alt="logo"
      />
      <div
        v-if="isSenderAccount && !isCollapse && logoSource"
        class="flex flex-row justify-center items-center text-center py-3 px-6 logo-container"
      >
        <img
          :src="require(`@/app/ui/assets/svg/logo-sender.svg`)"
          class="w-auto h-6"
          alt="logo"
        />
      </div>
      <div
        v-else-if="dataProfile.account_type && !isCollapse && logoSource"
        class="flex flex-col relative w-full"
      >
        <img
          :src="require(`@/app/ui/assets/svg/logo-${logoSource}.svg`)"
          class="mr-2 w-40"
          alt="logo"
        />
        <div v-if="dataProfile.account_type === 'internal'" class="flex flex-row gap-x-1.5 absolute bottom-0 left-17">
          <span class="bg-red-lp-1700 px-1 py-0.5 text-white text-8px rounded-sm">Internal</span>
          <span 
            v-if="accountDivisionName" 
            class="bg-gray-lp-1400 px-1 py-0.5 font-semibold text-gray-lp-800 rounded-sm"
            :class="`${ getDivisionName.length > 20 ? 'text-7px' : 'text-8px' }`"
            >{{ getDivisionName }}</span>
        </div>
      </div>
      <button
        class="bg-red-lp-100 absolute z-10 rounded-full -bottom-3 -right-3.5 p-1.5 xxl:p-2 items-center focus:outline-none expand"
        @click="openCollapse"
      >
        <img
          src="@/app/ui/assets/svg/chevron-left-white.svg"
          class="duration-300 w-3"
          :class="{ collapse: isCollapse }"
          alt="left"
        />
      </button>
    </div>

     <div
      v-show="permissionToggleVersionSidebarEnabled"
      class="px-3 text-gray-lp-800 font-medium mt-4 whitespace-nowrap"
      style="font-size: 10px;"
    >
      Versi sebelumnya.
      <button class="outline-none text-red-lp-100" @click="moveSidebarToV2">
        Kembali ke versi terbaru
      </button>
    </div>

    <div v-if="isVisibleSaldo" class="flex-none pt-4 saldo-box">
      <div
        :class="
          `bg-white mx-2 rounded-md border border-gray-lp-400 ${
            isCollapse ? 'justify-center items-center' : 'py-2 px-4 xxl:py-4'
          } ${isHideBalanceDetail ? '' : 'cursor-pointer'}`
        "
        @click="gotoBalance"
      >
        <div
          v-show="!isCollapse"
          class="flex flex-row w-full text-12px mb-1"
          :class="{
            'justify-center': isCollapse,
            'justify-between': !isCollapse
          }"
        >
          <div class="flex w-full justify-between">
            <div class="text-gray-lp-500">{{ $t('profile.balanceAvailable') }}</div>
            <div class="flex items-center" v-if="level?.title && !accountIsForeign">
              <img :src="require(`@/app/ui/assets/svg/level/${level?.icon}.svg`)" class="w-4 h-auto" alt="level" />
              <div :class="`pl-1 text-12px font-bold text-${level?.color}`">
                {{ level?.title }}
              </div>
            </div>
          </div>
        </div>
        <div
          class="flex flex-row w-full text-lg items-center"
          :class="{
            'justify-center py-2': isCollapse
          }"
        >
          <img
            src="@/app/ui/assets/svg/cash.svg"
            class="w-6"
            :class="{ 'mr-2': !isCollapse }"
            alt="coin"
          />
          <Skeleton v-if="isLoadingBalance" height="1.2rem" width="100%" />
          <div
            v-if="
              !isCollapse &&
                dataProfile.account_type_detail &&
                !isLoadingBalance
            "
          >
            <div
              v-if="
                balanceData.walletBalance > dataProfile.limit_rule_min_balance
              "
              :class="
                `${
                  isSenderAccount ? 'text-red-lp-400' : 'text-black-lp-300'
                } text-12px xxl:text-16px font-semibold`
              "
            >
              {{ priceView }}
            </div>
            <div
              v-else
              :class="
                `${
                  !isSenderAccount ? 'text-red-lp-300' : 'text-red-lp-400'
                } text-12px xxl:text-16px font-semibold`
              "
            >
              {{ priceView }}
            </div>
          </div>
          <div
            v-if="dataProfile.account_type_detail !== null && !isSenderAccount"
            class="relative"
            v-show="
              isShowBalance
                ? balanceData.walletBalance <=
                  dataProfile.limit_rule_min_balance +
                    dataProfile.limit_rule_limit_border
                : false
            "
          >
            <img
              :src="
                balanceData.walletBalance <=
                  dataProfile.limit_rule_min_balance +
                    dataProfile.limit_rule_limit_border &&
                balanceData.walletBalance >= dataProfile.limit_rule_min_balance
                  ? require('@/app/ui/assets/svg/exclamation-circle-solid-yellow.svg')
                  : require('@/app/ui/assets/svg/exclamation-circle-solid.svg')
              "
              :class="`w-4 cursor-pointer ${isCollapse ? 'ml-0' : 'ml-2'}`"
              @mouseenter="openTooltip"
              @mouseleave="closeTooltip"
              alt="warning"
            />
            <Tooltip
              v-if="isOpenTooltip && dataProfile.account_type_detail !== null"
              :title="
                balanceData.walletBalance <=
                  dataProfile.limit_rule_min_balance +
                    dataProfile.limit_rule_limit_border &&
                balanceData.walletBalance >= dataProfile.limit_rule_min_balance
                  ? $t('Saldo Anda mendekati limit')
                  : balanceData.walletBalance <
                    dataProfile.limit_rule_min_balance
                  ? $t('Saldo Anda dibawah limit')
                  : $t('Saldo Anda mencapai limit')
              "
              :message="$t('Lakukan pengisian saldo sekarang juga. Pastikan saldo Anda tersedia sebelum melakukan aktivitas pengiriman.')"
              class="top-0"
              style="width: 300px; margin-left: 40px; margin-top: -22px"
            />
          </div>
        </div>
        <div
          v-if="isSenderAccount && !isCollapse"
          class="text-gray-lp-500 text-12px font-normal"
        >
          Poin: {{ displayBalancePoint }}
        </div>
      </div>
      <div
        v-if="isOcbcVisible && !isProgressiveCommissionAvailable"
        @click="toggleOcbcDialog(true)"
        class="mt-2 mx-2 bg-red-lp-100 rounded relative cursor-pointer shadow overflow-hidden"
      >
        <div class="flex flex-no-wrap justify-center">
          <div v-if="!isCollapse" class="text-white py-3 px-4">
            <div class="text-12px italic">
              Limit Pinjaman
            </div>
            <div
              class="text-12px xxl:text-16px font-semibold whitespace-no-wrap"
            >
              Rp 200.000.000
            </div>
          </div>
          <div v-if="!isCollapse" class="text-right flex pt-1">
            <img
              class="self-start"
              src="@/app/ui/assets/ocbc-illustration/ocbc-notification.svg"
              alt=""
            />
            <img
              class="self-end"
              src="@/app/ui/assets/ocbc-illustration/ocbc-illustration-1.svg"
              alt="ocbc"
            />
          </div>
          <div v-if="isCollapse" class="self-center py-2">
            <img
              src="@/app/ui/assets/ocbc-illustration/ocbc-notification.svg"
              alt=""
            />
          </div>
        </div>
      </div>
      <hr
        v-if="isOcbcVisible && isProgressiveCommissionAvailable"
        class="mt-4 mx-2 border-gray-lp-400"
      />
      <div
        v-if="isOcbcVisible && isProgressiveCommissionAvailable"
        @click="goToDetailBonusKomisi"
        class="mt-2 mx-2 bg-green-lp-400 rounded relative cursor-pointer shadow overflow-hidden"
      >
        <div
          :class="
            `flex flex-no-wrap ${
              isCollapse ? 'justify-center' : 'justify-start'
            }`
          "
        >
          <div v-if="!isCollapse" class="text-white py-3 px-2 w-11/12">
            <div class="text-12px font-bold text-yellow-lp-1000 mb-1">
              Bonus {{ currentBonus }}%
            </div>
            <div v-if="isNextKomisiAvaible">
              <div class="text-10px">
                Tambah pendapatan
              </div>
              <div class="text-10px font-bold whitespace-no-wrap flex flex-row">
                {{ calculateDifference.toString() }}
                <p class="font-normal px-1">untuk</p>
                Bonus {{ nextBonus.toString() }}%
              </div>
            </div>
            <div v-else class="text-10px">
              Selamat!
              <p>Anda telah mendapat bonus</p>
              <p>komisi tertinggi sebesar {{ currentBonus }}%.</p>
              Tetap semangat dalam bekerja!
            </div>
          </div>
          <div v-if="!isCollapse" class="text-right flex pt-1">
            <img
              class="self-end"
              src="@/app/ui/assets/images/progressive-commission/bonus-komisi-illustration.png"
              alt="bonus komisi"
            />
          </div>
          <div v-if="isCollapse" class="self-center">
            <img
              src="@/app/ui/assets/svg/Bonus-Komisi-Icon-Collapse.svg"
              alt=""
            />
          </div>
        </div>
      </div>
      <hr class="mt-4 mx-2 border-gray-lp-400" />
    </div>
    <div
      v-if="isVisibleCod"
      id="key-cod-income"
      class="flex-none items-start pt-4"
    >
      <div
        class="bg-white mx-2 rounded-md border border-gray-lp-400 cursor-pointer"
        :class="{
          'justify-center items-center': isCollapse,
          'p-4': !isCollapse
        }"
        @click="gotoCodIncome"
      >
        <div
          v-show="!isCollapse"
          class="flex flex-row w-full text-12px mb-1"
          :class="{
            'justify-center': isCollapse,
            'justify-between': !isCollapse
          }"
        >
          <div class="text-gray-lp-500">Penghasilan COD</div>
        </div>
        <div
          class="flex flex-row w-full text-lg items-center"
          :class="{
            'justify-center py-2': isCollapse
          }"
        >
          <img
            src="@/app/ui/assets/svg/cod-red.svg"
            class="w-6"
            :class="{ 'mr-2': !isCollapse }"
            alt="coin"
          />
          <Skeleton v-if="isLoadingBalance" height="1.2rem" width="100%" />
          <div
            v-if="
              !isCollapse &&
                dataProfile.account_type_detail &&
                !isLoadingBalance
            "
          >
            <div
              class="text-black-lp-300 text-12px xxl:text-16px font-semibold"
            >
              {{ codIncomePriceView }}
            </div>
          </div>
        </div>
      </div>
      <hr class="mt-4 mx-2 border-gray-lp-400" />
    </div>

    <div class="grow h-full overflow-auto">
      <div :key="indexRoutes" class="py-2 overflow-auto">
        <ul
          v-for="(item, index) in routes"
          :key="`main-menu-${index}`"
          :class="
            `text-gray-lp-300 font-normal ${item.meta.divide &&
              'border-t border-gray-lp-400 pt-2 mt-2'}`
          "
          :id="`main-menu-${index}`"
        >
          <li
            v-if="
              (!item.meta || !item.meta.hidden) &&
                !hideMenuForType(item.meta.hideFeatureFor)
            "
            :id="`menu-${index}`"
            :class="
              `${currentRoute.includes(item.meta?.maskedPath || item.path) &&
                !item.meta.children &&
                'text-red-lp-100 bg-gray-lp-200 font-medium'}${item.meta
                .children &&
                isOpen &&
                now === index &&
                'text-red-lp-100'} cursor-pointer flex flex-col w-full sidebar-item px-4`
            "
          >
            <div
              class="flex flex-row w-full py-2.5 xxl:py-3"
              :class="{
                'justify-center': isCollapse,
                'justify-between': !isCollapse
              }"
              @click="
                item.meta.children
                  ? openChildren(index, item.meta)
                  : toMenu(item.path, item.meta, item.meta.children)
              "
            >
              <div v-if="item.meta.icon === 'shopify'" class="flex flex-row items-center relative" 
                @mouseover="hoverSpesificIcon" 
                @mouseout="unHoverSpesificIcon"
              >
                <SidebarIcon
                  :name="item.meta.icon"
                  :spesific="item.meta.spesific"
                  :isSpesificActive="currentRoute.includes(item.path) && !item.meta.children"
                  :isSpesificHover="isHoverSpesificIcon"
                  :class="
                    `h-4 xxl:h-5 ${
                      currentRoute.includes(item.path) && !item.meta.children
                        ? 'text-red-lp-100'
                        : item.meta.children && isOpen && now === index
                        ? 'text-red-lp-100'
                        : 'text-gray-lp-600'
                    }  ${!isCollapse ? 'mr-2' : 'mr-0'}`
                  "
                />
                <div
                  v-show="isCollapse && item.count"
                  class="absolute text-green-lp-100 right-0 top-0"
                >
                  <Circle style="width: 10px" />
                </div>
                <span v-show="!isCollapse">
                  {{ $t(item.meta.name ? item.meta.name : "") }}
                </span>
              </div>

              <div v-else class="flex flex-row items-center relative">
                <SidebarIcon
                  :name="item.meta.icon"
                  :class="
                    `h-4 xxl:h-5 sidebar-icon ${
                      currentRoute.includes(item.meta?.maskedPath || item.path) && !item.meta.children
                        ? 'text-red-lp-100'
                        : item.meta.children && isOpen && now === index
                        ? 'text-red-lp-100'
                        : 'text-gray-lp-600'
                    }  ${!isCollapse ? 'mr-2' : 'mr-0'}`
                  "
                />
                <div
                  v-show="isCollapse && item.count"
                  class="absolute text-green-lp-100 right-0 top-0"
                >
                  <Circle style="width: 10px" />
                </div>
                <span v-show="!isCollapse">
                  {{ $t(item.meta.name ? item.meta.name : "") }}
                </span>
              </div>
              <div v-show="!isCollapse" class="flex flex-row items-center">
                <Pill
                  text="12"
                  v-show="item.count"
                  :class="item.meta.children ? '' : 'mr-5'"
                />
                <img
                  v-show="item.meta.children"
                  src="@/app/ui/assets/svg/chevron-right.svg"
                  :class="
                    `ml-2 w-5
                    ${isOpen && now === index ? 'active' : 'not-active'}`
                  "
                  alt="right"
                />
                <Pill
                  v-show="
                    totalSTTPaidUnread &&
                      item.name === 'stt-paid-unpaid' &&
                      currentRouteName !== 'stt-paid-unpaid'
                  "
                  :text="totalSTTPaidUnread.toString()"
                />
                <Pill
                  v-show="item.name === 'pusat-resolusi-v2'"
                  :text="pusatResolusiPillText"
                />
                <Pill v-show="item.name === 'booking-v2'" text="New" />
              </div>
            </div>

            <!-- Maximize -->
            <div
              v-show="isOpen && now === index && isCollapse === false"
              class="flex flex-row items-center justify-center"
            >
              <div class="flex flex-col w-full">
                <div class="text-gray-lp-300 w-full flex flex-col">
                  <template v-if="item.children.length">
                    <div v-for="child in item.children" :key="child.name">
                      <div
                        v-show="
                          checkRolePermission(child.meta.permission) &&
                            !hideMenuForType(child.meta.hideFeatureFor)
                        "
                        @click="
                          toMenu(
                            item.path + '/' + child.path,
                            child.meta,
                            child
                          )
                        "
                        :class="
                          `${currentRoute.includes(child.meta?.maskedPath || child.path) &&
                            'text-red-lp-100 bg-gray-lp-200 font-medium'} gap-1 py-2.5 xxl:py-3 px-2 cursor-pointer flex flex-row items-center justify-between sidebar-item`
                        "
                      >
                        <div class="flex flex-row items-center">
                          <SidebarIcon
                            :class="
                              `h-4 xxl:h-5 ${
                                currentRoute.includes(child.meta?.maskedPath || child.path)
                                  ? 'text-red-lp-100||'
                                  : 'text-gray-lp-600'
                              } sidebar-icon mr-2`
                            "
                            :name="child.meta.icon"
                          />
                          {{ $t(child.meta.customName ? child.meta.customName : child.meta.name ? child.meta.name : "") }}
                        </div>
                        <Pill text="34" v-show="child.count" />
                        <Pill
                          v-show="child.name === 'bulk-v2'"
                          :text="bulkBookingPillText"
                        />
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>

            <!-- Minimize -->
            <div
              v-show="isOpen && now === index && isCollapse === true"
              class="left-0 flex flex-row items-center absolute justify-center duration-1000 z-30"
              :style="
                `border-left: 30px solid transparent; margin-left: ${isOpen &&
                  now === index &&
                  isCollapse === true &&
                  width + 10}px; ${isOpen &&
                  now === index &&
                  isCollapse === true &&
                  `top: ${top}px`}`
              "
            >
              <div
                :id="`sub-menu-${index}`"
                class="bg-white relative flex flex-col w-64"
                style="box-shadow: 0px 0px 3px 1px #b1b1b1"
              >
                <div class="py-2 bg-red-lp-200 font-bold text-white px-6">
                  {{ $t(item.meta.name ? item.meta.name : '') }}
                </div>
                <div class="px-6 py-2 text-gray-lp-300 w-full flex flex-col">
                  <template v-if="item.children.length">
                    <div v-for="child in item.children" :key="child.name">
                      <div
                        v-show="
                          checkRolePermission(child.meta.permission) &&
                            !hideMenuForType(child.meta.hideFeatureFor)
                        "
                        :class="
                          `${
                            currentRoute.includes(child.meta?.maskedPath || child.path)
                              ? 'text-red-lp-100'
                              : 'text-gray-lp-300'
                          } py-2.5 xxl:py-3 cursor-pointer flex flex-row items-center justify-between sidebar-item`
                        "
                        @click="
                          toMenu(
                            item.path + '/' + child.path,
                            child.meta,
                            child
                          )
                        "
                      >
                        <div class="flex flex-row items-center">
                          <SidebarIcon
                            :class="
                              `h-4 xxl:h-5 ${
                                currentRoute.includes(child.meta?.maskedPath || child.path)
                                  ? 'text-red-lp-100'
                                  : 'text-gray-lp-600'
                              } sidebar-icon mr-2`
                            "
                            :name="child.meta.icon"
                          />
                          {{ $t(child.meta.name ? child.meta.name : '') }}
                        </div>
                        <Pill text="34" v-show="child.count" />
                      </div>
                    </div>
                  </template>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <MenuRating v-if="!isSenderAccount && flagPermissionFeedback" />
    </div>

    <div
      class="w-full block bg-gray-lp-700 border-t border-gray-lp-400 font-normal"
      :class="{'pb-4': isShowRunningText}"
    >
      <ul class="px-4 py-2 text-black-lp-300 logout-box">
        <li
          v-if="!isSenderAccount && showNotification"
          id="menu-notification"
          :class="
            `${currentRoute === 'notifications' && 'text-red-lp-100'} ${
              isCollapse ? 'justify-center' : 'justify-between'
            } tooltip py-2 xxl:py-3 flex flex-row items-center sidebar-item`
          "
          @click="onOpenNotification"
          v-click-outside="onCloseNotification"
        >
          <div class="flex flex-row items-center relative cursor-pointer">
            <Notification
              :class="
                `h-4 xxl:h-5 sidebar-icon ${
                  currentRoute.includes('/notifications')
                    ? 'text-red-lp-100'
                    : 'text-gray-lp-600'
                } ${!isCollapse ? 'mr-2' : 'mr-0'}`
              "
            />
            <div
              v-show="isCollapse"
              class="absolute text-green-lp-100 right-0 top-0"
              style="top: 2px; right: 1px"
            >
              <Circle style="width: 10px" />
            </div>
            <span v-show="!isCollapse">Notifikasi</span>
          </div>
          <Pill
            v-show="
              !isCollapse && countUnread(unreadData.unread) > 0 && !isError
            "
            :text="countUnread(unreadData.unread || 0).toString()"
          />

          <!-- Tooltip Notification -->
          <div
            v-show="isOpenNotification"
            class="left-0 bottom-0 flex flex-row items-center absolute justify-center"
            :style="`margin-left: ${notification.width + 35}px; bottom: 30px`"
          >
            <div
              id="tooltip-notification"
              class="bg-white rounded-md relative z-40 flex flex-row items-end w-350px xxl:w-500px"
              style="box-shadow: 0px 0px 3px 1px #b1b1b1"
            >
              <div class="text-black-lp-300 flex flex-col w-full">
                <div
                  class="flex flex-row px-6 py-2 xxl:py-3 items-center justify-between border-b border-gray-lp-400"
                >
                  <div class="flex flex-row items-center">
                    <div
                      class="text-black-lp-200 text-12px xxl:text-16px font-semibold mr-2"
                    >
                      Notifikasi
                    </div>
                    <Pill
                      v-show="
                        !isCollapse &&
                          countUnread(unreadData.unread) > 0 &&
                          !isError
                      "
                      :text="countUnread(unreadData.unread || 0).toString()"
                    />
                  </div>
                  <div
                    @click="goAllNotification"
                    class="text-red-lp-100 font-semibold text-12px cursor-pointer"
                  >
                    Lihat Semua Pesan
                  </div>
                </div>

                <!-- Loading -->
                <div
                  v-if="isLoading"
                  class="w-full h-500px bg-white justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden rounded-b-md"
                >
                  Loading...
                </div>

                <div v-else>
                  <!-- Handle Error Data Not Found, Connection, System -->
                  <div
                    v-if="isError"
                    class="w-full h-500px bg-white justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden rounded-b-md"
                  >
                    <ErrorMessage
                      :errorType="errorCause"
                      :onTryAgain="getUnreadList"
                    />
                  </div>

                  <!-- Empty notification -->
                  <div
                    v-if="!isNotificationsExist && !isError"
                    class="w-full h-500px bg-white justify-center items-center flex flex-col mx-auto py-20 text-12px xxl:text-14px overflow-hidden rounded-b-md"
                  >
                    <img
                      src="@/app/ui/assets/svg/no-notif.svg"
                      class="w-32 mx-auto"
                      alt=""
                    />
                    <div
                      class="text-12px xxl:text-14px text-gray-lp-800 font-normal py-2 px-10 text-center"
                    >
                      Belum ada pesan yang dapat ditampilkan
                    </div>
                  </div>

                  <!-- Is No Error -->
                  <div
                    v-if="!isError && isNotificationsExist"
                    class="overflow-auto h-500px xxl:h-800px"
                  >
                    <div v-for="(e, i) in allData" :key="i.toString()">
                      <div class="px-6 py-4 text-12px text-gray-lp-500">
                        {{ i }}
                      </div>
                      <div v-for="(item, index) in e" :key="index.toString()">
                        <a
                          :class="
                            `${!item.read && 'bg-gray-lp-700'} ${index ===
                              e.length - 1 &&
                              'border-b border-gray-lp-400'} cursor-pointer px-6 py-2 xxl:py-3 flex flex-row items-start`
                          "
                          @click="goDetail(item.id)"
                        >
                          <div class="w-6 mr-2">
                            <div
                              :class="
                                `${
                                  initialNameNotification(item.createdBy).color
                                } ${!isCollapse &&
                                  'mr-2'} w-6 h-6 font-semibold text-10px items-center tracking-wider flex flex-col justify-center text-white rounded-full`
                              "
                            >
                              {{
                                initialNameNotification(item.createdBy).initial
                              }}
                            </div>
                          </div>
                          <div class="flex flex-col text-12px w-full">
                            <div class="flex flex-row justify-between">
                              <div class="text-gray-lp-300 mr-6">
                                <span class="font-semibold">{{
                                  item.createdBy
                                }}</span>
                                <span>{{
                                  item.createdBy.length + item.title.length > 90
                                    ? `${firstCapitalize(
                                        item.createdBy +
                                          " membagikan berita baru : " +
                                          item.title
                                      ).substr(
                                        item.createdBy.length,
                                        90 - item.createdBy.length
                                      )}...`
                                    : ` membagikan berita baru : ${firstCapitalize(
                                        item.title
                                      )}`
                                }}</span>
                              </div>
                              <div class="text-gray-lp-500 whitespace-no-wrap">
                                {{ dateToTime(item.createdAt) }}
                              </div>
                            </div>
                            <img
                              v-if="item.bannerImage && isOpenNotification"
                              :src="item.bannerImage"
                              class="pt-4 object-cover h-20"
                              alt=""
                            />
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="arrow-left absolute z-10"
                :style="`bottom: ${isLargeScreen ? '118' : '100'}px`"
              />
            </div>
          </div>
        </li>
        <li
          :class="
            `${
              isCollapse ? 'justify-center' : 'justify-between'
            } tooltip py-2 xxl:py-3 cursor-pointer flex flex-row items-center sidebar-item`
          "
          @click="openModal"
        >
          <div class="flex flex-row items-center">
            <Logout
              :class="
                `h-4 xxl:h-5 sidebar-icon text-gray-lp-600 ${
                  !isCollapse ? 'mr-2' : 'mr-0'
                }`
              "
            />
            <span v-show="!isCollapse">{{ $t('profile.logout') }}</span>
          </div>
        </li>
      </ul>
      <button
        class="hover:text-red-lp-200 cursor-pointer border-t border-gray-lp-400 focus:outline-none w-full"
        @click="toAccount"
      >
        <div
          :class="`${currentRoute === '/account' && 'bg-gray-lp-200'}`"
          class="p-4 flex flex-row items-center justify-between profile-box"
        >
          <div class="w-full flex flex-row items-start">
            <div class="flex">
              <div
                :class="
                  `${initialName.color} ${!isCollapse &&
                    'mr-2'} w-10 h-10 font-medium text-lg tracking-wider flex flex-col items-center justify-center text-white rounded-full relative`
                "
              >
                <div
                  v-if="isCustomerService"
                  :class="
                    `rounded-full border border-white absolute bottom-0 right-0 ${
                      statusAccount.status ? 'bg-green-lp-400' : 'bg-red-lp-100'
                    }`
                  "
                  style="width: 10px; height: 10px"
                />
                <span>
                  {{ initialName.initial }}
                </span>
              </div>
            </div>
            <div v-show="!isCollapse" class="flex flex-col text-left">
              <div
                :class="
                  `font-medium text-12px xxl:text-14px ${
                    currentRoute === '/account'
                      ? 'text-red-lp-100'
                      : 'text-black-lp-200'
                  }`
                "
              >
                {{ ellipsisString(dataProfile.name, 17) }}
              </div>

              <div
                v-if="isSenderAccount"
                :class="
                  `font-normal text-11px ${
                    currentRoute === '/account'
                      ? 'text-red-lp-100'
                      : 'text-gray-lp-500'
                  }`
                "
              >
                {{ normalizePhoneNumber(dataProfile.phone_number) }}
              </div>
              <div
                :class="
                  `font-normal text-11px ${
                    currentRoute === '/account'
                      ? 'text-red-lp-100'
                      : 'text-gray-lp-500'
                  }`
                "
              >
                {{ ellipsisString(dataProfile.email, 20) }}
              </div>

              <Toggle
                v-if="isCustomerService"
                @update:modelValue="onClickToggleStatus"
                v-model="statusAccount.status"
                textActive="Aktif"
                textInactive="Tidak Aktif"
                styleActive="bg-green-lp-400"
                class="-ml-1 mt-1"
                v-on:click.stop
              />
            </div>
          </div>
        </div>
      </button>
    </div>
  </div>

  <Modal
    v-if="isOpenModal"
    :onClose="onSubmit"
    :onSubmit="onClose"
    :textSuccess="$t('Tidak')"
    :textCancel="$t('Ya')"
    :title="$t('profile.logoutConfirmTitle')"
    :message="
      $t(
        'Sebelum Anda keluar pastikan kembali tidak ada proses aktivitas yang berjalan atau semua aktivitas sudah selesai.'
      )
    "
    image="logout-image"
  />
  <ErrorMessage
    v-if="isErrorLogout"
    :onCancel="handleCloseError"
    :errorType="errorCauseLogout"
    modal
    :onTryAgain="onSubmit"
  />
  <OcbcPopupModal v-model="ocbcDialogModelValue" />
  <ModalFeedbackReview />
</template>

<script lang="ts">
import isEmpty from "lodash/isEmpty";
import { Options, Vue } from "vue-class-component";
import Home from "@/app/ui/components/icons/modules/home.vue";
import Cube from "@/app/ui/components/icons/modules/cube.vue";
import Logout from "@/app/ui/components/icons/modules/logout.vue";
import Calendar from "@/app/ui/components/icons/modules/calendar.vue";
import Download from "@/app/ui/components/icons/modules/download.vue";
import Upload from "@/app/ui/components/icons/modules/upload.vue";
import Chart from "@/app/ui/components/icons/modules/chart.vue";
import SidebarIcon from "@/app/ui/components/icons/sidebar-icon.vue";
import Notification from "@/app/ui/components/icons/modules/notification.vue";
import Circle from "@/app/ui/components/icons/modules/circle.vue";
import Pill from "@/app/ui/components/pill/index.vue";
import Tooltip from "@/app/ui/components/tooltip/index.vue";
import { AuthController } from "@/app/ui/controllers/AuthController";
import router from "@/app/ui/router";
import { AccountController } from "@/app/ui/controllers/AccountController";
import initialName from "@/app/infrastructures/misc/common-library/InitialName";
import dateToTime from "@/app/infrastructures/misc/common-library/DateToTime";
import firstCapitalize from "@/app/infrastructures/misc/common-library/FirstCapitalize";
import checkRolePermission from "@/app/infrastructures/misc/common-library/CheckRolePermission";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";
import formatPrice from "@/app/infrastructures/misc/common-library/FormatPrice";
import formatPriceRP from "@/app/infrastructures/misc/common-library/FormatPriceRP";
import FormatPriceRM from "@/app/infrastructures/misc/common-library/FormatPriceRM";
import formatPriceWithoutCurrency from "@/app/infrastructures/misc/common-library/FormatPriceWithoutCurrency";
import normalizePhoneNumber from "@/app/infrastructures/misc/common-library/NormalizePhoneNumber";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";
import { NotificationController } from "@/app/ui/controllers/NotificationController";
import {
  ALL_FEATURE_ENABLE,
  NOTIFICATION
} from "@/app/infrastructures/misc/RolePermission";
import {
  getNewPusatResolusi,
  getUserRolePermission
} from "@/app/infrastructures/misc/Cookies";
import { BalanceController } from "../../controllers/BalanceController";
import { STTPaidUnpaidController } from "../../controllers/STTPaidUnpaidController";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import OcbcPopupModal from "@/app/ui/components/ocbc-popup-modal/index.vue";
import { MainAppController } from "../../controllers/MainAppController";
import { dataLayer } from "@/app/infrastructures/misc/UtilsGtm";
import { ProgressiveCommissionConfigurationController } from "../../controllers/ProgressiveCommissionConfigurationController";
import { ProgressiveCommissionListRequest } from "@/data/payload/api/ProgressiveCommissionConfigurationApiRequest";
import { ProgressiveCommissionDashboardController } from "../../controllers/ProgressiveCommissionDashboardController";
import { BonusKomisiDetailRequest } from "@/data/payload/api/ProgressiveCommissionDashboardRequest";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { GTMNotificationEvent } from "@/app/infrastructures/misc/gtm-event/custom-events/notification-events";
import { debounce } from "lodash";
import { RequestSttPaidUnread } from "@/domain/entities/STTPaidUnpaid";
import { FlagsPermissionSaldo } from "@/feature-flags/flags-permission-saldo";
import { FlagsPermissionCodBalance } from "@/feature-flags/flags-permission-cod-balance";
import { FlagsMedusa } from "@/feature-flags/flags-misc-medusa";
import { AccountStatus } from "@/domain/entities/Account";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import { PostCsAccountApiRequest } from "@/data/payload/api/AccountRequest";
import moment from "moment";
import levelingPartner from "@/app/infrastructures/misc/common-library/LevelingPartner"
import MenuRating from "@/app/ui/components/menu-rating/index.vue"
import ModalFeedbackReview from "../modal-feedback-review/index.vue";
import Cookies from "js-cookie";
import { FeedbackController } from "../../controllers/FeedbackController";
import { FlagsSidebar } from "@/feature-flags/flags-sidebar";

@Options({
  name: "Sidebar",
  components: {
    Home,
    Cube,
    Logout,
    Download,
    Calendar,
    Upload,
    Chart,
    Notification,
    Pill,
    SidebarIcon,
    Circle,
    Tooltip,
    Skeleton,
    OcbcPopupModal,
    MenuRating,
    ModalFeedbackReview
  },
  computed: {
    isVisibleSaldo() {
      if (IS_SENDER_ACCOUNT) {
        return true;
      }
      return FlagsPermissionSaldo.permission_saldo_enable.isEnabled();
    },
    isVisibleCod() {
      return FlagsPermissionCodBalance.permission_cod_balance_enable.isEnabled();
    },
    isNewpusatResolusi() {
      return NotificationController.getIsOpen;
    }
  }
})
export default class Sidebar extends Vue {
  async created() {
    if (!IS_SENDER_ACCOUNT) {
      this.getUnreadList();
      this.getTotalSTTPaidUnread();
      this.$i18n.locale = this.dataProfile.account_type_detail.countryCode.toLocaleLowerCase();
      if (this.dataProfile.countryCode !== "id") {
        moment.locale("en");
      }
      if (this.dataProfile.isPosParentAccount) {
        await this.getDetailProgresiveCommission();
        await this.getConfigurationList();
      }
      this.decideAutoShowPopupFeedbackModal();
    }
    this.onMobileSidebar();
  }

  get balanceData() {
    return BalanceController.balanceData;
  }

  get isLoadingBalance() {
    return BalanceController.isLoadingBalance;
  }

  get isLoadingAccount() {
    return AccountController.isLoading;
  }

  get currentRoute() {
    return this.$route.meta?.maskedPath || this.$route.path;
  }

  get priceView() {
    return this.accountIsForeign 
      ? FormatPriceRM(BalanceController.balanceData.walletBalance) 
      : formatPrice(BalanceController.balanceData.walletBalance);
  }
  get displayBalancePoint() {
    return formatPriceWithoutCurrency(
      BalanceController.balanceData.walletPoint
    );
  }

  get isShowRunningText() {
    return !!FlagsMedusa.information_running_text.getValue().replace(" | ", "");
  }

  getData() {
    return AccountController._getData();
  }

  get dataProfile() {
    return AccountController.accountData;
  }

  get username() {
    return this.dataProfile.username;
  }

  get userFeedbackCookiesName() {
    return `${process.env.NODE_ENV}_feedback_session_${this.username}`;
  }

  checkRolePermission(permission: any) {
    // check throughout the array return true if permission exist
    const permissionStorage = getUserRolePermission();
    let isAllFeatureEnable: any;

    if (permissionStorage !== "null") {
      isAllFeatureEnable = JSON.parse(getUserRolePermission()).find(
        (role: any) => {
          // enable by default if all feature enable exist
          if (role.name) {
            return role.name === ALL_FEATURE_ENABLE;
          }
          return false;
        }
      );
    }

    try {
      if (Array.isArray(permission)) {
        let checkPermission = false;
        permission.forEach(item => {
          if (typeof item === "string") {
            checkPermission = checkRolePermission(item) || checkPermission;
          } else {
            checkPermission = item.isEnabled() || checkPermission;
          }
        });
        return checkPermission;
      }
      return permission.isEnabled() || isAllFeatureEnable;
    } catch {
      return checkRolePermission(permission) || isAllFeatureEnable;
    }
  }

  indexRoutes = 0;
  get routes() {
    this.indexRoutes++;
    const routes = (this.$router as any).options.routes;
    if (this.isSenderAccount) {
      return routes;
    }
    if (this.isLoadingAccount) {
      return [];
    }
    return routes.filter((route: any) =>
      this.checkRolePermission(route.meta.permission)
    );
  }

  get isShowBalance() {
    return AccountController.isShowBalance;
  }

  get isError() {
    return NotificationController.isError;
  }

  get errorCause() {
    return NotificationController.errorCause;
  }

  get isLoadingAuth() {
    return AuthController.isLoading;
  }

  get isErrorLogout() {
    return AuthController.isError;
  }

  get errorCauseLogout() {
    return AuthController.errorCause;
  }

  ellipsisString(value: string, long: number) {
    return ellipsisString(value, long);
  }

  get initialName() {
    return initialName(this.dataProfile.name);
  }

  isOpen = false;
  now = 0;
  get isCollapse() {
    return AccountController.isCollapseSidebar;
  }
  get isMobileMode() {
    return this.$route.meta.isMobileMode
  }
  top = 0;
  left = 0;
  width = 0;
  subMenuHeight = 0;
  isOpenModal = false;
  isOpenTooltip = false;

  openCollapse() {
    this.isOpen = false;
    AccountController.setIsCollapseSidebar(!this.isCollapse);
  }
  openChildren(idx: number, gtm: any) {
    const { top, left, height, width } = this.getPosition(idx);
    this.top = top;
    this.left = left;
    this.subMenuHeight = height;
    this.width = width / 2;
    this.pushDataLayer(gtm);
    if (idx === this.now) {
      this.isOpen = !this.isOpen;
    } else {
      this.isOpen = true;
      this.now = idx;
    }
  }
  onCloseMenu(idx: number) {
    if (this.now === idx) {
      this.isOpen = false;
      this.now = 0;
    }
  }
  toMenu(url: string, gtm: any, child: any) {
    router.push(url);
    if (!child || this.isCollapse) {
      this.onMobileSidebar();
      this.isOpen = false;
    }
    this.pushDataLayer(gtm);
  }

  getPosition(idx: number) {
    const menu = `#menu-${idx}`;
    const elem = document.querySelector(menu);
    if (elem) {
      const { top, left, width }: any = elem.getBoundingClientRect();
      const subMenu = `#sub-menu-${idx}`;
      const elementSubMenu = document.querySelector(subMenu);
      const { height }: any =
        elementSubMenu && elementSubMenu.getBoundingClientRect();
      return { top, left, height, width };
    } else {
      return {
        top: 0,
        left: 0,
        height: 0,
        width: 0
      };
    }
  }

  onClose() {
    this.isOpenModal = false;
  }

  async onSubmit() {
    this.onClose();
    MainAppController.showLoading();
    await AuthController.logout();
    MainAppController.closeLoading();
  }

  handleCloseError() {
    this.onClose();
    return AuthController.handleErrorLogout();
  }

  openModal() {
    this.isOpenModal = true;
  }

  toAccount() {
    return router.push("/account");
  }

  openTooltip() {
    this.isOpenTooltip = true;
  }

  closeTooltip() {
    this.isOpenTooltip = false;
  }

  // Unread Data
  getUnreadList = debounce(() => {
    NotificationController._getUnreadData(true);
    NotificationController._getNotificationSidebarData({
      page: 1,
      limit: 10,
      status: "",
      search: "",
      isPinned: 0,
      sort: "",
      cache: true
    });
  }, 500);
  get allData() {
    return NotificationController.groupNotificationSidebar;
  }
  get unreadData() {
    return NotificationController.unreadData;
  }
  get isNotificationsExist() {
    const data = NotificationController.groupNotificationSidebar;
    return !isEmpty(data);
  }

  isOpenNotification = false;
  notification = {
    height: 0,
    width: 0,
    top: 0,
    left: 0
  };
  arrData: Array<any> = [];
  countUnread(value: number) {
    return value > 100 ? "99+" : value;
  }
  initialNameNotification(value: string) {
    return initialName(value);
  }
  dateToTime(value: any): any {
    return dateToTime(value);
  }
  onOpenNotification() {
    const el = document.querySelector("#menu-notification");
    if (el) {
      const { width }: any = el.getBoundingClientRect();
      const e = document.querySelector("#tooltip-notification");
      const { height, top, left }: any = e && e.getBoundingClientRect();

      this.notification.height = height;
      this.notification.width = width;
      this.notification.top = top;
      this.notification.left = left;
    }

    this.isOpenNotification = !this.isOpenNotification;
    if (this.isOpenNotification) {
      GTMCommonEvent("notification_display_view");
      this.getUnreadList();
    }
  }
  onCloseNotification() {
    this.isOpenNotification = false;
  }
  goAllNotification() {
    this.$router.push("/notifications");
  }
  goDetail(id: number) {
    GTMNotificationEvent("notification_display_detail", {
      notificationId: id
    });
    this.$router.push(`/notifications/${id}`);
    NotificationController._getDetail(id);
  }
  firstCapitalize(string: string) {
    return firstCapitalize(string);
  }

  // Loading
  get isLoading() {
    return NotificationController.isLoading;
  }

  // Height Content
  heightMenuSidebar() {
    const elementSidebar = document.querySelector("#key-content");
    const sidebar: any =
      elementSidebar && elementSidebar.getBoundingClientRect().height;

    const elementLogo = document.querySelector("#key-logo");
    const logo: any = elementLogo && elementLogo.getBoundingClientRect().height;
    const elementSaldo = document.querySelector("#key-saldo");
    const saldo: any =
      elementSaldo && elementSaldo.getBoundingClientRect().height;
    const elementCodIncome = document.querySelector("#key-cod-income");
    const codIncome: any =
      elementCodIncome && elementCodIncome.getBoundingClientRect().height;
    const elementFooter = document.querySelector("#key-footer");
    const footer: any =
      elementFooter && elementFooter.getBoundingClientRect().height;

    return sidebar - (logo + saldo + codIncome + footer);
  }

  gotoBalance() {
    if (!this.isHideBalanceDetail) {
      this.$router.push("/balance");
      if (IS_SENDER_ACCOUNT) GTMCommonEvent("sender_saldo");
    }
  }

  // COD Income
  gotoCodIncome() {
    this.$router.push("/cod-income");
  }

  get codIncomePriceView() {
    return formatPrice(BalanceController.balanceData.walletBalanceCod);
  }

  // account type
  get accountType() {
    return this.dataProfile.account_type;
  }
  get accountTypeDetail() {
    return this.dataProfile.account_type_detail.type;
  }

  get accountDivisionName() {
    return this.dataProfile.account_type_detail.divisionName;
  }

  get clientAccount() {
    let clientAccount = "client_account";
    if (this.dataProfile.account_type === "client") {
      clientAccount =
        this.dataProfile.account_type_detail.parentId !== 0
          ? "branch"
          : "parent";
    }

    return clientAccount;
  }

  hideMenuForType(type: Array<string>) {
    return type
      ? type.includes(this.accountType) ||
          type.includes(this.accountTypeDetail) ||
          type.includes(this.clientAccount)
      : false;
  }
  isHideBalanceDetail = false;

  // ocbc
  get isOcbcVisible() {
    return (
      FlagsMedusa.config_loan_ocbc.isEnabled() &&
      this.accountTypeDetail === "pos"
    );
  }
  ocbcDialogModelValue = false;
  toggleOcbcDialog(bool: boolean) {
    this.ocbcDialogModelValue = bool;
  }

  goToDetailBonusKomisi() {
    this.$router.push("/bonus-komisi");
  }

  get isLargeScreen() {
    return MainAppController.screenSize.width > 1920;
  }

  pushDataLayer(gtm: any) {
    if (!gtm || !gtm.gtmEventName) return;
    dataLayer(gtm.gtmEventName, gtm.gtmEventCustom, gtm.gtmEventOption);
  }

  clickOutside() {
    if (this.isCollapse) {
      this.isOpen = false;
    }
  }

  get totalSTTPaidUnread() {
    return STTPaidUnpaidController.totalSTTPaidUnreadData.totalUnread;
  }

  get currentRouteName() {
    return router.currentRoute.value.name;
  }

  getTotalSTTPaidUnread() {
    if (this.currentRouteName !== "stt-paid-unpaid") {
      STTPaidUnpaidController.getTotalSTTPaidUnread({
        action: "sideBar",
        payload: new RequestSttPaidUnread({ cache: true })
      });
    }
  }

  page = 1;
  limit = 1;
  getConfigurationList() {
    return ProgressiveCommissionConfigurationController.getProgressiveCommissionList(
      new ProgressiveCommissionListRequest({
        status: "active",
        page: this.page,
        limit: this.limit
      })
    );
  }

  getDetailProgresiveCommission() {
    return ProgressiveCommissionDashboardController.getBonusKomisiDetail(
      new BonusKomisiDetailRequest({
        startDate: this.$moment()
          .startOf("month")
          .format("YYYY-MM-DD"),
        endDate: this.$moment()
          .endOf("month")
          .format("YYYY-MM-DD")
      })
    );
  }

  get currentProgress() {
    return ProgressiveCommissionDashboardController.detailBonusKomisi
      .pcrCommissionAdditionalTier;
  }
  get currentBonus() {
    return this.currentProgress[this.currentProgress.length - 1]
      ?.commissionTierAmount;
  }
  get listBonusKomisi() {
    return ProgressiveCommissionConfigurationController.progressiveCommissionList.data.map(
      item => {
        return item.cpcDetail;
      }
    );
  }
  get isProgressiveCommissionAvailable() {
    return ProgressiveCommissionConfigurationController
      .progressiveCommissionList.data.length;
  }
  get lengthAllKomisi() {
    return this.listBonusKomisi.map(item => {
      return item.length;
    });
  }
  get findNextKomisi() {
    return this.listBonusKomisi.map(item => {
      return item.find(val => {
        return val.cpcdCommissionAdditional > this.currentBonus;
      });
    });
  }
  get isNextKomisiAvaible() {
    return Number(this.lengthAllKomisi) > this.currentProgress.length;
  }
  get nextBonus() {
    return this.findNextKomisi.map(item => {
      return item?.cpcdCommissionAdditional;
    });
  }
  get calculateDifference() {
    return this.findNextKomisi.map(item => {
      return formatPriceRP(
        Number(item?.cpcdMilestoneLimit) -
          ProgressiveCommissionDashboardController.detailBonusKomisi
            .pcrTotalCommissionAdditional
      );
    });
  }
  get isSenderAccount() {
    return IS_SENDER_ACCOUNT;
  }

  get showNotification() {
    return checkRolePermission(NOTIFICATION.ENABLE);
  }

  normalizePhoneNumber(phoneNumber: string) {
    return normalizePhoneNumber(phoneNumber);
  }

  get pusatResolusiPillText() {
    return "New";
  }

  get localStorageIsOpenPusatResolusi() {
    if (getNewPusatResolusi()) {
      if (
        !JSON.parse(getNewPusatResolusi()).includes(this.dataProfile.account_id)
      ) {
        return true;
      } else {
        return false;
      }
    } else {
      return true;
    }
  }

  onMobileSidebar(): void {
    if (window.screen.width < 768) {
      AccountController.setIsCollapseSidebar(true);
    }
  }

  get isCustomerService(): boolean {
    return this.dataProfile.account_type === "customer-service";
  }
  get logoSource(): string {
    if (
      this.dataProfile.account_type ||
      this.dataProfile.account_type_detail.type
    ) {
      if (
        this.dataProfile.account_type === "internal"
      ) {
        return "general";
      } else if (this.isCustomerService) {
        return "internal";
      } else if (this.dataProfile.account_type.toLowerCase() === "partner") {
        return this.dataProfile.account_type_detail.type;
      } else {
        return this.dataProfile.account_type;
      }
    }
    return "";
  }

  get statusAccount(): AccountStatus {
    return AccountController.accountStatus;
  }
  async onClickToggleStatus(value: boolean) {
    try {
      MainAppController.closeMessageModal();
      MainAppController.closeErrorMessage();
      MainAppController.showLoading();
      await AccountController.postCsAccountLog(
        new PostCsAccountApiRequest({
          action: value ? "toggle_status_active" : "toggle_status_inactive"
        })
      );
      AccountController.setAccountStatus(
        new AccountStatus({
          status: value
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, "Gagal Mengubah Status Akun !", () =>
          this.onClickToggleStatus(value)
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get accountIsForeign() {
    return AccountController.accountData.accountIsForeign;
  }

  isHoverSpesificIcon = false;
  hoverSpesificIcon() {
    this.isHoverSpesificIcon = true;
  }

  unHoverSpesificIcon() {
    this.isHoverSpesificIcon = false;
  }

  get flagPermissionFeedback() {
    return FlagsMedusa.flag_sidebar_menu_feedback.isEnabled();
  }

  decideAutoShowPopupFeedbackModal() {
    if (FlagsMedusa.flag_auto_show_popup_feedback.isEnabled()) {
      FeedbackController.showPopupFeedback();
    }
  }

  get bulkBookingPillText() {
    return "New";
  }

  get permissionToggleVersionSidebarEnabled() {
    return (
      FlagsSidebar.permission_toggle_version_sidebar_enabled.isEnabled() &&
      !IS_SENDER_ACCOUNT &&
      !this.isCollapse
    );
  }
  moveSidebarToV2() {
    MainAppController.setSidebarAndBreadcrumbV2(true);
  };

  get getDivisionName() {
    if (this.accountDivisionName === "Operation Analyst") {
      return "Ops Analyst"
    } else if (this.accountDivisionName === "Operation Cost & Productivity") {
      return "Ops Cost & Productivity";
    }
    return this.accountDivisionName;
  }
}
</script>
<style>
.collapse {
  transform: rotate(180deg);
}
.active {
  transform: rotate(90deg);
}
.not-active {
  transform: rotate(0deg);
}
.sidebar-item:hover {
  @apply text-red-lp-100;
}
.sidebar-item:hover > div:first-child .sidebar-icon {
  color: #b82025;
}

.expand {
  box-shadow: 0 0 10px 1px #e0e0e0;
}

@media (max-height: 400px) {
  .logo-container {
    @apply p-1; 
  }

  .profile-box {
    @apply py-1;
  }

  .logout-box {
    @apply py-1;
  }

  .saldo-box {
    @apply p-0;
  }

  .saldo-box > div {
    @apply m-0 py-1;
  }
}
</style>
