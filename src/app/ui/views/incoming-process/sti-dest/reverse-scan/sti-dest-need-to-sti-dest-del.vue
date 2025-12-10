<template>
  <section>
    <DetailLayout
      title="Daftar harus STI DEST & DEL"
      :vertical-separator="false"
      full-page
      :onBack="goBack"
    >
      <template #data>
        <div class="flex flex-row justify-between">
          <div class="flex flex-row">
            <Search
              class="w-64 stt-due-list-search"
              :value="parameters.search"
              placeholder="Cari no. kargo & STT/shipment"
              :onInput="onSearch"
              :onClear="onSearch"
            />
            <div class="w-1/6 mr-3 whitespace-nowrap">
              <AdvancedFilter
                v-model="parameters"
                :addSumFilter="countTotalFilter"
                :isDisabled="false"
                @reset="onResetAdvancedFilter"
                :showResetText="false"
                :customPaddingVerticalHeader="'py-3'"
                isScroll
              >
                <div class="p-4 pt-0 space-y-4">
                  <DataWrapper label="Tipe Kargo">
                    <Select
                      :onOpenSelect="onOpenSelectCargoType"
                      :onCloseSelect="onCloseSelectCargoType"
                      :isOpenMenu="isOpenSelectCargoType"
                      :value="parameters.cargoType"
                      :onChooseSelect="onSelectSelectCargoType"
                      :dataSelect="cargoTypes"
                      class="w-full whitespace-no-wrap my-2 z-10"
                    />
                  </DataWrapper>
                  <DataWrapper label="Status">
                    <custom-dropdown
                      placeholder="Pilih Status"
                      class="my-2"
                      :value="
                        parameters.sttStatus.length
                          ? `${parameters.sttStatus.length} Status`
                          : ''
                      "
                    >
                      <div
                        class="w-full pl-2.5 py-2 h-full flex flex-col border-gray-lp-400 overflow-y-auto"
                      >
                        <div
                          v-for="(status, index) in sttStatuses"
                          :key="index"
                          class="p-field-checkbox mt-1"
                        >
                          <Checkbox
                            name="status"
                            :id="index"
                            :value="status.value"
                            v-model="parameters.sttStatus"
                          />
                          <label :for="index" class="ml-2.5">{{
                            status.name
                          }}</label>
                        </div>
                      </div>
                    </custom-dropdown>
                  </DataWrapper>
                  <div
                    class="flex border-t h-full border-gray-lp-400 bg-white mt-4"
                  >
                    <div class="w-6/12 pl-2 pr-1 mt-2">
                      <LpButton
                        color="white"
                        :disabled="isDisabledApplyFilter"
                        textColor="red-lp-100"
                        title="Reset"
                        customClass="border border-red-lp-100"
                        outline
                        @click="onResetAdvancedFilter"
                        isWidthFull
                      />
                    </div>
                    <div class="w-6/12 pr-2 pl-1 mt-2">
                      <LpButton
                        color="red-lp-100"
                        :disabled="isDisabledApplyFilter"
                        textColor="white"
                        title="Terapkan"
                        @click="onChangeStatus"
                        isWidthFull
                      />
                    </div>
                  </div>
                </div>
              </AdvancedFilter>
            </div>
            <button
              class="ml-4 btn-filter"
              :class="{ 'filter-active': parameters.isNow }"
              @click="
                () => {
                  // set first page
                  controller.setFirstPageSTTDue();
                  parameters.isNow = !parameters.isNow;
                  parameters.isOverdue = false;
                  fetchSttDueList();
                }
              "
            >
              <div>Saat ini</div>
              <div class="counter">
                {{ controller.stiDestSummaryNeedToDel.totalDelNow }}
              </div>
            </button>
            <button
              class="ml-2 btn-filter"
              :class="{ 'filter-active': parameters.isOverdue }"
              @click="
                () => {
                  // set first page
                  controller.setFirstPageSTTDue();
                  parameters.isOverdue = !parameters.isOverdue;
                  parameters.isNow = false;
                  fetchSttDueList();
                }
              "
            >
              <div>Telat</div>
              <div class="counter">
                {{ controller.stiDestSummaryNeedToDel.totalDelOverdue }}
              </div>
            </button>
          </div>
          <LpButton
            title="Download"
            outline
            textColor="red-lp-100"
            fontWeight="semibold"
            :disabled="!controller.listStiDestNeedToDel.data.length"
            @click="downloadExcel"
          />
        </div>
        <div class="overflow-auto">
          <TableV2
            :columns="columns"
            :data="controller.listStiDestNeedToDel.data"
            v-model:pagination="controller.listStiDestNeedToDel.pagination"
            isRightFreeze
            isShowTryAgainBtn
            :isEmpty="
              !controller.listStiDestNeedToDel.data.length &&
                !controller.isLoadingListSTIDestNeedToDel &&
                !controller.errCauseStiDestNeedToDel
            "
            :isFilter="
              !!parameters.search ||
                !!parameters.cargoType ||
                parameters.sttStatus.length
            "
            :errorCause="controller.errCauseStiDestNeedToDel"
            :onTryAgain="fetchSttDueList"
            paginationStyle="v3"
            :borderTop="false"
            :borderBottom="false"
            :loading="controller.isLoadingListSTIDestNeedToDel"
            :totalColumnFreeze="1"
            pinnedSubstractHeight="300px"
            isNoPaddingBottom
            @request="fetchSttDueList"
          />
        </div>
      </template>
    </DetailLayout>
  </section>
</template>
<script lang="ts">
import {
  convertDecimalWithComma,
  formatDateNormal,
} from "@/app/infrastructures/misc/Utils";
import { OptionsClass } from "@/domain/entities/MainApp";
import { Options, Vue } from "vue-class-component";
import router from "@/app/ui/router";
import Checkbox from "primevue/checkbox";
import {
  NeedToSTIDestDel,
  RequestListNeedToSTIDestDel,
} from "@/domain/entities/StiDest";
import { StiDestController } from "@/app/ui/controllers/StiDestController";
import ellipsisString from "@/app/infrastructures/misc/common-library/EllipsisString";

@Options({
  components: {
    Checkbox,
  },
  watch: {
    "parameters.cargoType"(){
      this.isChanged = true;
    },
    "parameters.sttStatus"(){
      this.isChanged = true;
    }
  }
})
export default class NeedToSTIDestList extends Vue {
  controller = StiDestController;

  parameters = {
    search: "",
    isNow: false,
    isOverdue: false,
    cargoType: "",
    sttStatus: [],
  };
  isChanged = false;

  get isDisabledApplyFilter() {
    return (!this.isChanged);
  }

  onResetAdvancedFilter() {
    this.parameters = {
      ...this.parameters,
      search: "",
      cargoType: "",
      sttStatus: [],
    };
    this.sttStatusCache = [];
    this.cargoTypeCache = "";
    this.controller.setFirstPageSTTDue();
    this.fetchSttDueList();
  }

  get countTotalFilter(): number {
    const res = [
      this.parameters.cargoType,
    ].filter((d: string) => !!d);
    return [...res].length + ([...this.parameters.sttStatus].length ? 1 : 0);
  }

  customDropdownOpened = true;

  get sttStatuses() {
    return [
      new OptionsClass({
        name: "STI DEST",
        value: "STI-DEST",
      }),
      new OptionsClass({
        name: "CARGO PLANE",
        value: "CARGO PLANE",
      }),
      new OptionsClass({
        name: "CARGO TRUCK",
        value: "CARGO TRUCK",
      }),
      new OptionsClass({
        name: "CARGO SHIP",
        value: "CARGO SHIP",
      }),
      new OptionsClass({
        name: "PICK UP TRUCK",
        value: "PICKUP_TRUCKING",
      }),
      new OptionsClass({
        name: "DROP OFF TRUCK",
        value: "DROPOFF_TRUCKING",
      }),
    ];
  }

  bookedOption = new OptionsClass();

  sttStatusCache: any = [];

  goBack() {
    router.back();
  }

  async beforeMount(): Promise<void> {
    if (this.$route.query["filter-now"] === "true") {
      this.parameters.isNow = true;
    }
    if (this.$route.query["filter-overdue"] === "true") {
      this.parameters.isOverdue = true;
    }
    this.fetchSummary();
    this.fetchSttDueList();
  }

  get deadlinePayload() {
    if (this.parameters.isNow && this.parameters.isOverdue) return "";
    if (this.parameters.isNow) return "now";
    if (this.parameters.isOverdue) return "overdue";
    return "";
  }

  async onChangeStatus() {
    this.cargoTypeCache = this.parameters.cargoType;
    this.sttStatusCache = this.parameters.sttStatus;
    this.controller.setFirstPageSTTDue();
    this.fetchSttDueList();
  }

  handleIconCargo(cargoType: string) {
    if (!cargoType) return "";
    else {
      if (cargoType.toLowerCase() === "ship") {
        return '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="table-booking_kapal-berhasil"> <g id="Union"> <path d="M5.8335 6.66699C5.37326 6.66699 5.00016 7.04009 5.00016 7.50033V8.33366C5.00016 8.7939 5.37326 9.16699 5.8335 9.16699H6.66683C7.12707 9.16699 7.50016 8.7939 7.50016 8.33366V7.50033C7.50016 7.04009 7.12707 6.66699 6.66683 6.66699H5.8335Z" fill="#4D4D4D"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M4.16683 2.50033C4.16683 2.04009 3.79373 1.66699 3.3335 1.66699C2.87326 1.66699 2.50016 2.04009 2.50016 2.50033V3.33366C2.50016 3.38076 2.50407 3.42694 2.51158 3.47191C1.53463 3.81186 0.833496 4.74088 0.833496 5.83366V9.16699C0.833496 10.5477 1.95278 11.667 3.3335 11.667H7.50016C8.88088 11.667 10.0002 10.5477 10.0002 9.16699V5.83366C10.0002 4.74088 9.29903 3.81186 8.32208 3.47191C8.32959 3.42694 8.3335 3.38076 8.3335 3.33366V2.50033C8.3335 2.04009 7.9604 1.66699 7.50016 1.66699C7.03993 1.66699 6.66683 2.04009 6.66683 2.50033V3.33366H4.16683V2.50033ZM2.50016 5.83366C2.50016 5.37342 2.87326 5.00033 3.3335 5.00033H7.50016C7.9604 5.00033 8.3335 5.37342 8.3335 5.83366V9.16699C8.3335 9.62723 7.9604 10.0003 7.50016 10.0003H3.3335C2.87326 10.0003 2.50016 9.62723 2.50016 9.16699V5.83366Z" fill="#4D4D4D"/> <path d="M4.60225 17.6749L3.7094 13.5083C3.59823 12.9895 3.99369 12.5003 4.52423 12.5003C4.91718 12.5003 5.25673 12.7748 5.33907 13.1591L6.09077 16.667H15.5767L16.5168 12.2801L10.8823 10.8714C10.8504 10.8635 10.8171 10.8635 10.7852 10.8714C10.6083 10.9157 10.4597 10.7132 10.5353 10.5473C10.7269 10.1267 10.8336 9.6593 10.8336 9.16699C10.8336 9.13412 10.8603 9.10725 10.8931 9.10959C10.9317 9.11236 10.9702 9.11781 11.0082 9.12597L14.1669 9.80284V7.50033H11.6669C11.2067 7.50033 10.8336 7.12723 10.8336 6.66699C10.8336 6.20675 11.2067 5.83366 11.6669 5.83366V5.00033H11.1786C10.9137 5.00033 10.6854 4.8124 10.5847 4.56743C10.3814 4.0728 10.7053 3.33366 11.2401 3.33366H12.5003C12.9605 3.33366 13.3336 3.70675 13.3336 4.16699V5.83366H15.0003C15.4605 5.83366 15.8336 6.20675 15.8336 6.66699V10.3913L17.7025 10.8585C18.1384 10.9675 18.4094 11.4023 18.3153 11.8416L17.0653 17.6749C16.9829 18.0592 16.6434 18.3337 16.2504 18.3337H5.41709C5.02414 18.3337 4.68459 18.0592 4.60225 17.6749Z" fill="#4D4D4D"/> <path d="M15.1639 12.9332L10.8338 12.0672L6.50366 12.9332C6.05236 13.0235 5.75968 13.4625 5.84994 13.9138C5.9402 14.3651 6.37922 14.6578 6.83052 14.5675L10.8338 13.7669L14.837 14.5675C15.2883 14.6578 15.7273 14.3651 15.8176 13.9138C15.9078 13.4625 15.6152 13.0235 15.1639 12.9332Z" fill="#4D4D4D"/> </g> </g> </svg>';
      } else if (cargoType.toLowerCase() === "truck") {
        return '<svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="ics_o_truck booking"> <g id="Vector"> <path fill-rule="evenodd" clip-rule="evenodd" d="M12.1668 5.00035C11.7066 5.00033 11.3335 5.37343 11.3335 5.83368V15.0003H9.52385C9.40072 14.6521 9.20077 14.3321 8.9346 14.0659C8.46575 13.5971 7.82987 13.3337 7.16683 13.3337C6.50379 13.3337 5.8679 13.5971 5.39906 14.0659C5.13289 14.3321 4.93294 14.6521 4.80981 15.0003H4.66683V13.3337C4.66683 12.8734 4.29373 12.5003 3.8335 12.5003C3.37326 12.5003 3.00016 12.8734 3.00016 13.3337V15.0003C3.00016 15.4424 3.17576 15.8663 3.48832 16.1788C3.80088 16.4914 4.2248 16.667 4.66683 16.667H4.80981C4.93294 17.0152 5.13289 17.3353 5.39906 17.6014C5.8679 18.0703 6.50379 18.3337 7.16683 18.3337C7.82987 18.3337 8.46575 18.0703 8.9346 17.6014C9.20077 17.3353 9.40072 17.0152 9.52385 16.667H11.3335C11.6286 16.667 11.9156 16.5887 12.1668 16.4437C12.418 16.5887 12.7051 16.667 13.0002 16.667H13.1431C13.2663 17.0152 13.4662 17.3353 13.7324 17.6014C14.2012 18.0703 14.8371 18.3337 15.5002 18.3337C16.1632 18.3337 16.7991 18.0703 17.2679 17.6014C17.5341 17.3353 17.7341 17.0152 17.8572 16.667H18.0002C18.4422 16.667 18.8661 16.4914 19.1787 16.1788C19.4912 15.8663 19.6668 15.4424 19.6668 15.0003V11.1785C19.6667 10.7365 19.4911 10.3126 19.1785 10.0001L16.3336 7.15524C16.0211 6.84271 15.5971 6.66709 15.1552 6.66699H13.0002C13.0002 6.47917 13.0002 6.15006 13.0002 5.83363C13.0002 5.3734 12.6271 5.00036 12.1668 5.00035ZM13.1431 15.0003H13.0002V8.33366L15.1551 8.33375L18.0002 11.1788V15.0003H17.8572C17.7341 14.6521 17.5341 14.3321 17.2679 14.0659C16.7991 13.5971 16.1632 13.3337 15.5002 13.3337C14.8371 13.3337 14.2012 13.5971 13.7324 14.0659C13.4662 14.3321 13.2663 14.6521 13.1431 15.0003ZM6.57757 15.2444C6.73385 15.0881 6.94582 15.0003 7.16683 15.0003C7.38784 15.0003 7.5998 15.0881 7.75608 15.2444C7.91236 15.4007 8.00016 15.6126 8.00016 15.8337C8.00016 16.0547 7.91236 16.2666 7.75608 16.4229C7.5998 16.5792 7.38784 16.667 7.16683 16.667C6.94582 16.667 6.73385 16.5792 6.57757 16.4229C6.42129 16.2666 6.3335 16.0547 6.3335 15.8337C6.3335 15.6126 6.42129 15.4007 6.57757 15.2444ZM14.9109 15.2444C15.0672 15.0881 15.2791 15.0003 15.5002 15.0003C15.7212 15.0003 15.9331 15.0881 16.0894 15.2444C16.2457 15.4007 16.3335 15.6126 16.3335 15.8337C16.3335 16.0547 16.2457 16.2666 16.0894 16.4229C15.9331 16.5792 15.7212 16.667 15.5002 16.667C15.2791 16.667 15.0672 16.5792 14.9109 16.4229C14.7546 16.2666 14.6668 16.0547 14.6668 15.8337C14.6668 15.6126 14.7546 15.4007 14.9109 15.2444Z" fill="#4D4D4D"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M3.8335 1.66699C4.29373 1.66699 4.66683 2.04009 4.66683 2.50033V3.33366H7.16683V2.50033C7.16683 2.04009 7.53993 1.66699 8.00016 1.66699C8.4604 1.66699 8.8335 2.04009 8.8335 2.50033V3.33366C8.8335 3.38076 8.82959 3.42694 8.82208 3.47191C9.79903 3.81186 10.5002 4.74088 10.5002 5.83366V9.16699C10.5002 10.5477 9.38087 11.667 8.00016 11.667H3.8335C2.45278 11.667 1.3335 10.5477 1.3335 9.16699V5.83366C1.3335 4.74088 2.03463 3.81186 3.01158 3.47191C3.00407 3.42694 3.00016 3.38076 3.00016 3.33366V2.50033C3.00016 2.04009 3.37326 1.66699 3.8335 1.66699ZM3.8335 5.00033C3.37326 5.00033 3.00016 5.37342 3.00016 5.83366V9.16699C3.00016 9.62723 3.37326 10.0003 3.8335 10.0003H8.00016C8.4604 10.0003 8.8335 9.62723 8.8335 9.16699V5.83366C8.8335 5.37342 8.4604 5.00033 8.00016 5.00033H3.8335ZM5.50016 7.50033C5.50016 7.04009 5.87326 6.66699 6.3335 6.66699H7.16683C7.62707 6.66699 8.00016 7.04009 8.00016 7.50033V8.33366C8.00016 8.7939 7.62707 9.16699 7.16683 9.16699H6.3335C5.87326 9.16699 5.50016 8.7939 5.50016 8.33366V7.50033Z" fill="#4D4D4D"/> </g> </g> </svg>';
      } else if (cargoType.toLowerCase() === 'plane') {
        return '<svg width="20" height="20" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"> <g id="Group 1972"> <g id="Vector"> <path d="M3.89746 12.2751C3.20089 12.3631 2.70551 13.0658 3.26567 13.4891C3.39064 13.5835 3.52896 13.6591 3.67531 13.7093L5.53665 14.3485L6.17576 16.2098C6.36248 16.7536 6.8163 17.1628 7.37647 17.2923C7.93664 17.4219 8.52404 17.2536 8.9306 16.8471L9.51986 16.2578C9.89378 15.8839 10.0681 15.3547 9.98954 14.8318L9.82287 13.7218L10.1767 13.368L11.4429 15.9345C11.6806 16.4164 12.136 16.7541 12.6662 16.8416C13.1963 16.9291 13.7361 16.7556 14.1161 16.3757L15.0589 15.4328C15.4495 15.0422 15.6212 14.4834 15.5173 13.9409L14.5669 8.9778L16.5351 7.00959C17.4841 6.06057 17.6916 4.3948 16.5909 3.29418C15.4903 2.19356 13.8245 2.40099 12.8755 3.35L11.2124 5.0314C10.9737 5.27267 10.8399 5.59833 10.8399 5.93768C10.8399 6.55597 11.2883 6.93451 11.8236 6.62516C12.0158 6.51411 12.1774 6.40426 12.2463 6.33536L14.054 4.52852C14.4453 4.13725 15.052 4.11232 15.4124 4.47269C15.7728 4.83307 15.7479 5.43982 15.3566 5.83108L13.0761 8.11155C12.8808 8.30685 12.795 8.58625 12.8469 8.85753L13.8804 14.2543L12.9375 15.1971L11.157 11.5879C10.9045 11.0761 10.2239 10.9638 9.82038 11.3673L8.34709 12.8406C8.16013 13.0275 8.07299 13.2921 8.11225 13.5536L8.34135 15.0793L7.75209 15.6685L6.84841 13.0367L4.43317 12.3189C4.25957 12.2673 4.07714 12.2524 3.89746 12.2751Z" fill="#4D4D4D"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M3.1665 0.666992C3.62674 0.666992 3.99984 1.04009 3.99984 1.50033V2.33366H6.49984V1.50033C6.49984 1.04009 6.87293 0.666992 7.33317 0.666992C7.79341 0.666992 8.1665 1.04009 8.1665 1.50033V2.33366C8.1665 2.38076 8.1626 2.42694 8.15509 2.47191C9.13204 2.81186 9.83317 3.74088 9.83317 4.83366V8.16699C9.83317 9.5477 8.71388 10.667 7.33317 10.667H3.1665C1.78579 10.667 0.666504 9.5477 0.666504 8.16699V4.83366C0.666504 3.74088 1.36763 2.81186 2.34459 2.47191C2.33708 2.42694 2.33317 2.38076 2.33317 2.33366V1.50033C2.33317 1.04009 2.70627 0.666992 3.1665 0.666992ZM3.1665 4.00033C2.70627 4.00033 2.33317 4.37342 2.33317 4.83366V8.16699C2.33317 8.62723 2.70627 9.00033 3.1665 9.00033H7.33317C7.79341 9.00033 8.1665 8.62723 8.1665 8.16699V4.83366C8.1665 4.37342 7.79341 4.00033 7.33317 4.00033H3.1665ZM4.83317 6.50033C4.83317 6.04009 5.20627 5.66699 5.6665 5.66699H6.49984C6.96007 5.66699 7.33317 6.04009 7.33317 6.50033V7.33366C7.33317 7.7939 6.96007 8.16699 6.49984 8.16699H5.6665C5.20627 8.16699 4.83317 7.7939 4.83317 7.33366V6.50033Z" fill="#4D4D4D"/> </g> </g> </svg>';
      } else {
        return "";
      }
    }
  }

  get columns() {
    return [
      {
        name: "No. Kargo",
        styleHead: "w-64 text-left text-sm",
        render: (item: NeedToSTIDestDel, index: number) => {
          return `<div class="text-gray-lp-300 gap-x-1 flex flex-row items-center text-sm">
          ${this.handleIconCargo(item.cargoType)}
          ${item.cargoNo || "-"}
          </div>`;
        },
      },
      {
        name: "No. STT",
        styleHead: "w-50 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-gray-lp-300 text-sm">${item.sttNo}</div>`;
        },
      },
      {
        name: "No. Referensi",
        styleHead: "w-40 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-gray-lp-300 text-sm break-words">${item.refNo ||
            "-"}</div>`;
        },
      },
      {
        name: "Status Terakhir",
        styleHead: "w-40 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-sm text-gray-lp-300 px-2 bg-gray-lp-200 font-medium rounded whitespace-no-wrap">${item.sttLastStatusId?.replace("_", " ")}</div>`;
        },
      },
      {
        name: "Jenis Pengiriman",
        styleHead: "w-40 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-sm text-gray-lp-300 px-2 bg-gray-lp-200 font-medium rounded">${item.sttProductType}</div>`;
        },
      },
      {
        name: "Total Koli",
        styleHead: "w-32 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-gray-lp-300 text-sm">${item.sttTotalPiece}</div>`;
        },
      },
      {
        name: "Total Berat",
        styleHead: "w-40 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-gray-lp-300 text-sm">${convertDecimalWithComma(
            item.sttGrossWeight,
            2
          )} kg</div>`;
        },
      },
      {
        name: "Kota Asal",
        styleHead: "w-32 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="text-gray-lp-300 font-medium text-sm px-2 bg-gray-lp-200 rounded">${item.sttOriginCityId}</div>`;
        },
      },
      {
        name: "Tanggal Update Status",
        styleHead: "w-64 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return `<div class="flex flex-col whitespace-no-wrap">
              <div class="text-sm text-gray-lp-300">${formatDateNormal(
                item.sttUpdatedAt,
                "DD MMMM YYYY, HH:mm"
              )}</div>
              <div class="text-sm text-gray-lp-600">${ellipsisString(item.sttUpdatedBy ||
                "-", 25)}</div>
            </div>`;
        },
      },
      {
        name: "Batas Waktu",
        styleHead: "w-48 text-left text-sm",
        render: (item: NeedToSTIDestDel) => {
          return item.deadline.toLowerCase() === "telat"
            ? `<div class="text-sm text-red-lp-510 bg-red-lp-600 rounded-full font-medium px-3 py-1">${item.deadline}</div>`
            : item.deadline === ""
            ? `<div class="text-sm font-medium px-3 py-1">-</div>`
            : `<div class="text-sm text-green-lp-400 bg-green-lp-300 rounded-full font-medium px-3 py-1">${item.deadline}</div>`;
        },
      },
    ];
  }

  isOpenSelectCargoType = false;

  onOpenSelectCargoType() {
    this.isOpenSelectCargoType = true;
  }

  onCloseSelectCargoType() {
    this.isOpenSelectCargoType = false;
  }

  cargoTypeCache = "";
  onSelectSelectCargoType(name: string, value: string) {
    this.onCloseSelectCargoType();
    this.parameters.cargoType = value;
    this.isOpenSelectCargoType = false;
  }

  get cargoTypes() {
    return [
      {
        name: "Pilih Tipe Kargo",
        value: "",
      },
      {
        name: "Pesawat",
        value: "plane",
      },
      {
        name: "Truk",
        value: "truck",
      },
      {
        name: "Kapal",
        value: "ship",
      },
    ];
  }

  onSearch(val: string) {
    this.parameters.search = val;
    this.controller.setFirstPageSTTDue();
    this.fetchSttDueList();
  }

  async fetchSttDueList() {
    const payload = new RequestListNeedToSTIDestDel({
      page: this.controller.listStiDestNeedToDel.pagination.page,
      limit: this.controller.listStiDestNeedToDel.pagination.limit,
      isTotalData: true,
      search: this.parameters.search,
      deadline: this.deadlinePayload,
      cargoType: this.cargoTypeCache,
      sttStatus: this.sttStatusCache.toString(),
    });
    await this.controller.getListSTIDestNeedToDel(payload);
  }

  fetchSummary() {
    this.controller.getSummarySTIDestNeedToDel();
  }

  downloadExcel() {
    this.controller.getDownloadExcelSTIDestNeedToDel();
  }
}
</script>
<style scoped>
.btn-filter {
  @apply border border-gray-lp-400 px-4 flex flex-row gap-1 text-sm text-gray-lp-600 justify-center items-center;

  border-radius: 5px;
}

.btn-filter .counter {
  @apply flex justify-center items-center font-semibold text-white h-4 bg-red-lp-100 rounded-full;

  padding-right: 6px;
  padding-left: 6px;
  font-size: 8px;
}

.btn-filter.filter-active {
  @apply border-red-lp-100 bg-red-lp-50 text-red-lp-100;
}

::v-deep .stt-due-list-search input {
  height: 40px;

  @media (min-width: 1440px) {
    height: 43px;
  }
}
</style>