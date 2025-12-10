<template>
  <BreadcrumbV2 v-if="isSidebarAndBreadcrumbV2" :custom-breadcrumb-title="customBreadcrumbTitle" />
  <div v-else id="breadcrumb" class="flex flex-col bg-white">
    <div
      class="flex overflow-hidden flex-row items-center text-12px xxl:text-14px text-gray-lp-500"
    >
      <img
        src="@/app/ui/assets/svg/dashboard.svg"
        @click="goHome"
        class="w-5 cursor-pointer"
        alt="dashboard"
      />
      <div
        v-for="(item, index) in getCurrentRoute?.matched"
        :key="index"
        class="flex flex-row font-medium"
        :class="{'font-semibold text-sm': isSemiboldBreadcrumb}"
      >
        <!-- Have no children -->
        <div
          v-if="!item.meta.children && index === 0"
          class="flex flex-row items-center"
        >
          <span
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div
            :class="
              `${nameUpdateFeature(item.meta.name) === getCurrentRoute.meta.name && !isDashboardDetail &&
                decideBreadcrumbColor } hover:${decideBreadcrumbColor} ${isDashboardDetail ? 'cursor-pointer' : ''}`
            "
            @click="isDashboardDetail ? goHome() : {}"
          >
            {{ nameUpdateFeature($t((item.meta.customName || item.meta.name) ?? "") )}}
          </div>
        </div>

        <div class="flex flex-row items-center" v-if="!!customBreadcrumbTitle && index === 0">
          <span
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div
            class="text-red-lp-100"
          >
            {{ customBreadcrumbTitle }}
          </div>
        </div>

        <!-- Have children -->
        <div v-if="item.meta.children" class="flex flex-row items-center">
          <span
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div v-for="(item, index) in item.children" :key="index">
            <div
              v-show="(nameUpdateFeature(item.meta.name) )=== getCurrentRoute.meta.name"
              :class="
                `${nameUpdateFeature(item.meta.name) === getCurrentRoute.meta.name &&
                  'text-red-lp-100 font-bold'} hover:text-red-lp-100`
              "
            >
              {{ nameUpdateFeature($t((item.meta.customName || item.meta.name) ?? "")) }}
            </div>
          </div>
        </div>

        <!-- Children -->
        <div v-if="item.meta.parent" class="flex flex-row items-center">
          <span
            v-show="item.meta.name"
            class="mx-1 flex items-center w-max"
            style="padding-left: 5.33px; padding-right: 5.33px;"
          >
            <Icons name="chevron-right-thin" style="width: 6px;" />
          </span>
          <div
            v-if="index !== getCurrentRoute?.matched.length - 1"
            class="hover:text-red-lp-100 cursor-pointer"
            @click="() => goPath(item.meta['parent-path'] || item.path)"
          >
            {{ $t(item.meta.parent ?? "") }}
          </div>
          <div v-if="item.children[0]?.meta?.before" class="flex items-center">
            <span
              class="mx-1 flex items-center w-max"
              style="padding-left: 5.33px; padding-right: 5.33px;"
            >
              <Icons name="chevron-right-thin" style="width: 6px;" />
            </span>
            <div
              class="cursor-pointer hover:text-red-lp-100 flex flex-row items-center"
              @click="
                () =>
                  goDetail(
                    item.children[0]?.meta?.before,
                    getCurrentRoute.params.id
                  )
              "
            >
              <span
                v-if="params.params"
                :class="
                  `text-red-lp-100 font-bold ${id &&
                    index !== getCurrentRoute?.matched.length - 1}`
                "
              >
                {{ params.params }}
              </span>
              <span v-else-if="item.children[0].meta.pathBefore">
                {{ item.children[0].meta.pathBefore }}
              </span>
              <span
                v-else
                :class="
                  `${id && index !== getCurrentRoute?.matched.length - 1}`
                "
              >
                {{ id }}
              </span>
            </div>
            <span
              v-show="id && item.meta.parent && !params.params"
              class="mx-1 flex items-center w-max"
              style="padding-left: 5.33px; padding-right: 5.33px;"
            >
              <Icons name="chevron-right-thin" style="width: 6px;" />
            </span>
            <span class="text-red-lp-100 font-bold" v-show="!params.params">
              {{
                !item.children[0].meta.title
                  ? $route.params.id
                  : $t(item.children[0].meta.name ?? "")
              }}
            </span>
            <template v-if="item.children[0].meta.lastBreadCrumb">
              <span
                class="mx-1 flex items-center w-max"
                style="padding-left: 5.33px; padding-right: 5.33px;"
              >
                <Icons name="chevron-right-thin" style="width: 6px;" />
              </span>
              <span class="text-red-lp-100 font-bold">
                {{ $t(item.children[0].meta.lastBreadCrumb ?? "") }}
              </span>
            </template>
          </div>
          <div v-else class="flex items-center">
            <span
              class="mx-1 flex items-center w-max"
              style="padding-left: 5.33px; padding-right: 5.33px;"
            >
              <Icons name="chevron-right-thin" style="width: 6px;" />
            </span>
            <span class="text-red-lp-100 font-bold">
              {{ id }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <slot name="additional-label"></slot>
  </div>
</template>

<script lang="ts">
import { flags } from "@/feature-flags";
import { get } from "js-cookie";
import { Options, prop, Vue } from "vue-class-component";
import { MainAppController } from "../../controllers/MainAppController";
import BreadcrumbV2 from "../breadcrumb-v2/index.vue";
import updateFeatureName from "@/app/infrastructures/misc/common-library/UpdateFeatureName";
import { FlagsSidebar } from "@/feature-flags/flags-sidebar";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Constants";

class Prop {
  customBreadcrumbTitle = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  components: {
    BreadcrumbV2
  }
})
export default class Breadcrumb extends Vue.with(Prop) {
  get getCurrentRoute(): any {
    return this.$route;
  }
  get id() {
    return this.$route.meta.customPath
      ? this.$route.meta.title || this.$route.meta.name
      : this.$route.params.id;
  }
  get params() {
    return this.$route.query;
  }

  get isGrayBreadcrumb() {
    return this.$route.name === 'kulioner-detail' || this.$route.name === "kulioner-list"
  }

  get isSemiboldBreadcrumb() {
    return ["pusat-resolusi-v2-list", "ticket_escalate", "my_ticket", "ticket_followed"].includes(this.$route.name as string);
  }

  get decideBreadcrumbColor() {
    if (this.isGrayBreadcrumb) {
      return 'text-gray-lp-500 font-semibold text-sm';
    }

    return 'text-red-lp-100';
  }

  goHome() {
    this.$router.push(flags.flag_default_path_genesis.getValue());
  }
  goPath(path: any) {
    this.$router.push(path);
  }
  goDetail(path: any, id: string) {
    const detail = id && path.replace(":id", id);
    this.$router.push(detail);
  }

  get permissionSidebarV2Enabled() {
    return FlagsSidebar.permission_sidebar_v2_enabled.isEnabled();
  }

  get isSidebarAndBreadcrumbV2() {
    return MainAppController.isSidebarAndBreadcrumbV2 && this.permissionSidebarV2Enabled && !IS_SENDER_ACCOUNT;
  }
  nameUpdateFeature(name: any) {
    return updateFeatureName(name);
  }

  get isDashboardDetail() {
    return this.$route.name === "dashboard-detail";
  }
}
</script>
