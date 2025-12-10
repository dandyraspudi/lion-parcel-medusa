<template>
  <!-- Desktop sidebar -->
  <div
    class="h-screen bg-white border-r border-gray-lp-1300 absolute md:relative left-0 top-0 z-30"
  >
    <aside
      class="flex flex-col border-r border-gray-200 transition-all duration-300 gap-y-2 h-screen"
      :class="isCollapsed ? 'w-17' : 'w-64'"
      :aria-expanded="!isCollapsed"
    >
      <button
        class="bg-red-lp-2000 absolute z-10 rounded-full top-10 -right-3.5 p-2 items-center focus:outline-none expand"
        @click="toggleCollapsed"
      >
        <img
          src="@/app/ui/assets/svg/chevron-left-white.svg"
          class="transform transition-transform duration-300 w-3"
          :class="{ 'rotate-180': isCollapsed }"
          alt="left"
        />
      </button>

      <div
        class="flex flex-row items-center border-b border-gray-lp-400 relative"
        :class="{
          'px-2 py-2 mt-2 justify-center': isCollapsed,
          'px-4 py-4': !isCollapsed
        }"
      >
        <img
          v-if="isCollapsed"
          src="@/app/ui/layout/sidebar/lllustrations/logo-genesis.svg"
          class="w-auto h-8"
          alt="logo"
        />
        <div
          v-else-if="accountData.account_type && !isCollapsed && logoSource"
          class="flex flex-row items-center relative w-full"
        >
          <img
            :src="
              require(`@/app/ui/layout/sidebar/lllustrations/logo-${logoSource}.svg`)
            "
            class="mr-2"
            :class="`${ accountData.account_type === 'internal' ? 'w-40' : 'h-8 w-auto' }`"
            alt="logo"
          />
          <div v-if="accountData.account_type === 'internal'" class="flex flex-row gap-x-1.5 absolute bottom-0 left-17">
            <span class="bg-green-lp-100 px-1.5 py-0.5 text-white text-8px rounded-2xl">Internal</span>
            <span 
              v-if="accountDivisionName" 
              class="bg-gray-lp-1600 px-1.5 py-0.5 font-semibold text-gray-lp-800 rounded-2xl text-8px"
              >{{ getDivisionName }}</span>
          </div>
        </div>
      </div>

      <div
        v-show="permissionToggleVersionSidebarEnabled"
        class="px-3 text-gray-lp-800 font-medium"
        style="font-size: 10px;"
      >
        Versi saat ini.
        <button class="outline-none text-red-lp-2000" @click="prevVersion">
          Balik versi sebelumnya
        </button>
      </div>

      <!-- Body -->
      <div
        class="flex-1 overflow-y-auto flex flex-col justify-start gap-y-2 pb-6"
        :class="isCollapsed ? 'w-17' : 'w-64'"
        style="padding-right: 1px;"
      >
        <CardSisaSaldo :collapse="isCollapsed" @click="onClickSisaSaldo" />
        <CardSisaSaldoCod :collapse="isCollapsed" @click="onClickSisaSaldoCod" />

        <div :class="`w-full ${!isCollapsed ? 'px-3' : 'px-4'}`">
          <div class="relative w-full">
            <span
              class="absolute inset-y-0 left-0 flex items-center pl-3 text-black-lp-300 w-3"
            >
              <i class="pi pi-search"></i>
            </span>

            <input
              v-model="search"
              @input="onSearch"
              placeholder="Cari menu"
              class="pl-10 w-full bg-gray-lp-1000 rounded-lg py-2 outline-none text-10px font-medium placeholder-gray-lp-600 text-black-lp-200"
            />
            <span
              v-if="search && !isCollapsed"
              class="absolute inset-y-0 right-4 flex items-center pr-3 text-red-lp-2000 w-3 cursor-pointer"
              @click="clearSearch"
            >
              <i class="pi pi-times"></i>
            </span>
          </div>
        </div>

        <div
          class="flex flex-col gap-y-2 p-2"
          v-if="!menu.length && !isCollapsed && !search"
        >
          <skeleton height="1.5rem" />
          <skeleton height="1.5rem" />
          <skeleton height="1.5rem" />
        </div>

        <div
          v-else-if="!menu.length && !isCollapsed && search"
          class="px-3 flex flex-col w-full justify-center"
        >
          <img
            src="@/app/ui/assets/svg/noData_filter.svg"
            class="w-32 mx-auto mb-2"
            alt="sidebar not found"
          />

          <p class="text-gray-lp-300 font-semibold text-center text-xs">
            Menu tidak ditemukan
          </p>

          <p class="text-gray-lp-800 text-center text-10px">
            Tidak terdapat menu yang kamu cari
          </p>

          <button
            class="w-full py-2 mt-2 rounded-md border border-red-lp-2000 text-red-lp-2000 text-center text-xs font-semibold"
            @click="onSearch"
          >
            Kembali
          </button>
        </div>
        <template v-else>
          <Accordion
            id="sidebar-v2"
            :key="isCollapsed"
            multiple
            :activeIndex="activeIndexMenu"
            class="flex flex-col"
          >
            <AccordionTab v-for="item in menu" :key="item.label">
              <template #header>
                <SidebarItem
                  :active="isActiveHeader(item)"
                  :data="item"
                  :is-collapsed="isCollapsed"
                  :open="expandMenu[getItemKey(item)]"
                  @click="onClickParentMenu"
                >
                  <!-- submenu popup if sidebar collapsed -->
                  <template #sub-menu="{ close }">
                    <SidebarItem
                      v-for="child in item.children"
                      :key="child.to"
                      :active="isActiveChild(child.to, child.label)"
                      :data="child"
                      @click="() => selectSubMenu(child, close)"
                    />
                  </template>
                </SidebarItem>
              </template>

              <!-- submenu popup if sidebar expanded -->
              <template v-if="item.children?.length && !isCollapsed">
                <SidebarItem
                  v-for="(child, index) in item.children"
                  :key="child.to"
                  :active="isActiveChild(child.to, child.label)"
                  :data="child"
                  tree
                  :last="index === item.children.length - 1"
                  :index="index"
                  :is-collapsed="isCollapsed"
                  @click="setActive(child.to, child.label)"
                />
              </template>
            </AccordionTab>
          </Accordion>

          <CardReview :collapse="isCollapsed" />
        </template>
      </div>
    </aside>

    <ModalFeedbackReview />
  </div>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import {
  defineComponent,
  ref,
  reactive,
  computed,
  onMounted,
  watch
} from "vue";
import Accordion from "primevue/accordion";
import AccordionTab from "primevue/accordiontab";
import SidebarItem from "./SidebarItem.vue";
import { AccountController } from "../../controllers/AccountController";
import { ConfigSidebar } from "@/domain/entities/MainApp";
import { debounce } from "lodash";
import router from "../../router";
import { MainAppController } from "../../controllers/MainAppController";
import { FlagsSidebar } from "@/feature-flags/flags-sidebar";
import {
  checkRolePermission,
  IS_SENDER_ACCOUNT
} from "@/app/infrastructures/misc/Utils";
import { fcsFlagClient } from "@/feature-flags/unleash";
import Rox from "rox-browser";
import CardSisaSaldo from "./CardSisaSaldo.vue";
import CardSisaSaldoCod from "./CardSisaSaldoCod.vue";
import CardReview from "./CardReview.vue";
import ModalFeedbackReview from "../../components/modal-feedback-review/index.vue";

export default defineComponent({
  name: "SidebarV2",
  components: {
    SidebarItem,
    Accordion,
    AccordionTab,
    CardSisaSaldo,
    CardReview,
    ModalFeedbackReview,
    CardSisaSaldoCod
  },
  setup() {
    const isCollapsed = ref(MainAppController.screenSize.width <= 425);
    const expandMenu = reactive<Record<string, boolean>>({});
    const active = ref(router.currentRoute.value.path);
    const activeIndexMenu = ref<any>([]);
    const search = ref("");
    const menu = ref<ConfigSidebar[]>([]);
    const hasInit = ref(false);
    const op = ref<any>(null);
    const activeName = ref("");
    const whitelistDeeplink = [
      "Booking Retail",
      "Booking Ritel",
      "Booking Aplikasi & Marketplace",
      "Booking Korporat (CBP)"
    ];
    const isActiveChild = (to: string, label: string) => {
      if (whitelistDeeplink.includes(label)) {
        return active.value === to && label === activeName.value;
      }
      if (activeName.value) {
        return activeName.value === label && active.value.includes(to);
      }
      return active.value.includes(to);
    };

    let listMenu: ConfigSidebar[] = [];

    const checkPermission = (item: ConfigSidebar): boolean => {
      const hasPermissionLegacy =
        !!item.permission_legacy?.length &&
        item.permission_legacy.some(checkRolePermission);

      const hasPermissionFlags =
        !!item.feature_flag?.length &&
        item.feature_flag.some(
          (e) =>
            fcsFlagClient.getVariant(e).enabled ||
            Rox.flags.find((val) => val.name === e)?.isEnabled()
        );

      return hasPermissionLegacy || hasPermissionFlags;
    };

    /** ========= COMPUTED ========= */
    const accountData = computed(() => AccountController.accountData);
    const isCustomerService = computed(
      () => accountData.value.account_type === "customer-service"
    );

    const logoSource = computed(() => {
      const {
        account_type,
        account_type_detail,
        role_type
      } = accountData.value;

      if (!account_type && !account_type_detail?.type) return "";

      if (account_type === "client") return role_type;

      if (account_type === "internal") return "general";
      return account_type.toLowerCase() === "partner"
        ? account_type_detail.type
        : account_type;
    });

    const flagsMenu = computed(() => {
      const val = FlagsSidebar.config_sidebar_menu.getValue();
      const items = val?.featureSidebar?.config_sidebar_menu || [];
      return items
        .map((e: any) => new ConfigSidebar(e))
        .filter(checkPermission)
        .map(
          (e: ConfigSidebar) =>
            new ConfigSidebar({
              ...e,
              children: e.children?.filter(checkPermission)
            })
        );
    });

    /** ========= HELPERS ========= */
    const getItemKey = (item: ConfigSidebar) => item.to || `__${item.label}__`;
    const toggleExpand = (item: ConfigSidebar) => {
      const key = getItemKey(item); // fallback ke label biar unik
      expandMenu[key] = !expandMenu[key];
    };

    const resetExpand = () => {
      listMenu.forEach((item) => (expandMenu[getItemKey(item)] = false));
    };

    const expandDefaultMenus = () => {
      const defaults = listMenu
        .map((e, i) => (e.is_default_expand ? (toggleExpand(e), i) : null))
        .filter((i): i is number => i !== null);

      activeIndexMenu.value = defaults;
      menu.value = listMenu;
    };

    /** ========= ACTIONS ========= */

    const setActive = (key: string, name = "") => {
      active.value = key;
      activeName.value = name;

      // kalau key aslinya route → push ke router
      if (!key.startsWith("__")) {
        router.push(key);
      }
    };

    const onClickParentMenu = (item: ConfigSidebar) => {
      const key = getItemKey(item);

      return item.children?.length ? toggleExpand(item) : setActive(key);
    };

    const doSearch = (value: string) => {
      search.value = value;
      activeIndexMenu.value = [];
      resetExpand();

      if (!value) {
        expandDefaultMenus();
        return;
      }

      const lower = value.toLowerCase();
      menu.value = listMenu
        .map((item) => {
          if (item.label.toLowerCase().includes(lower)) return item;

          const children = item.children?.filter((c) =>
            c.label.toLowerCase().includes(lower)
          );
          return children?.length ? { ...item, children } : null;
        })
        .filter(Boolean) as ConfigSidebar[];

      menu.value.forEach((item, i) => {
        if (item.children?.length) {
          activeIndexMenu.value.push(i);
          expandMenu[item.to] = true;
        }
      });
    };

    const onSearch = debounce(
      (e: Event) =>
        doSearch((e.target as HTMLInputElement).value.toLowerCase()),
      300
    );

    const clearSearch = () => {
      search.value = "";
      doSearch("");
    };

    const isActiveHeader = (item: ConfigSidebar) => {
      if (item.is_default_expand === false && item.children?.length)
        return false;

      const key = getItemKey(item);

      if (item.to) {
        // pakai includes untuk route path
        return (
          active.value.includes(key) ||
          item.children?.some((c) => active.value.includes(getItemKey(c)))
        );
      }

      // untuk key buatan (to kosong), harus match persis
      return active.value === key;
    };

    const toggleCollapsed = () => {
      isCollapsed.value = !isCollapsed.value;
      resetExpand();

      if (isCollapsed.value) {
        activeIndexMenu.value = [];
        return;
      }
      expandDefaultMenus();
    };

    const accountDivisionName = computed(() => accountData.value.account_type_detail.divisionName);
    const getDivisionName = computed(() => {
      if (accountDivisionName.value === "Operation Analyst") {
        return "Ops Analyst"
      } else if (accountDivisionName.value === "Operation Cost & Productivity") {
        return "Ops Cost & Productivity";
      }
      return accountDivisionName.value;
    })

    /** ========= LIFECYCLE ========= */
    onMounted(() => {
      watch(
        () => flagsMenu.value,
        (val) => {
          if (hasInit.value || !val.length) return;

          const selected = val.reduce(
            (acc: number[], e: ConfigSidebar, i: number) => {
              if (
                e.to === active.value ||
                e.children?.some((c: ConfigSidebar) => c.to === active.value) ||
                e.is_default_expand
              ) {
                if (e.children?.length) toggleExpand(e);
                acc.push(i);
              }
              return acc;
            },
            []
          );

          activeIndexMenu.value.push(...selected);
          listMenu = menu.value = val;
          hasInit.value = true;
        },
        { immediate: true }
      );
      watch(
        () => router.currentRoute.value.meta?.name,
        (newName) => {
          if (newName === "Pusat Resolusi" || newName === "Notifikasi") {
            active.value = "";
          } else {
            active.value = router.currentRoute.value.path;
          }
        },
        { immediate: true }
      );
    });

    /** ========= TOOLTIP & SUBMENU ========= */
    const selectSubMenu = (item: ConfigSidebar, close: () => void) => {
      setActive(item.to);
      close();
    };

    const openTooltip = (e: Event) => op.value?.toggle(e);

    const onClickSisaSaldo = () => {
      activeIndexMenu.value = [];
      resetExpand();
    };

    const onClickSisaSaldoCod = () => {
      activeIndexMenu.value = [];
      resetExpand();
    };

    const permissionToggleVersionSidebarEnabled = computed(() => {
      return (
        FlagsSidebar.permission_toggle_version_sidebar_enabled.isEnabled() &&
        !IS_SENDER_ACCOUNT &&
        !isCollapsed.value
      );
    });

    /** ========= RETURN ========= */
    return {
      isCollapsed,
      expandMenu,
      activeIndexMenu,
      active,
      accountData,
      isCustomerService,
      logoSource,
      menu,
      search,
      onSearch,
      permissionToggleVersionSidebarEnabled,
      getItemKey,
      clearSearch,
      op,
      doSearch,
      toggleCollapsed,
      toggleExpand,
      setActive,
      onClickParentMenu,
      isActiveHeader,
      selectSubMenu,
      openTooltip,
      prevVersion: () => MainAppController.setSidebarAndBreadcrumbV2(false),
      onClickSisaSaldo,
      onClickSisaSaldoCod,
      isActiveChild,
      accountDivisionName,
      getDivisionName
    };
  }
});
</script>

<style>
.expand {
  box-shadow: 0 0 10px 1px #e0e0e0;
}

#sidebar-v2 .p-accordion-header-link {
  @apply outline-none p-0 rounded-none bg-white border-0;
}

/* When expanded */
#sidebar-v2 .p-accordion-header-link[aria-expanded="true"] {
  @apply rounded-b-none transition duration-300 ease-in-out;
}

/* When collapsed */
#sidebar-v2 .p-accordion-header-link[aria-expanded="false"] {
  @apply rounded-b-none transition duration-300 ease-in-out;
}

/* Remove outline on focus/active */
#sidebar-v2 .p-accordion-header-link:focus,
#sidebar-v2 .p-accordion-header-link:active {
  outline: none;
  box-shadow: none; /* PrimeVue adds box-shadow for focus */
}

#sidebar-v2 .p-toggleable-content {
  @apply rounded-b-none p-0 m-0 border-0;
}

#sidebar-v2 .p-accordion-content {
  @apply rounded-b-none p-0 m-0 border-0;
}

#sidebar-v2 .p-accordion-toggle-icon {
  @apply hidden;
}

#sidebar-v2 .p-tooltip-arrow {
  display: none !important;
}
</style>
