<template>
  <div class="flex h-screen flex-col bg-gray-lp-1000 gap-y-4">
    <!-- Header -->
    <div
      class="bg-white flex flex-col border-b border-gray-lp-400 px-8 pb-4 gap-y-4"
    >
      <Breadcrumb />

      <div class="flex flex-row h-6">
        <img
          src="@/app/ui/assets/svg/arrow-left.svg"
          @click="onBack"
          class="w-5 mr-3 cursor-pointer"
          alt="back"
        />
        <div
          class="flex flex-row items-center font-semibold text-20px mr-4 text-black-lp-200 title-layout"
        >
          Laporkan kendala
        </div>
      </div>
    </div>

    <!-- Main Content Area -->
    <div class="flex flex-1 gap-x-4 p-10 pt-0 overflow-hidden">
      <div class="w-11/20 flex flex-col overflow-hidden">
        <div
          class="bg-white rounded-2xl shadow grow overflow-y-auto px-4 py-4 flex flex-col gap-y-4"
        >
          <DataWrapper label="Jenis Kendala">
            <div class="flex gap-x-2 p-2 bg-gray-lp-100 rounded-lg mt-2">
              <div
                v-for="item in typeList"
                :key="item.value"
                class="w-1/2 py-3 text-center"
                :class="{
                  'bg-white rounded-lg shadow-outer': form.type === item.value,
                  'cursor-pointer': form.type !== item.value
                }"
                @click="() => onChangeType(item)"
              >
                {{ item.name }}
              </div>
            </div>
          </DataWrapper>

          <DataWrapper
            label="No. STT/shipment id"
            :optional="form.type === getPusatResolusiV2Type.systemPenalty"
          >
            <div class="w-full flex flex-col">
              <LpInput
                placeholder="Masukkan nomor STT/shipment id"
                v-model="form.sttNoShipmentNo"
                @update:model-value="onChangeSttNoShipmentNo"
                :customStyle="
                  `padding-right: ${
                    sttShipmentDetail.sttLastStatus ? '300px' : '200px'
                  };`
                "
                class="mt-1"
                :error="!!sttShipmentDetail.message"
                :error-caption="sttShipmentDetail.message"
                :isErrorIconInput="false"
                :format="formatRefNumber"
              >
                <template #suffix>
                  <div
                    class="flex items-center absolute right-0 transform top-1/2 -translate-y-1/2 px-2.5"
                  >
                    <span class="text-blue-lp-500 text-xs">
                      Status terakhir:
                      <span class="font-bold">
                        {{ sttShipmentDetail.sttLastStatus || "-" }}
                      </span>
                    </span>

                    <div class="px-2.5">
                      <div class="h-5 bg-gray-lp-1600" style="width: 2px;" />
                    </div>

                    <button
                      class="flex items-center gap-x-1 text-sm font-medium"
                      :class="{
                        'text-red-lp-100 cursor-pointer': form.sttNoShipmentNo,
                        'text-gray-lp-600 cursor-not-allowed': !form.sttNoShipmentNo
                      }"
                      @click="() => onCheckStt(true)"
                      @mouseenter="toggleTooltipCheck($event)"
                      @mouseleave="toggleTooltipCheck($event)"
                      :disabled="!form.sttNoShipmentNo"
                    >
                      <Icons name="refresh" class="w-4" />

                      <span class="underline">
                        Cek
                      </span>
                    </button>

                    <OverlayPanel ref="opTooltip" appendTo="body">
                      <div
                        class="text-sm text-black-lp-300 font-medium font-montserrat"
                      >
                        Muat ulang
                      </div>
                    </OverlayPanel>
                  </div>
                </template>
              </LpInput>

              <div
                v-if="sttShipmentInfo"
                class="w-full border border-blue-lp-100 bg-blue-lp-600 rounded-lg py-2 flex flex-col gap-y-2 mt-2"
              >
                <div class="w-full flex flex-col gap-y-2 px-2.5">
                  <p class="text-base text-black-lp-300 font-semibold">
                    {{ sttShipmentInfo }}
                  </p>

                  <div
                    class="rounded-lg bg-blue-lp-100 px-2 py-1.5 flex items-center justify-between gap-x-4"
                  >
                    <div class="flex items-center gap-x-1.5 text-white text-sm">
                      <span> #{{ sttShipmentDetail.caseNumber }} </span>

                      <div class="w-1 h-1 bg-white rounded-full" />

                      <span> {{ sttShipmentDetail.categoryName }} </span>

                      <div class="w-1 h-1 bg-white rounded-full" />

                      <span>
                        {{ sttShipmentDetail.statusData?.label }}
                      </span>
                    </div>

                    <LpButton
                      v-if="
                        sttShipmentDetail.action ===
                          getPusatResolusiV2Action.VIEW_DETAIL
                      "
                      title="Lihat detail"
                      color="blue-lp-600"
                      textColor="blue-lp-100"
                      @click="() => toDetail(false)"
                    />
                  </div>
                </div>

                <CsInfo
                  v-if="
                    sttShipmentDetail.action !==
                      getPusatResolusiV2Action.VIEW_DETAIL
                  "
                  :isClaim="sttShipmentDetail.action === 'CLAIM'"
                  :sttNo="sttShipmentDetail.refNo"
                />
              </div>
            </div>
          </DataWrapper>

          <cardSTT
            v-if="!sttOrShipmentNoInLastSttOrShipmentList"
            @select="onSelectStt"
          />

          <DataWrapper label="Kategori kendala">
            <CustomDropdown
              v-model="form.category"
              @update:model-value="onSelectCategory"
              @update:isExpand="getListCategory"
              preventUnselect
              :selected-item="form.category"
              :options="listCategory"
              placeholder="Pilih kategori kendala"
              class="mt-2"
              :isDisabled="!!sttShipmentInfo"
              :disableBackground="!!sttShipmentInfo"
              :error="!!sttIssueCategory"
              :error-caption="sttIssueCategory"
            />
          </DataWrapper>

          <DataWrapper>
            <template #label>
              <div
                class="font-semibold flex flex-row items-center justify-between"
              >
                <div class="flex flex-row items-center gap-x-1">
                  <span>
                    Deskripsi
                  </span>

                  <span
                    v-if="!form.isDescRequired"
                    class="text-gray-lp-500 font-normal"
                  >
                    ({{ $t("optional") }})
                  </span>
                </div>

                <button
                  class="text-xs"
                  :class="{
                    'text-red-lp-100 cursor-pointer':
                      !sttShipmentInfo && form.description,
                    'text-gray-lp-600 cursor-not-allowed':
                      sttShipmentInfo || !form.description
                  }"
                  @click="onDeleteDescription"
                  :disabled="!!sttShipmentInfo || !form.description"
                >
                  Hapus deskripsi
                </button>
              </div>
            </template>

            <LpInput
              placeholder="Masukkan deskripsi"
              v-model="form.description"
              @focus="onCheckStt"
              class="mt-1"
              type="textarea"
              maxLength="500"
              showMaxLength
              :disableBackground="!!sttShipmentInfo"
              :disabled="!!sttShipmentInfo"
            />
          </DataWrapper>

          <DataWrapper
            label="Lampirkan File"
            :optional="!form.isAttachmentRequired"
          >
            <div class="flex items-center gap-x-4 mt-2">
              <div v-for="(_, index) in form.attachments" :key="index">
                <FilePicker
                  :ref="`attachment-${index}`"
                  :title="`Lampiran ${index + 1}`"
                  v-model:modelValue="form.attachments[index]"
                  @update:modelValue="onCheckStt"
                  :accept="acceptContentFlag"
                  :disabled="!!sttShipmentInfo"
                  :showDeleteIcon="index > 0"
                  @delete="() => onDeleteAttachment(index)"
                />
              </div>

              <LpButton
                v-if="form.attachments.length < 3"
                textColor="white"
                iconGroupHoverColor="white"
                iconV2
                iconLeft="plus-icon"
                rounded
                compact
                @click="onAddFile"
                :disabled="!!sttShipmentInfo"
              />
            </div>

            <p class="text-xs text-gray-lp-600 mt-2">
              Lampiran file berupa bukti file kendala. Cek panduan disamping.
              Maksimal 3 file: video (.mp4, .webm, .mov) hingga 200 MB, dokumen &
              gambar (.png, .jpg, .jpeg, .pdf, .docx, .csv, .xlsx, .xls) hingga
              5 MB
            </p>
          </DataWrapper>

          <LpButton
            title="Laporkan kendala"
            textColor="white"
            iconV2
            iconLeft="save"
            iconV2Fill
            iconGroupHoverColor="text-white"
            isWidthFull
            @click="onConfirmCreate"
            :disabled="disabled"
          />
        </div>
      </div>

      <!-- Right Column -->
      <div
        class="w-9/20 bg-white rounded-2xl py-4 flex flex-col overflow-hidden shadow"
      >
        <div class="grow overflow-y-auto px-4 h-max">
          <HowToReportCard />
        </div>
      </div>
    </div>
  </div>

  <Modal
    v-if="showResponseCreate"
    :title="responseCreateData.title"
    :message="responseCreateData.message"
    :image="responseCreateData.image"
    :textSuccess="responseCreateData.textSuccess"
    :onSubmit="responseCreateData.onSubmit"
    :textCancel="responseCreateData.textCancel"
    :onClose="responseCreateData.onClose"
    customWidth="708px"
    customWrapperButton="w-full"
    isButtonFull
  >
    <template #default>
      <div class="absolute top-3 right-3">
        <Icons
          name="close"
          class="w-5 text-gray-lp-600 cursor-pointer"
          @click="responseCreateData.onClose"
        />
      </div>
    </template>

    <template v-if="ticketDetail.action === getPusatResolusiV2Action.CS" #title>
      <p class="font-semibold text-gray-lp-300 mb-2 text-base">
        Kendala sudah dilaporkan, <br />
        tapi belum terdaftar di kategori kendala Genesis.
      </p>
    </template>

    <template #custom>
      <div class="flex flex-col gap-y-6">
        <card :isShadow="false" class="mt-3">
          <div class="flex py-2.5 divide-x divide-gray-lp-1600">
            <div
              v-if="
                ticketDetail.code !== pusatResolusiV2CodeResponseCreate['103']
              "
              class="flex flex-col gap-y-1 h-full px-2.5 w-1/3"
            >
              <p class="text-center text-xs text-gray-lp-800">
                No. kendala
              </p>

              <p
                class="flex items-center justify-center text-base text-black-lp-300 font-semibold"
              >
                <span
                  class="flex items-center justify-center break-all"
                  :style="
                    `overflow: hidden; display: -webkit-box;-webkit-box-orient: vertical; -webkit-line-clamp: 2;`
                  "
                >
                  {{ ticketDetail.caseNumber || "-" }}
                </span>

                <Chips
                  v-if="ticketDetail.statusData?.label && !ticketDetail.success"
                  rounded
                  :textColor="ticketDetail.statusData?.text"
                  :color="ticketDetail.statusData?.background"
                  weight="medium"
                  class="ml-1"
                >
                  <span
                    :style="
                      `overflow: hidden; display: -webkit-box;-webkit-box-orient: vertical; -webkit-line-clamp: 2;`
                    "
                  >
                    {{ ticketDetail.statusData?.label }}
                  </span>
                </Chips>
              </p>
            </div>

            <div
              class="flex flex-col gap-y-1 h-full px-2.5"
              :class="
                ticketDetail.code !== pusatResolusiV2CodeResponseCreate['103']
                  ? 'w-1/3'
                  : 'w-1/2'
              "
            >
              <p class="text-center text-xs text-gray-lp-800">
                No STT/shipment id
              </p>

              <p
                class="text-center text-base text-black-lp-300 font-semibold break-all"
                :style="
                  `overflow: hidden; display: -webkit-box;-webkit-box-orient: vertical; -webkit-line-clamp: 2;`
                "
              >
                {{ ticketDetail.refNo || ticketDetail.sttNo || "-" }}
              </p>
            </div>

            <div
              v-if="
                ticketDetail.code === pusatResolusiV2CodeResponseCreate['103']
              "
              class="w-1/2 flex flex-col gap-y-1 h-full px-2.5"
            >
              <p class="text-center text-xs text-gray-lp-800">
                Status terakhir
              </p>

              <p
                class="text-center text-base text-black-lp-300 font-semibold break-all"
                :style="
                  `overflow: hidden; display: -webkit-box;-webkit-box-orient: vertical; -webkit-line-clamp: 2;`
                "
              >
                {{ ticketDetail.sttLastStatus }}
              </p>
            </div>
            <div v-else class="w-1/3 flex flex-col gap-y-1 h-full px-2.5">
              <p class="text-center text-xs text-gray-lp-800">
                Kategori kendala
              </p>

              <p
                class="text-center text-base text-black-lp-300 font-semibold break-words"
                :style="
                  `overflow: hidden; display: -webkit-box;-webkit-box-orient: vertical; -webkit-line-clamp: 2;`
                "
              >
                {{ ticketDetail.categoryName }}
              </p>
            </div>
          </div>
        </card>

        <CsInfo
          v-if="showCsInfoCreateResponse"
          :isClaim="ticketDetail.action === getPusatResolusiV2Action.CLAIM"
          csInfoPopup
          :sttNo="ticketDetail.refNo"
        />
      </div>
    </template>
  </Modal>
</template>

<script lang="ts">
/* eslint-disable @typescript-eslint/camelcase */
import {
  ErrorMessageEntities,
  ModalMessageEntities,
  OptionsClass
} from "@/domain/entities/MainApp";
import {
  PusatResolusiV2CodeResponseCreate,
  PusatResolusiV2Action,
  CategoryPusatResolusi,
  PusatResolusiSTT
} from "@/domain/entities/PusatResolusiV2";
import { Vue, Options } from "vue-class-component";
import {
  PusatResolusiV2Detail,
  PusatResolusiV2Type,
  TicketPusatResolusiDetail
} from "@/domain/entities/PusatResolusiV2";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { CheckTicketPusatResolusiRequest, CheckCategoryPusatResolusiRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import HowToReportCard from "./how-to-report-card.vue";
import cardSTT from "./cardSTT.vue";
import {
  INTERNET_ERROR,
  parsingErrorResponse
} from "@/app/infrastructures/misc/Utils";
import CsInfo from "./cs-info.vue";
import _ from "lodash";
import { FlagsPermissionPusatResolusiV2 } from "@/feature-flags/flags-pusat-resolusi-v2";

@Options({
  components: {
    HowToReportCard,
    cardSTT,
    CsInfo
  },
})
export default class PusatResolusiV2Create extends Vue {


  // initial data
  onBack(isFromModal = false) {
    this.$router.push(
      isFromModal ? "/pusat-resolusi-v2/tiket-saya" : "/pusat-resolusi-v2"
    );
    this.form = new PusatResolusiV2Detail();
    this.ticketDetail = new TicketPusatResolusiDetail();
    this.sttShipmentDetail = new TicketPusatResolusiDetail();
    this.sttIssueCategory = "";
    this.listCategory = [];
    this.sttOrShipmentNoInLastSttOrShipmentList = false;
    this.onResetAllAttachments();
    this.showResponseCreate = false;
  }

  get getPusatResolusiV2Action() {
    return PusatResolusiV2Action;
  }
  get getPusatResolusiV2Type() {
    return PusatResolusiV2Type;
  }
  get acceptContentFlag() {
    return FlagsPermissionPusatResolusiV2.config_accept_attachment_extension.getValue();
  }
  form = new PusatResolusiV2Detail();
  typeList: OptionsClass[] = [
    new OptionsClass({
      name: "Pengiriman & bantuan",
      value: PusatResolusiV2Type.shippingService
    }),
    new OptionsClass({
      name: "Sistem & banding pinalti",
      value: PusatResolusiV2Type.systemPenalty
    })
  ];

  mounted() {
    this.form.sttNoShipmentNo = (this.$route.query.sttNo as string) || "";
  }

  // type
  onChangeType(item: OptionsClass) {
    if (this.form.type !== item.value) {
      this.form = new PusatResolusiV2Detail({
        type: item.value
      });
      this.sttShipmentDetail = new TicketPusatResolusiDetail();
      this.onResetAllAttachments();
      this.sttOrShipmentNoInLastSttOrShipmentList = false;
    }
  }

  // stt or shipment
  isTooltipCheck = false;
  toggleTooltipCheck(event: any) {
    this.isTooltipCheck = !this.isTooltipCheck;

    const refs: any = this.$refs;
    refs?.["opTooltip"]?.toggle(event);
  }
  sttOrShipmentNoInLastSttOrShipmentList = false;
  isChangeSttOrShipmentNo = false;
  onChangeSttNoShipmentNo() {
    this.isChangeSttOrShipmentNo = true;
    this.sttShipmentDetail = new TicketPusatResolusiDetail();
    this.sttIssueCategory = "";
    this.listCategory = [];
    this.form = new PusatResolusiV2Detail({
      ...this.form,
      sttNoShipmentNo: this.form.sttNoShipmentNo,
      category: new OptionsClass()
    });

    const alreadyInList = !!PusatResolusiV2Controller.lastSttOrShipmentNoList.find(
      (e) => e.sttNo?.toLowerCase() === this.form.sttNoShipmentNo?.toLowerCase()
    );
    if (alreadyInList) {
      this.sttOrShipmentNoInLastSttOrShipmentList = true;
      return;
    }

    if (!this.form.sttNoShipmentNo) {
      this.sttOrShipmentNoInLastSttOrShipmentList = false;
      return;
    }
  }
  async onSelectStt(item: PusatResolusiSTT) {
    this.form = new PusatResolusiV2Detail({
      ...this.form,
      sttNoShipmentNo: item.sttNo
    });

    this.isChangeSttOrShipmentNo = true;
    await this.onCheckStt();
  }
  sttShipmentDetail = new TicketPusatResolusiDetail();
  sttIssueCategory = "";

  async onCheckStt(isCheckButton = false) {
    const invalidStt =
      (!this.isChangeSttOrShipmentNo && !isCheckButton) ||
      !this.form.sttNoShipmentNo;
    if (invalidStt) return;

    const checkTicket = async () => {
      try {
        MainAppController.showLoading();
        this.sttShipmentDetail = await PusatResolusiV2Controller.checkTicket(
          new CheckTicketPusatResolusiRequest({
            refNo: this.form.sttNoShipmentNo
          })
        );
        if (this.isChangeSttOrShipmentNo) {
          this.form = new PusatResolusiV2Detail({
            type: this.form.type,
            sttNoShipmentNo: this.form.sttNoShipmentNo
          });
          this.onResetAllAttachments();
        }

        // hide card last stt or shipment no if stt or shipment is valid
        this.sttOrShipmentNoInLastSttOrShipmentList = true;
      } catch (error) {
        this.onErrorCheckStt(error);
      } finally {
        MainAppController.closeLoading();
        this.isChangeSttOrShipmentNo = false;
      }
    };

    if (isCheckButton) {
      const checkTicketDebounced = _.debounce(checkTicket, 200);
      checkTicketDebounced();
    } else if (this.form.sttNoShipmentNo.length >= 3) {
      await checkTicket();
    } else {
      this.sttShipmentDetail = new TicketPusatResolusiDetail();
    }
  }
  onErrorCheckStt(error: any) {
    const message = error?.response?.data?.message?.id;

    if (message) {
      this.sttShipmentDetail = new TicketPusatResolusiDetail({
        message
      });
      return;
    }

    MainAppController.showErrorMessage(
      parsingErrorResponse(error, "Gagal cek laporan kendala!")
    );
  }

  get sttShipmentInfo() {
    const { success, action } = this.sttShipmentDetail;

    if (!success) {
      return "";
    }

    if (action === PusatResolusiV2Action.VIEW_DETAIL) {
      return "No. STT sudah pernah dilaporkan, lihat detail untuk mengikuti laporan!";
    }

    if (
      action === PusatResolusiV2Action.CS ||
      action === PusatResolusiV2Action.CLAIM
    ) {
      return "Kendala sudah dilaporkan, tapi belum terdaftar di kategori kendala Genesis.";
    }

    return "";
  }
  toDetail(isModal: boolean) {
    this.$router.push(
      `/pusat-resolusi-v2/detail/${
        isModal ? this.ticketDetail.id : this.sttShipmentDetail.id
      }`
    );
  }

  // category
  listCategory: OptionsClass[] = [];
  async getListCategory(open = false) {
    if (open) {
      await this.onCheckStt();
      if (this.sttShipmentInfo || this.sttShipmentDetail.message) return;

      try {
        MainAppController.showLoading();
        this.listCategory = [];
        const { sttNoShipmentNo, type } = this.form;
        const res = await PusatResolusiV2Controller.getListCategory(
          new CheckTicketPusatResolusiRequest({
            refNo:
              !this.sttShipmentInfo && !this.sttShipmentDetail.message
                ? sttNoShipmentNo
                : "",
            type
          })
        );
        this.onSuccessGetListCategory(res);
      } catch (error) {
        MainAppController.showErrorMessage(
          parsingErrorResponse(error, "Gagal mengambil data category!")
        );
      } finally {
        MainAppController.closeLoading();
      }
    }
  }
  onSuccessGetListCategory(res: CategoryPusatResolusi[]) {
    // sort by disabled
    const data = res.map(
      (item) =>
        new OptionsClass({
          name: item.label,
          value: item.code,
          disabled: !item.isEligible,
          meta: {
            ...item
          }
        })
    );
    this.listCategory = data.sort((a, b) => {
      if (a.disabled === b.disabled) return 0;
      if (a.disabled && !b.disabled) return 1;
      return -1;
    });
  }
  async checkCategoryTicket(itemCategory: OptionsClass) {
    this.sttIssueCategory = "";
    MainAppController.showLoading();
    try {
      await PusatResolusiV2Controller.checkCategory(
        new CheckCategoryPusatResolusiRequest({
          sttNo: this.form.sttNoShipmentNo,
          code: itemCategory.meta?.code
        })
      );
    } catch (error) {
      this.onErrorCheckCategory(error);
    } finally {
      MainAppController.closeLoading();
    }
  }
  onErrorCheckCategory(error: any) {
    const message = error?.response?.data?.message?.id;
    this.sttIssueCategory = message;
  }
  onSelectCategory(item: OptionsClass) {
    this.sttIssueCategory = "";
    this.form = new PusatResolusiV2Detail({
      ...this.form,
      description: item.meta?.template || "",
      isDescRequired: !!item.meta?.isDescRequired,
      isAttachmentRequired: !!item.meta?.isAttachmentRequired
    });
    this.checkCategoryTicket(item);
  }

  // description
  onDeleteDescription() {
    this.form.description = "";
  }

  // attachment
  onAddFile() {
    this.form.attachments.push(null);
  }
  onResetAllAttachments() {
    this.form.attachments.forEach((_, index) => {
      const file = this.$refs?.[`attachment-${index}`] as any;
      file?.onReset?.();
    });
    // Reset the attachments array to initial state with one null value
    this.form.attachments = [null];
  }

  // pre submit
  get disabled(): boolean {
    const {
      type,
      sttNoShipmentNo,
      category,
      description,
      isDescRequired,
      attachments,
      isAttachmentRequired
    } = this.form;

    return [
      this.sttIssueCategory,
      this.sttShipmentDetail.message, // error stt or shipment no
      this.sttShipmentInfo, // stt already reported
      !type || !category?.value, // type or category not selected
      type === PusatResolusiV2Type.shippingService && !sttNoShipmentNo, // stt or shipment required for shipping service
      isDescRequired && !description, // description required based on category
      isAttachmentRequired && attachments?.some((a) => !a) // attachment required based on category
    ].some((a) => a);
  }
  onConfirmCreate() {
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-confirmation-general",
        title: "Laporan kendala sudah sesuai?",
        message:
          "Pastikan detail yang Anda kirim sesuai karena hanya bisa melaporkan 1 kendala untuk 1 STT.",
        onSubmit: this.onCreate,
        onClose: () => {
          MainAppController.closeMessageModal();
        },
        textSuccess: "Ya, sesuai",
        textCancel: "Batal",
        customWidth: "417px",
        customButton: "w-full",
        customParentButton: "w-full",
        customWrapperButton: "w-full px-6"
      })
    );
  }

  // submit
  showResponseCreate = false;
  ticketDetail = new TicketPusatResolusiDetail();
  async onCreate() {
    try {
      MainAppController.showLoading();
      MainAppController.closeMessageModal();

      this.ticketDetail = await PusatResolusiV2Controller.create(
        new CheckTicketPusatResolusiRequest({
          categoryCode: this.form.category?.value,
          refNo: this.form.sttNoShipmentNo,
          desc: this.form.description,
          attachments: this.form.attachments.filter(
            (e): e is File => e !== null
          )
        })
      );
      this.showResponseCreate = true;
    } catch (error) {
      const data: any = (error as any)?.response?.data;

      if (!(error as any).response) {
        MainAppController.showErrorMessage(
          new ErrorMessageEntities({
            type: INTERNET_ERROR,
            title: "Jaringan internet terputus",
            message: 'Periksa jaringan internal Anda lalu klik "Muat ulang".',
            onClose: () => this.onCreate(),
            buttonSuccessText: "Muat ulang"
          })
        );
        MainAppController.setErrorMessageEntities({
          ...MainAppController.errorMessageEntities,
          title: "Jaringan internet terputus",
          message: 'Periksa jaringan internal Anda lalu klik "Muat ulang".'
        });
        return;
      }
      if (
        !PusatResolusiV2CodeResponseCreate[
          data?.code as keyof typeof PusatResolusiV2CodeResponseCreate
        ]
      ) {
        MainAppController.showErrorMessage(
          parsingErrorResponse(error, "Gagal membuat laporan kendala!")
        );
        return;
      }

      this.onFailedCreate(data);
    } finally {
      MainAppController.closeLoading();
    }
  }
  onFailedCreate(data: any) {
    const { code, ticket, stt, shipment } = data;

    // for code 101 and 102
    if (ticket) {
      this.ticketDetail = new TicketPusatResolusiDetail({
        id: ticket.id,
        ticketNo: ticket.ticket_no,
        caseNumber: ticket.case_number,
        refNo: ticket.ref_no,
        categoryCode: ticket.category_code,
        categoryName: ticket.category.label,
        desc: ticket.desc,
        status: ticket.status,
        shipmentId: shipment.shipment_id,
        shipmentLastStatus: shipment.last_status,
        sttNo: stt.stt_no,
        sttLastStatus: stt.last_status,
        action: ticket.category?.action,
        code
      });
    } else {
      // for code 103
      this.ticketDetail = new TicketPusatResolusiDetail({
        shipmentId: shipment.shipment_id,
        shipmentLastStatus: shipment.last_status,
        sttNo: stt.stt_no,
        sttLastStatus: stt.last_status,
        code
      });
    }
    this.showResponseCreate = true;
  }
  get responseCreateData(): ModalMessageEntities {
    const onClose = () => {
      this.showResponseCreate = false;
      this.ticketDetail = new TicketPusatResolusiDetail();
    };
    const data = new ModalMessageEntities({
      title: this.ticketDetail.success
        ? "Kendala berhasil dilaporkan!"
        : "Kendala gagal dilaporkan",
      image: this.ticketDetail.success
        ? "Ill_Badge_Action-Success"
        : "stop-program",
      onSubmit: () => this.onBack(true),
      onClose
    });

    if (this.ticketDetail.code === PusatResolusiV2CodeResponseCreate["101"]) {
      return new ModalMessageEntities({
        ...data,
        message: "Pernah dilaporkan dengan kendala berikut:",
        textSuccess: "Lihat detail",
        onSubmit: () => this.toDetail(true),
        textCancel: "Kembali"
      });
    }

    if (this.ticketDetail.code === PusatResolusiV2CodeResponseCreate["102"]) {
      return new ModalMessageEntities({
        ...data,
        title:
          "Kendala sudah dilaporkan,<br />tapi belum terdaftar di kategori kendala Genesis.",
        message: ""
      });
    }

    if (this.ticketDetail.code === PusatResolusiV2CodeResponseCreate["103"]) {
      return new ModalMessageEntities({
        ...data,
        message: "Status terakhir STT kendala ini sudah tidak memenuhi syarat.",
        textSuccess: "Cek kembali",
        onSubmit: () => {
          onClose();
          this.sttIssueCategory =
            "Kategori kendala tidak sesuai panduan laporan status terakhir.";
        }
      });
    }

    if (this.ticketDetail.code === PusatResolusiV2CodeResponseCreate["104"]) {
      return new ModalMessageEntities({
        ...data,
        title: "Kendala sudah dilaporkan, sebelum pusat resolusi terbaru.",
        message: ""
      });
    }

    return new ModalMessageEntities({
      ...data,
      message: "Tim akan memproses kendala Anda.",
      textSuccess: "Oke, mengerti"
    });
  }
  get showCsInfoCreateResponse() {
    const codeType =
      this.ticketDetail.code === PusatResolusiV2CodeResponseCreate[102] ||
      this.ticketDetail.code === PusatResolusiV2CodeResponseCreate[104];

    return codeType && !this.ticketDetail.success;
  }
  get pusatResolusiV2CodeResponseCreate() {
    return PusatResolusiV2CodeResponseCreate;
  }

  onDeleteAttachment(index: number) {
    this.form.attachments.splice(index, 1);
  }

  formatRefNumber(value: string) {
    return value.toUpperCase().replace(/\s+/g, '');
  }
}
</script>
