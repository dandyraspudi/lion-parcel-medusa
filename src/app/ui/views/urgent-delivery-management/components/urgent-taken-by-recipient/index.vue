<template>
  <section class="pt-4">
    <div class="flex flex-row justify-between">
      <div class="flex flex-row w-3/4">
        <Search
          placeholder="Cari no. STT"
          :value="parameters.search"
          :onInput="onSearch"
          :onClear="clearSearch"
          class="w-300px"
        />
        <lp-button
          id="btnSort"
          title="Urutkan"
          icon="sort-filter"
          :textColor="sortButtonStyle.textColor"
          :customClass="sortButtonStyle.customClass"
          :color="sortButtonStyle.color"
          outline
          small
          @click="onSort"
          class="w-300px"
        />
      </div>
    </div>
    <div class="pt-2">
      <TableV2
        v-if="listData.data.length"
        v-model:pagination="listData.pagination"
        :loading="apiListData.loading"
        :columns="columns"
        :data="listData.data"
        paginationStyle="v3"
        pinnedSubstractHeight="300px"
        isDetailAble
        @click="goDetail"
        @request="fetchList"
        :onTryAgain="fetchList"
        :errorCause="apiListData.errorType"
        :customButtonAction="customButton"
      />
      <EmptyState
        v-if="!listData.data.length"
        :customHeaderMessage="emptyStateData.headerMessage"
        :customMessage="emptyStateData.message"
        :icon="emptyStateData.icon"
      />
    </div>
  </section>
</template>

<script lang="ts">
import {
  formatDate,
  formatPhoneNumber,
  parsingErrorResponse,
} from "@/app/infrastructures/misc/Utils";
import { UrgentDeliveryManagementController } from "@/app/ui/controllers/UrgentDeliveryManagementController";
import router from "@/app/ui/router";
import { ApiStateData } from "@/domain/entities/Api";
import { PaginationV2 } from "@/domain/entities/Pagination";
import {
  UrgentDeliveryManagementHALListRequest,
  UrgentDeliveryManagementTakenByRecipient,
  UrgentDeliveryManagementTakenByRecipientList,
} from "@/domain/entities/UrgentDeliveryManagement";
import { debounce } from "lodash";
import { Options, Vue } from "vue-class-component";

@Options({})
export default class UrgentTakenByRecipient extends Vue {
  controller = UrgentDeliveryManagementController;
  parameters = {
    search: "",
    onSort: false,
  };

  listData = new UrgentDeliveryManagementTakenByRecipientList({});
  apiListData = new ApiStateData();

  columns = [
    {
      name: "No",
      styleHead: "w-16 text-left text-14px whitespace-nowrap",
      render: (_: UrgentDeliveryManagementTakenByRecipient, i: number) =>
        `<span class="font-normal text-black-lp-300 whitespace-nowrap">${i +
          1 +
          this.listData.pagination.limit *
            (this.listData.pagination.page - 1)}</span>`,
    },
    {
      name: "No. STT",
      styleHead: "w-56 text-left text-14px whitespace-nowrap",
      render: (item: UrgentDeliveryManagementTakenByRecipient) =>
        `<div class="flex flex-row gap-1 text-sm text-black-lp-100 items-center">
            <div>
              ${item.pdSttNo}
            </div>
            ${item.sttIsCod ? this.handleStatusSTTCOD() : ""}
          </div>`,
    },
    {
      name: "Jenis Pengiriman",
      styleHead: "w-52 text-left text-14px whitespace-nowrap",
      render: (item: UrgentDeliveryManagementTakenByRecipient) =>
        `<div class="text-gray-lp-300 flex">
                    <div class="rounded px-2 py-0 bg-gray-lp-200"> ${item.sttProductType} </div> </div>`,
    },
    {
      name: "Status Terakhir",
      styleHead: "w-40 text-left text-14px whitespace-nowrap",
      render: (item: UrgentDeliveryManagementTakenByRecipient) =>
        `<div class="font-normal text-sm text-black-lp-100">${item.sttLastStatusId}</div>`,
    },
    {
      name: "Atur",
      key: "actionable_column",
      styleHead: "w-40 text-left text-14px",
      showButton: (item: any) => true,
    },
  ];

  formatPhoneNumber(item: UrgentDeliveryManagementTakenByRecipient) {
    return formatPhoneNumber(
      `${item.sttRecipientPhone}`
    ).replace("62", "0").replace("+", "");
  }

  customButton = {
    outline: false,
    title: "Update POD",
    textColor: "white",
    color: "red-lp-100",
    small: false,
    customClass: "whitespace-no-wrap",
    disabled: false,
    clickFunction: (item: UrgentDeliveryManagementTakenByRecipient) => this.goDetail(item)
  };

  mounted(): void {
    this.fetchList(true);
    this.apiListData.loading = true;
  }

  handleStatusSTTCOD() {
    return `<div class='ml-2'><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path d="M23.9772 16.3284C23.9772 20.7997 20.3525 24.4244 15.8812 24.4244C11.4099 24.4244 7.78516 20.7997 7.78516 16.3284C7.78516 11.8571 11.4099 8.23242 15.8812 8.23242C20.3525 8.23242 23.9772 11.8571 23.9772 16.3284Z" fill="#B82025"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M15.8813 8.36158C11.4812 8.36158 7.91431 11.9285 7.91431 16.3285C7.91431 20.7286 11.4812 24.2955 15.8813 24.2955C20.2813 24.2955 23.8482 20.7286 23.8482 16.3285C23.8482 11.9285 20.2813 8.36158 15.8813 8.36158ZM7.65625 16.3285C7.65625 11.786 11.3387 8.10352 15.8813 8.10352C20.4238 8.10352 24.1063 11.786 24.1063 16.3285C24.1063 20.8711 20.4238 24.5536 15.8813 24.5536C11.3387 24.5536 7.65625 20.8711 7.65625 16.3285Z" fill="black"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M17.0747 12.2768C17.0747 12.1489 17.0986 12.0262 17.1426 11.9121H13.0963C12.5019 11.9121 11.9866 12.2892 11.8549 12.8205L11.1759 15.559H10.3115C10.0917 15.559 9.91362 15.7222 9.91362 15.9236C9.91362 16.1251 10.0917 16.2883 10.3115 16.2883H10.9951L10.8143 17.0177H8.7201C8.50038 17.0177 8.32227 17.181 8.32227 17.3824C8.32227 17.5838 8.50038 17.7471 8.7201 17.7471H10.6334L10.2636 19.2389C10.1777 19.585 10.2684 19.9482 10.51 20.2256C10.7516 20.503 11.1178 20.6645 11.505 20.6645H17.3102C17.9096 20.6645 18.4278 20.2813 18.5545 19.7443L19.7164 14.8218C19.1247 14.757 18.666 14.2953 18.666 13.7355C18.666 13.6077 18.69 13.4849 18.734 13.3708H18.2682C17.609 13.3708 17.0747 12.881 17.0747 12.2768ZM14.1125 14.2461H17.2472L16.2831 18.3306H13.0999L14.1125 14.2461Z" fill="white"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M17.8704 12.2768C17.8704 12.0754 18.0485 11.9121 18.2682 11.9121L29.3281 11.9121C29.7039 11.9121 30.0604 12.0643 30.3023 12.3279C30.5442 12.5915 30.6467 12.9396 30.5824 13.2789L29.3655 19.6974C29.2595 20.2564 28.7302 20.6645 28.1112 20.6645H19.8596L21.3514 14.1002H19.8596C19.6398 14.1002 19.4617 13.9369 19.4617 13.7355C19.4617 13.5341 19.6398 13.3708 19.8596 13.3708H21.4509C21.4731 13.3708 21.4949 13.3725 21.5161 13.3757L21.683 12.6415H18.2682C18.0485 12.6415 17.8704 12.4782 17.8704 12.2768ZM22.777 18.3306L23.7053 14.2461H27.8147L27.0403 18.3306H22.777Z" fill="white"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M13.0964 12.0413C12.5542 12.0413 12.0961 12.3846 11.9803 12.8516L11.277 15.6881H10.3116C10.1523 15.6881 10.0428 15.804 10.0428 15.9238C10.0428 16.0436 10.1523 16.1594 10.3116 16.1594H11.1602L10.9153 17.1469H8.72023C8.56097 17.1469 8.45142 17.2627 8.45142 17.3825C8.45142 17.5023 8.56097 17.6182 8.72023 17.6182H10.7985L10.3889 19.2701C10.3136 19.5739 10.3925 19.8941 10.6074 20.141C10.8231 20.3886 11.153 20.5356 11.5051 20.5356H17.3103C17.8572 20.5356 18.3177 20.1867 18.429 19.7148L19.5591 14.927C18.9804 14.8023 18.5371 14.3231 18.5371 13.7357C18.5371 13.6551 18.5456 13.5763 18.5617 13.5H18.2683C17.5487 13.5 16.9458 12.9628 16.9458 12.2769C16.9458 12.1963 16.9542 12.1175 16.9703 12.0413H13.0964ZM11.7298 12.7895C11.8774 12.194 12.4499 11.7832 13.0964 11.7832H17.3308L17.2631 11.9587C17.2247 12.0583 17.2039 12.1653 17.2039 12.2769C17.2039 12.7995 17.6696 13.2419 18.2683 13.2419H18.9221L18.8545 13.4174C18.8161 13.517 18.7952 13.6241 18.7952 13.7357C18.7952 14.2202 19.1945 14.6349 19.7306 14.6937L19.8756 14.7096L18.6802 19.7741C18.5381 20.3762 17.9622 20.7937 17.3103 20.7937H11.5051C11.0828 20.7937 10.6803 20.6176 10.4128 20.3104C10.1447 20.0025 10.0421 19.5965 10.1384 19.208L10.4686 17.8762H8.72023C8.44004 17.8762 8.19336 17.6655 8.19336 17.3825C8.19336 17.0995 8.44004 16.8888 8.72023 16.8888H10.7134L10.8303 16.4175H10.3116C10.0314 16.4175 9.78471 16.2068 9.78471 15.9238C9.78471 15.6408 10.0314 15.4301 10.3116 15.4301H11.0751L11.7298 12.7895ZM17.7415 12.2769C17.7415 11.9939 17.9881 11.7832 18.2683 11.7832L29.3282 11.7832C29.7381 11.7832 30.1298 11.9491 30.3975 12.2408C30.6658 12.5331 30.7815 12.9221 30.7093 13.3031L29.4924 19.7215C29.3734 20.349 28.7844 20.7937 28.1113 20.7937H19.698L21.1899 14.2294H19.8597C19.5795 14.2294 19.3328 14.0187 19.3328 13.7357C19.3328 13.4526 19.5795 13.2419 19.8597 13.2419H21.4143L21.5215 12.7706H18.2683C17.9881 12.7706 17.7415 12.5599 17.7415 12.2769ZM18.2683 12.0413C18.1091 12.0413 17.9995 12.1571 17.9995 12.2769C17.9995 12.3967 18.1091 12.5126 18.2683 12.5126H21.8448L21.6155 13.5213L21.497 13.5034C21.4821 13.5012 21.4668 13.5 21.451 13.5H19.8597C19.7004 13.5 19.5909 13.6159 19.5909 13.7357C19.5909 13.8555 19.7004 13.9713 19.8597 13.9713H21.5132L20.0213 20.5356H28.1113C28.6763 20.5356 29.1458 20.1641 29.2388 19.6735L30.4557 13.255C30.5122 12.9573 30.4229 12.6501 30.2074 12.4152C29.9913 12.1798 29.6699 12.0413 29.3282 12.0413L18.2683 12.0413ZM14.0117 14.1172H17.4104L16.3854 18.4597H12.9351L14.0117 14.1172ZM14.2136 14.3753L13.2649 18.2017H16.1811L17.0843 14.3753H14.2136ZM23.6025 14.1172H27.9706L27.1473 18.4597H22.6155L23.6025 14.1172ZM23.8084 14.3753L22.9388 18.2017H26.9335L27.659 14.3753H23.8084Z" fill="black"/>
  <path d="M3.65114 11.9121C3.03214 11.9121 2.50285 12.3202 2.39686 12.8793L1.17994 19.2977C1.1156 19.6371 1.2181 19.9852 1.45999 20.2488C1.70188 20.5124 2.05845 20.6645 2.43422 20.6645H8.72005L9.20185 18.3306H3.94764L4.72205 14.2461H7.7564L7.52654 15.1943H9.91356L10.7092 11.9121H3.65114Z" fill="white"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M3.65128 12.0413C3.08633 12.0413 2.6168 12.4128 2.52377 12.9034L1.30686 19.3219C1.25042 19.6196 1.33969 19.9268 1.5552 20.1617C1.7713 20.3971 2.09268 20.5356 2.43436 20.5356H8.61507L9.0436 18.4597H3.79198L4.61532 14.1172H7.92058L7.69072 15.0654H9.81221L10.5453 12.0413H3.65128ZM2.27022 12.8554C2.38918 12.2279 2.97823 11.7832 3.65128 11.7832H10.8734L10.0152 15.3234H7.36262L7.59248 14.3753H4.82905L4.10357 18.2017H9.36038L8.8253 20.7937H2.43436C2.0245 20.7937 1.63274 20.6278 1.36506 20.3361C1.09678 20.0438 0.981068 19.6549 1.05331 19.2738L2.27022 12.8554Z" fill="black"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M14.535 4.44762L14.534 4.44685C14.5103 4.42856 14.4815 4.41816 14.4517 4.41707C13.6484 4.38503 12.8438 4.46288 12.0599 4.64846L12.0573 4.64909L12.0547 4.64999C12.0211 4.6618 11.9931 4.68559 11.9759 4.71677C11.9588 4.74794 11.9537 4.78439 11.9618 4.81906C11.9699 4.85375 11.9906 4.88418 12.0199 4.9044C12.0493 4.9246 12.0851 4.93309 12.1204 4.92829L12.1229 4.92795L12.1253 4.92737C12.8838 4.7477 13.6624 4.67232 14.4396 4.70332L14.4407 4.70334C14.4707 4.70388 14.5 4.69503 14.5247 4.6781C14.5494 4.66118 14.5683 4.63698 14.5787 4.6089C14.5891 4.58081 14.5905 4.55017 14.5827 4.52125C14.5749 4.49232 14.5582 4.46655 14.535 4.44762ZM15.9531 4.89675L15.9549 4.89707C15.9862 4.90279 16.0185 4.89793 16.0467 4.88335C16.075 4.86878 16.0976 4.84528 16.1112 4.81655C16.1248 4.78782 16.1286 4.75539 16.1218 4.72432C16.1151 4.69322 16.0982 4.66528 16.0738 4.64488L16.0727 4.64403C16.0558 4.63063 16.036 4.62128 16.0149 4.61672C15.6632 4.53973 15.3071 4.48417 14.9484 4.45037C14.9295 4.44678 14.9101 4.44706 14.8913 4.45111C14.8715 4.45541 14.8527 4.46386 14.8363 4.4759C14.8199 4.48794 14.8063 4.5033 14.7962 4.52096C14.7862 4.53861 14.7799 4.55821 14.778 4.57847C14.776 4.59874 14.7783 4.61917 14.7848 4.63842C14.7913 4.65768 14.8019 4.67535 14.8158 4.69024C14.8297 4.70512 14.8466 4.71686 14.8653 4.72467C14.883 4.73202 14.902 4.73574 14.9211 4.73564C15.2682 4.76839 15.6128 4.82221 15.9531 4.89675ZM11.0264 5.48775C11.0268 5.39166 11.0088 5.29571 10.9724 5.20535C10.9036 5.03458 10.774 4.89583 10.6085 4.8158C10.443 4.73577 10.2533 4.72014 10.076 4.77189C9.89872 4.82364 9.7463 4.93911 9.6481 5.0961C9.5735 5.21535 9.53418 5.35215 9.53329 5.49069C9.53302 5.53447 9.53658 5.57842 9.54409 5.62205C9.57534 5.80379 9.67268 5.967 9.81737 6.08029C9.90062 6.14544 9.99688 6.192 10.0998 6.21687C10.2786 6.26005 10.4676 6.23529 10.6304 6.14736C10.7931 6.05943 10.9181 5.91455 10.9812 5.74061C11.0109 5.65876 11.026 5.5732 11.0264 5.48775ZM9.67231 6.26565C9.83862 6.39538 10.0427 6.46737 10.2541 6.47096C10.4655 6.47454 10.6728 6.40954 10.8451 6.2857C11.0174 6.16188 11.1455 5.98584 11.2103 5.78387C11.2751 5.58189 11.2731 5.36473 11.2046 5.16484C11.1361 4.96493 11.0046 4.79306 10.8299 4.67489C10.6552 4.55673 10.4466 4.49866 10.2354 4.50933C10.0242 4.51999 9.8216 4.59879 9.65793 4.73388C9.49427 4.86895 9.37819 5.05312 9.32705 5.25889C9.28095 5.4428 9.28901 5.63581 9.35029 5.81453C9.41156 5.99324 9.5234 6.14997 9.67231 6.26565ZM8.47217 6.56196C8.46411 6.55036 8.45433 6.54005 8.44318 6.53139C8.41901 6.51248 8.38941 6.50188 8.35873 6.50109C8.32807 6.50031 8.29798 6.50936 8.2728 6.52686L8.27168 6.52766C6.99611 7.4657 5.9754 8.70967 5.30432 10.1441L5.30312 10.1469C5.28975 10.1804 5.28942 10.2179 5.30239 10.2517C5.31536 10.2855 5.34066 10.3131 5.37321 10.329C5.40577 10.3449 5.4431 10.3477 5.47772 10.3372C5.51234 10.3267 5.54175 10.3035 5.56015 10.2724L5.56143 10.2703L5.56249 10.268C6.21228 8.87703 7.20128 7.67058 8.43757 6.76076C8.46806 6.73875 8.48881 6.70571 8.49537 6.66867C8.50195 6.63151 8.49359 6.59305 8.47217 6.56196Z" fill="black"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M18.1792 27.8306L18.1803 27.8313C18.205 27.848 18.2344 27.8565 18.2643 27.8557C19.0679 27.8356 19.8658 27.7058 20.636 27.4698L20.6386 27.469L20.6411 27.468C20.6739 27.454 20.7003 27.4285 20.7154 27.3962C20.7305 27.364 20.7332 27.3273 20.7229 27.2932C20.7126 27.2591 20.69 27.2301 20.6594 27.2118C20.6288 27.1936 20.5925 27.1874 20.5576 27.1945L20.5551 27.195L20.5527 27.1958C19.8075 27.4242 19.0354 27.5498 18.2578 27.5693L18.2567 27.5693C18.2268 27.5707 18.198 27.5815 18.1745 27.5999C18.1509 27.6184 18.1337 27.6438 18.1251 27.6725C18.1166 27.7012 18.1171 27.7319 18.1268 27.7602C18.1365 27.7886 18.1548 27.8132 18.1792 27.8306ZM16.7349 27.4743L16.7331 27.4741C16.7016 27.4704 16.6697 27.4774 16.6424 27.4937C16.6152 27.5101 16.5941 27.535 16.5824 27.5646C16.5707 27.5941 16.569 27.6267 16.5778 27.6573C16.5865 27.6879 16.6052 27.7147 16.6309 27.7335L16.632 27.7342C16.6497 27.7465 16.67 27.7546 16.6914 27.7578C17.0473 27.8118 17.4063 27.8442 17.7665 27.8547C17.7856 27.857 17.8049 27.8555 17.8234 27.8502C17.8429 27.8446 17.8611 27.835 17.8766 27.8219C17.8922 27.8088 17.9049 27.7926 17.9137 27.7743C17.9226 27.7561 17.9276 27.7361 17.9282 27.7158C17.9289 27.6954 17.9252 27.6752 17.9175 27.6564C17.9098 27.6376 17.8981 27.6206 17.8833 27.6067C17.8685 27.5927 17.8508 27.5821 17.8316 27.5755C17.8135 27.5694 17.7943 27.5669 17.7752 27.5682C17.4267 27.558 17.0793 27.5266 16.7349 27.4743ZM21.613 26.5653C21.6188 26.6613 21.643 26.7558 21.6852 26.8437C21.7649 27.0096 21.9033 27.1397 22.0736 27.2088C22.2439 27.2779 22.4342 27.2813 22.6078 27.2181C22.7814 27.155 22.926 27.0299 23.0138 26.8669C23.0805 26.743 23.1109 26.604 23.1028 26.4657C23.1002 26.422 23.0938 26.3783 23.0835 26.3353C23.0406 26.156 22.9328 25.9994 22.7811 25.8957C22.6938 25.8361 22.5947 25.7959 22.4905 25.7777C22.3092 25.7462 22.1222 25.7832 21.9655 25.8815C21.8088 25.9798 21.6935 26.1324 21.6417 26.3101C21.6174 26.3937 21.6079 26.4801 21.613 26.5653ZM22.9139 25.7014C22.7395 25.5827 22.5311 25.5241 22.32 25.5342C22.1088 25.5443 21.9062 25.6226 21.7423 25.7573C21.5783 25.8921 21.4619 26.076 21.4103 26.2818C21.3587 26.4875 21.3748 26.7041 21.4561 26.8991C21.5374 27.0942 21.6797 27.2572 21.8618 27.3638C22.0438 27.4704 22.2557 27.5148 22.4658 27.4905C22.6759 27.4661 22.8729 27.3744 23.0275 27.229C23.182 27.0836 23.2859 26.8923 23.3236 26.6836C23.3577 26.4971 23.3372 26.305 23.2644 26.1307C23.1917 25.9563 23.07 25.8071 22.9139 25.7014ZM24.0923 25.3279C24.1011 25.339 24.1115 25.3486 24.1232 25.3565C24.1485 25.3738 24.1788 25.3825 24.2094 25.3813C24.2401 25.3801 24.2695 25.3691 24.2935 25.35L24.2946 25.3492C25.5067 24.3304 26.4447 23.023 27.0214 21.5481L27.0224 21.5452C27.0336 21.5108 27.0315 21.4735 27.0164 21.4406C27.0012 21.4076 26.9742 21.3817 26.9407 21.368C26.9072 21.3543 26.8697 21.3538 26.8358 21.3666C26.802 21.3793 26.7741 21.4043 26.7578 21.4366L26.7567 21.4388L26.7557 21.4412C26.1974 22.8713 25.2887 24.1393 24.1139 25.1273C24.0849 25.1512 24.0664 25.1855 24.0622 25.2229C24.0581 25.2604 24.0689 25.2983 24.0923 25.3279Z" fill="black"/>
</svg> 
</div>`;
  }

  onSort = debounce(() => {
    this.parameters.onSort = !this.parameters.onSort;
    this.fetchList(true);
  }, 250);

  async fetchList(filter = false) {
    this.apiListData.loading = true;
    try {
      if (filter) {
        this.listData.pagination.page = 1;
      }
      const resp = await UrgentDeliveryManagementController.getUrgentDeliveryManagementTakenRecipient(
        new UrgentDeliveryManagementHALListRequest({
          sortBy: this.parameters.onSort ? "asc" : "desc",
          sttNo: this.parameters.search,
          page: this.listData.pagination.page,
          limit: 20,
          isTotalData: true,
        })
      );
      this.listData = new UrgentDeliveryManagementTakenByRecipientList({
        pagination: new PaginationV2({
          page: resp.pagination.page,
          limit: resp.pagination.limit,
          totalData: resp.pagination.totalData,
        }),
        data: resp.data,
      });
    } catch (error) {
      this.apiListData.errorType = parsingErrorResponse(error).type;
    } finally {
      this.apiListData.loading = false;
    }
  }

  onSearch = debounce((value: string) => {
    if (!value.length || value.length >= 3) {
      this.parameters.search = value;
      this.fetchList(true);
    }
  }, 250);

  clearSearch() {
    this.parameters.search = "";
    this.fetchList(true);
  }

  getCreatedAtFormatDate(date: string): string {
    return formatDate(date);
  }

  get sortButtonStyle() {
    return this.parameters.onSort
      ? {
          textColor: "red-lp-300",
          customClass: "w-full mr-4 bg-red-lp-1300 btn-active",
          color: "red-lp-300",
        }
      : {
          textColor: "gray-lp-500",
          customClass: "w-full mr-4",
          color: "",
        };
  }

  get emptyStateData(): {
    headerMessage: string;
    message: string;
    icon: string;
  } {
    if (this.parameters.search.length) {
      return {
        headerMessage: "Filter tidak ditemukan",
        message: "Cek dan atur ulang filter yang Anda cari.",
        icon: "noData_filter",
      };
    } else {
      return {
        headerMessage: "Belum ada kiriman penting",
        message: "Yuk! Mulai masukkan/scan nomor STT pada menu STI DEST.",
        icon: "noData_empty",
      };
    }
  }

  goDetail(item: UrgentDeliveryManagementTakenByRecipient) {
    UrgentDeliveryManagementController.setSttInfo({sttId: item.sttId, sttNo: item.pdSttNo});
    router.push(
      `/urgent-delivery-management/taken-by-recipient/${item.pdSttNo}`
    );
  }
}
</script>
<style class="sass" scoped>
::v-deep #btnSort span {
  @apply flex flex-row justify-between w-full font-normal;
}

::v-deep #btnSort.btn-active {
  background-color: #fee8e8;
}

::v-deep #btnSort.btn-active span {
  font-weight: 600;
}

::v-deep #btnSort.btn-active span img {
  transform: rotateX(180deg);
  filter: invert(50);
}

::v-deep tr:has(.today) {
  @apply bg-red-lp-1300 hover:bg-red-lp-1300;
}

::v-deep tr:has(.overdue) {
  @apply bg-yellow-lp-400 hover:bg-yellow-lp-400;
}

::v-deep tr:has(.normal) {
  @apply bg-white hover:bg-white;
}

thead tr {
  @apply bg-white;
}
</style>
