<template>
  <section
    class="bg-white rounded-lg p-3 flex flex-col gap-3 text-gray-lp-300 border border-gray-lp-1400 mb-2"
  >
    <div class="flex flex-row items-center gap-2">
      <img src="@/app/ui/assets/svg/ics_o_active_client.svg" />
      <div class="text-sm font-semibold">
        {{ $t("bookingV3.filterClient.title") }}
      </div>
    </div>
    <Filter
      ref="filterClient"
      :showButtonOpenList="true"
      v-model:originValue="originValue"
      v-model:clientValue="clientValue"
      v-model:clientSearchValue="clientSearchValue"
      v-model:clientLoading="clientLoading"
      v-model:originLoading="originLoading"
      v-model:deliveryServiceValues="deliveryServiceValues"
      :cityOptions="cityOptions"
      :clientOptions="clientOptions"
      :deliveryServiceOptions="deliveryServiceOptions"
      :error="error"
      :clientIndex="clientIndex"
      :currentIndex="currentIndex"
      @update:clientValue="onUpdateClient"
      @openList="showClientListModal"
      @fetchOrigins="fetchOrigins"
      @fetchClients="fetchClients"
      @deleteOriginValue="deleteOriginValue"
      @deleteDeliveryService="deleteDeliveryService"
      @resetFilter="resetFilter"
      :isDisabled="isDisabled"
      :filterValues="filterValues"
    />
    <div
      v-if="showButtonResetFilter"
      class="flex flex-row gap-2 items-center text-sm font-medium text-gray-lp-300"
      style="height: 21px;"
    >
      <div
        v-for="filter in filterValues"
        :key="filter.name"
        class="flex flex-row items-center gap-2 rounded bg-gray-lp-200 px-2"
      >
        {{ filter.label }}
        <button @click="deleteFilter(filter)">
          <img src="@/app/ui/assets/svg/x-gray.svg" alt="delete" />
        </button>
      </div>
      <button class="text-red-lp-100" @click="resetFilter">
        Reset
      </button>
    </div>
  </section>
  <Teleport to="#app > div:nth-child(1)">
    <div v-if="openClientModal">
      <div role="dialog" class="client-filter-modal" name="p-dialog" appear>
        <div class="client-filter-modal-overlay"></div>
        <Transition
          name="p-dialog"
          class="client-filter-modal-content"
          appear
          @enter="onModalEnter"
        >
          <div
            class="flex flex-col gap-3 p-4 rounded-md bg-white"
            style="width: 1030px;max-height: 436px;"
          >
            <div class="flex flex-row items-center justify-between">
              <h1 class="text-gray-lp-300 text-xl font-semibold">
                {{ $t("bookingV3.filterClient.list.title") }}
              </h1>
              <button @click="onCloseModal">
                <img src="@/app/ui/assets/svg/ics_o_close.svg" alt="close" />
              </button>
            </div>
            <Filter
              v-model:originValue="originValue"
              v-model:clientValue="clientValue"
              v-model:clientSearchValue="clientSearchValue"
              v-model:clientLoading="clientLoading"
              v-model:originLoading="originLoading"
              v-model:deliveryServiceValues="deliveryServiceValues"
              :error="error"
              :cityOptions="cityOptions"
              :clientOptions="clientOptions"
              :deliveryServiceOptions="deliveryServiceOptions"
              @openList="showClientListModal"
              @fetchOrigins="fetchOrigins"
              @fetchClients="fetchClients"
              @deleteOriginValue="deleteOriginValue"
              @deleteDeliveryService="deleteDeliveryService"
              @resetFilter="resetFilter"
              :isDisabled="isDisabled"
              :filterValues="filterValues"
            />
            <div
              v-if="clientsData.length"
              class="bg-white overflow-auto highlight-container"
              v-on:scrollend.prevent="fetchNew"
            >
              <table class="client-filter-table">
                <thead>
                  <tr>
                    <th style="min-width: 220px;">
                      {{ $t("bookingV3.filterClient.list.clientName") }}
                    </th>
                    <th style="min-width: 120px;">
                      {{ $t("bookingV3.filterClient.list.clientAlias") }}
                    </th>
                    <th style="min-width: 160px;">
                      {{ $t("bookingV3.filterClient.list.clientOrigin") }}
                    </th>
                    <th style="min-width: 180px;">
                      {{ $t("bookingV3.filterClient.list.clientType") }}
                    </th>
                    <th style="min-width: 190px;">
                      {{ $t("bookingV3.filterClient.list.clientServiceType") }}
                    </th>
                    <th style="min-width: 128px;">
                      {{ $t("bookingV3.filterClient.list.clientCode") }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="client in clientsData"
                    :key="client.clientCode"
                    :class="[
                      'cursor-pointer',
                      selectedClientCode === client.clientCode ? 'bg-gray-lp-200' : ''
                    ]"
                    @mousedown="onSelectClient(client)"
                  >
                    <td :colspan="6" class="p-0">
                      <!-- row jadi label -->
                      <label class="flex w-full cursor-pointer">
                        <!-- radio input hidden -->
                        <input
                          type="radio"
                          name="client"
                          :value="client.clientCode"
                          class="sr-only"
                          @change="selectedClientCode = client.clientCode"
                          @focus="onFocusRow($event, client)"
                          @keydown.space.prevent="onSelectClient(client)"
                        />
                        <div class="grid grid-cols-6 gap-4 w-full p-2">
                          <span>{{ client.clientName }}</span>
                          <span>{{ client.clientAlias }}</span>
                          <span>{{ client.clientOriginCity }}</span>
                          <span>{{ client.clientCategory }}</span>
                          <span>{{ client.clientPackageType }}</span>
                          <span>{{ client.clientCode }}</span>
                        </div>
                      </label>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="w-full flex flex-col gap-4" v-if="clientLoading">
              <Skeleton v-for="i in 6" :key="i" height="32px" />
            </div>
            <div
              v-else-if="!clientsData.length && isFiltered"
              class="flex flex-col gap-6 justify-center items-center pb-7"
            >
              <img
                style="width: 224px; height: 190px;"
                src="@/app/ui/assets/svg/ill_spot_search.svg"
                alt="search"
              />
              <div class="flex flex-col gap-2 justify-center items-center">
                <div class="text-sm font-semibold text-gray-lp-300">
                  {{ $t("bookingV3.filterClient.notFound.title") }}
                </div>
                <div class="text-sm text-gray-lp-600">
                  {{ $t("bookingV3.filterClient.notFound.subTitle") }}
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </Teleport>
</template>
<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import Filter from "./filter.vue";
import { debounce } from "lodash";
import { ClientNamePOSData } from "@/domain/entities/Partner";
import { CityData } from "@/domain/entities/Location";
import { OptionsClass } from "@/domain/entities/MainApp";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { BookingV3, ErrorBookingV3 } from "@/domain/entities/CreateBookingV3";
import { ClientData } from "@/domain/entities/BulkBooking";
import { parseZodError, validationCurrentIndex } from "../../utils";
import { clientScheme } from "./validation";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";
import { codePhoneCountry } from "@/app/ui/views/shipment/booking/booking-utils";
import { AccountController } from "@/app/ui/controllers/AccountController";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { createFocusTrap } from "focus-trap";

class Props {
  modelValue = prop<ClientData>({
    default: () => new ClientData(),
    required: true
  });
  isDisabled = prop<boolean>({
    default: false
  });
  error = prop<ErrorBookingV3>({
    default: () => new ErrorBookingV3(),
    required: true
  });
  currentIndex = prop<number>({
    default: 0,
    required: true
  });
  clientIndex = prop<number>({
    default: 1,
    required: true
  });
}

@Options({
  components: {
    Filter,
    Skeleton
  },
  watch: {
    originValue: {
      handler(val: OptionsClass) {
        const oldFilter = this.filterValues.filter(
          (f: OptionsClass) => f.meta?.type !== "origin"
        );
        if (val.name) {
          this.filterValues = [...oldFilter, val];
        } else {
          this.filterValues = [...oldFilter];
        }
      },
      deep: true
    },
    deliveryServiceValues: {
      handler(val: OptionsClass[]) {
        const oldFilter = this.filterValues.filter(
          (f: OptionsClass) => f.meta?.type !== "delivery"
        );
        this.filterValues = [...oldFilter, ...val];
      },
      deep: true
    },
    currentIndex(index: number) {
      if (validationCurrentIndex(this.clientIndex, index)) {
        this.onValidateClient(this.clientValue);
      }
    }
  }
})
export default class FilterClient extends Vue.with(Props) {
  filterValues: OptionsClass[] = [];
  originsData: CityData[] = [];
  originsPage = 1;
  originValue = new OptionsClass();
  originLoading = false;
  originSearchValue = "";

  deliveryServiceValues: OptionsClass[] = [];

  isFilterOpen = false;

  clientsData: ClientNamePOSData[] = [];
  clientsDataPage = 1;
  clientValue = new OptionsClass();
  clientLoading = false;
  clientSearchValue = "";
  openClientModal = false;
  focusTrap: any = null;
  selectedClientCode: string | null = null;

  async mounted() {
    if (this.modelValue.clientName) {
      const clientAlias = this.modelValue.clientAlias;
      this.clientValue = new OptionsClass({
        name: this.modelValue.clientName,
        value: this.modelValue.clientId.toString(),
        meta: { type: "client" },
        label: `${clientAlias ? clientAlias + " - " : ""} ${
          this.modelValue.clientName
        }`
      });
    }
    await this.$nextTick();
    (this.$refs.filterClient as any).$refs.filterClientButton.focus();
  }

  get accountIsNonForeign() {
    return !AccountController.accountData.accountIsForeign;
  }

  get assigned3lc() {
    const assigned3lc = AccountController.accountData.assigned3lc || "ALL";
    return assigned3lc.toUpperCase();
  }

  get showButtonResetFilter() {
    return this.filterValues.length;
  }

  get cityOptions() {
    const options = [
      ...this.originsData.map(
        (origin) =>
          new OptionsClass({
            name: origin.codeNameCity,
            label: origin.codeNameCity,
            value: origin.code,
            meta: { type: "origin" }
          })
      )
    ];

    if (!this.originSearchValue && this.assigned3lc.includes("ALL")) {
      const label = this.accountIsNonForeign ? "Semua" : "All";
      options.unshift(
        new OptionsClass({
          name: label,
          label: label,
          value: "0",
          meta: { type: "origin" }
        })
      );
    }

    return options;
  }

  get clientOptions() {
    return this.clientsData.map((client) => {
      const clientAlias = client.clientAlias;
      return new OptionsClass({
        name: client.clientName,
        value: client.clientId.toString(),
        meta: { type: "client" },
        label: `${clientAlias ? clientAlias + " - " : ""}${client.clientName}`
      });
    });
  }

  get deliveryServiceOptions() {
    return [
      new OptionsClass({
        name: "COD",
        label: "COD",
        value: "cod",
        meta: { type: "delivery" }
      }),
      new OptionsClass({
        name: "DFOD",
        label: "DFOD",
        value: "dfod",
        meta: { type: "delivery" }
      }),
      new OptionsClass({
        name: "DO",
        label: "DO",
        value: "do",
        meta: { type: "delivery" }
      }),
      new OptionsClass({
        name: "Non-COD",
        label: "Non-COD",
        value: "non_cod",
        meta: { type: "delivery" }
      })
    ];
  }

  get isFiltered() {
    return (
      this.clientSearchValue ||
      this.originValue.name ||
      this.deliveryServiceValues.length
    );
  }

  async fetchOrigins({ search = "", firstFetch = true }) {
    this.originSearchValue = search;
    try {
      if (firstFetch) {
        this.originsData = [];
        this.originsPage = 1;
      }
      this.originLoading = true;
      const resp = await LocationController.getCityList({
        page: this.originsPage,
        limit: 10,
        search,
        status: "",
        newEndpoint: true,
        code: this.assigned3lc !== "ALL" ? this.assigned3lc : ""
      });

      this.originsData.push(...resp.cityData);
    } catch (error) {
      this.originsData = [];
      this.originsPage = 1;
    } finally {
      this.originLoading = false;
    }
  }

  fetchOriginsDebounced = debounce(async (search) => {
    this.fetchOrigins({ search, firstFetch: true });
  }, 500);

  async fetchOriginsInfiniteScroll(search = "") {
    this.originsPage++;
    await this.fetchOrigins({ search, firstFetch: false });
  }

  deleteOriginValue() {
    this.originValue = new OptionsClass();
  }

  deleteClientValue() {
    this.clientValue = new OptionsClass();
    this.onValidateClient(this.clientValue);
    this.$emit("update:modelValue", new ClientData());
  }

  deleteDeliveryService(index = 0) {
    this.deliveryServiceValues.splice(index, 1);
  }

  resetFilter() {
    this.deleteClientValue();
    this.deliveryServiceValues = [];
    this.filterValues = [];
    this.clientSearchValue = "";
    this.originValue = new OptionsClass();
    this.$emit("select");
  }

  async fetchClients({ search = "", isFirstFetch = true }) {
    try {
      if (isFirstFetch) {
        this.clientsData = [];
        this.clientsDataPage = 1;
      }
      this.clientLoading = true;
      const originValue = this.originValue.value;
      const resp = await PartnerController.getClientNamePOS({
        page: this.clientsDataPage,
        packageType: this.deliveryServiceValues
          .map((delivery) => delivery.value)
          .join(","),
        isApiCbp: false,
        isBranch: true,
        isDirectory: false,
        limit: 10,
        cityCode: originValue === "0" ? "" : originValue,
        search: search
      });
      if (!resp.data.length && !isFirstFetch) return;
      this.clientsDataPage++;
      this.clientsData.push(...resp.data);
      this.$emit("result", this.clientsData);
    } catch (error) {
      this.clientsData = [];
      this.clientsDataPage = 1;
    } finally {
      this.clientLoading = false;
    }

    this.$emit("update:currentIndex", this.clientIndex);
  }

  fetchClientsDebounced = debounce(async (search) => {
    this.fetchClients({ search, isFirstFetch: true });
  }, 500);

  fetchClientsInfiniteScroll(search = "") {
    this.clientsDataPage++;
    this.fetchClients({ search, isFirstFetch: false });
  }

  showClientListModal() {
    this.openClientModal = true;
    this.$nextTick(() => {
      const modal = document.querySelector(
        ".client-filter-modal-content"
      ) as HTMLElement;
      if (modal) {
        // kalau trap belum ada, bikin
        if (!this.focusTrap) {
          this.focusTrap = createFocusTrap(modal, {
            escapeDeactivates: true, // ⎯ close dengan Esc
            clickOutsideDeactivates: true, // ⎯ click luar = close
            fallbackFocus: modal
          });
        }
        this.focusTrap.activate();
      }
    });
  }

  closeModal() {
    this.openClientModal = false;
    this.focusTrap?.deactivate(); // ⬅️ release trap
  }

  setClientsData(data: ClientNamePOSData[]) {
    this.clientsData = data;
  }

  onUpdateClient(val: OptionsClass) {
    if (val.name) {
      this.handleClientSelect(val);
    } else {
      this.resetClientSelection();
    }

    this.onValidateClient(this.clientValue);
  }

  onSelectClient(client: ClientNamePOSData) {
    this.closeModal();
    this.removeClientFromFilter(this.clientValue.name);
    const clientAlias = client.clientAlias;

    this.clientValue = new OptionsClass({
      name: client.clientName,
      value: client.clientId.toString(),
      meta: { type: "client" },
      label: `${clientAlias ? clientAlias + " - " : ""}${client.clientName}`
    });

    this.clientSearchValue = client.clientName;
    this.filterValues.push(this.clientValue);

    this.onValidateClient(this.clientValue);
    this.$emit("select", client);
    this.emitClientData(client);
  }

  private handleClientSelect(val: OptionsClass) {
    this.removeClientTypeFromFilter();

    this.clientSearchValue = val.name;
    this.filterValues.push(val);

    const selectedClient = this.clientsData.find(
      (client) => client.clientName === val.name
    );
    this.$emit("select", selectedClient);

    const clientData = this.clientsData.find(
      (client) => client.clientId.toString() === val.value
    );
    if (clientData) {
      this.emitClientData(clientData);
    }
  }

  private resetClientSelection() {
    this.removeClientTypeFromFilter();
    this.clientSearchValue = "";
    this.$emit("select");
    this.$emit("update:modelValue", new ClientData());
    this.$emit("client", new DetailClientManagement());
  }

  private removeClientTypeFromFilter() {
    this.filterValues = this.filterValues.filter(
      (filter: OptionsClass) => filter?.meta?.type !== "client"
    );
  }

  private removeClientFromFilter(clientName: string) {
    this.filterValues = this.filterValues.filter(
      (filter) => filter.name !== clientName
    );
  }

  private async getClientDetail(id: number) {
    const resp = (await ClientManagementController.getDetailV2(
      id
    )) as DetailClientManagement;
    if (AccountController.accountData.isInternalAccount) {
      await LocationController.getDetailDistrict({
        id: resp.clientDistrict.id
      });
    }
    this.$emit("update:sender", resp.clientName);
    this.$emit("update:phoneSender", codePhoneCountry(resp.clientPhone).number);
    this.$emit(
      "update:phoneCodeSender",
      codePhoneCountry(resp.clientPhone).code
    );
    this.$emit("update:addressSender", resp.clientAddress);
    this.$emit("client", resp);
    return resp;
  }

  private async emitClientData(client: ClientNamePOSData) {
    const resp = await this.getClientDetail(client.clientId);
    this.$emit(
      "update:modelValue",
      new ClientData({
        id: client.clientId,
        name: client.clientName,
        clientCode: client.clientCode,
        clientId: client.clientId,
        clientName: client.clientName,
        clientOriginCity: client.clientOriginCity,
        clientPackageType: client.clientPackageType,
        isCOD: client.clientIsCOD,
        isDO: client.clientIsDO,
        clientAlias: client.clientAlias,
        clientCategory: client.clientCategory,
        clientCodConfigAmountData: client.clientCodConfigAmount,
        isFtz:
          typeof resp.isFtz === "string" ? resp.isFtz === "yes" : resp.isFtz
      })
    );
  }

  onValidateClient(clientvalue: OptionsClass) {
    const message = parseZodError(clientScheme, clientvalue.value);
    this.error.client = message;
  }

  deleteFilter(option: OptionsClass) {
    const obj = {
      origin: () => {
        this.originValue = new OptionsClass({ meta: { type: "origin" } });
      },
      client: () => {
        this.resetClientSelection();
        this.clientValue = new OptionsClass();
        this.$emit("update:modelValue", new ClientData());
        this.onValidateClient(this.clientValue);
        this.filterValues = this.filterValues.filter(
          (filter) => filter.name != option.name
        );
      },
      delivery: () => {
        const index = this.deliveryServiceValues.findIndex(
          (delivery) => delivery.name === option.name
        );
        this.deleteDeliveryService(index);
      }
    } as any;
    obj[option?.meta?.type]();
  }

  onModalEnter() {
    this.fetchClients({ search: this.clientSearchValue, isFirstFetch: true });
    this.$nextTick(() => {
      // const el = this.$el as HTMLElement;
      // const tableContainer = el.querySelector(".bg-white.overflow-auto") as HTMLElement | null;
      // tableContainer?.focus();

      const filterClientSearchEl = document.getElementById("filter-client-input-search")
      if (filterClientSearchEl) filterClientSearchEl.focus();
    });
  }

  onFocusRow(e: FocusEvent, client: any) {
    this.selectedClientCode = client.clientCode;
    const input = e.target as HTMLInputElement;
    input.closest("tr")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  fetchNew({ target: { scrollTop } }: any) {
    if (scrollTop > 0) {
      this.fetchClients({
        search: this.clientSearchValue,
        isFirstFetch: false
      });
    }
  }
  async onCloseModal() {
    this.openClientModal = false
    await this.$nextTick();
    const openListBtn = document.getElementById("filter-client-open-list-btn")
    if (this.focusTrap) this.focusTrap = null;
    if (openListBtn) openListBtn.focus();
  }
}
</script>
<style>
.client-filter-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  background-color: transparent;
  transition-property: background-color;
  z-index: 99999999;
}
.client-filter-modal-overlay {
  height: 100%;
  width: 100%;
  position: inherit;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: black;
  opacity: 0.5;
  z-index: 0;
  pointer-events: auto;
}
.client-filter-modal-content {
  pointer-events: auto;
  z-index: 1;
  height: fit-content;
}

.client-filter-table {
  width: 100%;
}

.client-filter-table thead th {
  position: sticky;
  top: 0;
  left: 0;
  background-color: white;
}

.client-filter-table th {
  @apply font-semibold text-left;
}

.client-filter-table tbody tr:hover {
  @apply cursor-pointer bg-gray-lp-700;
}

.client-filter-modal td,
.client-filter-table th {
  @apply text-sm text-black-lp-100 border-t border-gray-lp-2100;
  padding-top: 10px;
  padding-bottom: 10px;
  word-break: break-word;
}
.client-filter-modal td.last {
  @apply border-b;
}

/* Animation */
/* Center */
.p-dialog-enter-active {
  transition: all 500ms cubic-bezier(0, 0, 0.2, 1);
}
.p-dialog-leave-active {
  transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1);
}
.p-dialog-enter-from,
.p-dialog-leave-to {
  opacity: 0;
  transform: scale(0);
  width: 102px;
  height: 30px;
  left: 0;
  top: 0;
}

.p-dialog-mask.p-dialog-mask-leave {
  background-color: transparent;
}

.highlight-container:has(input:focus-visible) {
  outline: 2px solid currentColor;
  outline: 2px solid Highlight;
  outline: 2px solid -webkit-focus-ring-color;
}
</style>
