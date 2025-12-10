<template>
  <Card class="my-4">
    <div v-if="isConsole" class="flex flex-row justify-between">
      <div class="flex flex-row pl-4">
        <DataWrapper label="Status DEX Asesmen" class="pt-4">
          <Chips
            class="my-2"
            color="red-lp-1300"
            textColor="orange-lp-200"
            weight="semibold"
            :label="data.daStatus === 'valid' ? 'Sesuai' : 'Tidak Sesuai'"
            rounded
          />
        </DataWrapper>
        <DataWrapper label="Status Sanggah" class="pt-4 pl-4">
          <Chips
            v-if="data.daStatusDisputePartner === ''"
            class="my-2"
            weight="semibold"
            color="gray-lp-200"
            textColor="gray-lp-300"
            label="-"
            rounded
          />
          <Chips
            v-if="data.daStatusDisputePartner === 'accepted'"
            class="my-2"
            weight="semibold"
            color="gray-lp-200"
            textColor="gray-lp-300"
            label="-"
            rounded
          />
          <Chips
            v-if="data.daStatusDisputePartner === 'rejected'"
            class="my-2"
            weight="semibold"
            color="red-lp-1300"
            textColor="orange-lp-200"
            label="tidak disetujui"
            rounded
          />
          <Chips
            v-if="data.daStatusDisputePartner === 'requested'"
            class="my-2"
            weight="semibold"
            color="yellow-lp-200"
            textColor="yellow-lp-100"
            label="pengajuan"
            rounded
          />
          <Chips
            v-if="data.daStatusDisputePartner === 'approved'"
            class="my-2"
            weight="semibold"
            color="green-lp-500"
            textColor="green-lp-200"
            label="disetujui"
            rounded
          />
        </DataWrapper>
      </div>
      <div
        v-if="!isShowTimeOverDispute && data.daStatusDisputePartner === ''"
        class="bg-gray-lp-1500 p-4 mt-4 mr-4 rounded-md flex flex-row"
      >
        <img
          src="@/app/ui/assets/svg/warning-circle.svg"
          class="max-w-none w-6"
          alt="total-dex"
        />
        <div class="text-14px font-normal pt-1 pl-2">
          Sanggah sebelum {{ timeLeft }}
        </div>
      </div>
      <div
        v-if="isShowTimeOverDispute && data.daStatusDisputePartner === ''"
        class="bg-gray-lp-1500 p-4 mt-4 mr-4 rounded-md flex flex-row"
      >
        <img
          src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
          class="max-w-none w-6"
          alt="total-dex"
        />
        <div class="text-14px font-normal pt-1 pl-2">
          Waktu Anda untuk sanggah telah berakhir
        </div>
      </div>
    </div>
    <div class="p-4 grid grid-cols-3 gap-4">
      <!-- images section -->
      <div v-if="isDisputeConsole" class="flex flex-col">
        <Card>
          <div class="p-4 font-semibold text-14px">Foto Sanggahan Konsol</div>
          <img
            v-if="data.daProofPhotoDisputePartner[0]"
            :src="data.daProofPhotoDisputePartner[0]"
            class="max-w-none w-full cursor-pointer"
            style="height: 500px"
            alt="total-dex"
            @click="() => actionModalPreview(true, 'console')"
          />
          <div class="p-4 font-semibold text-16px bg-gray-lp-1000">
            Catatan Dari Konsol
          </div>
          <div class="p-4 ">
            {{ data.daRemarksPartner }}
          </div>
        </Card>
        <Card class="mt-2 w-1/4">
          <div class="p-4 font-semibold text-16px bg-gray-lp-1000">
            Foto DEX
          </div>
          <img
            v-if="data.daDeliveryProofPhoto[0]"
            :src="data.daDeliveryProofPhoto[0]"
            class="max-w-none w-full cursor-pointer"
            style="height: 150px"
            alt="total-dex"
            @click="() => actionModalPreview(true, 'dex')"
          />
        </Card>
      </div>
      <div v-else>
        <img
          :src="data.daDeliveryProofPhoto[0]"
          class="max-w-none w-11/12 cursor-pointer"
          style="height: 500px"
          alt="total-dex"
          @click="() => actionModalPreview(true, 'dex')"
        />
        <DataWrapper
          v-if="!isShowTimeOverDispute && isConsole"
          label="Lampirkan Foto Sanggahan"
          class="pt-4"
        >
          <UploadImageFileName
            title="Lampirkan Foto"
            v-model:modelValue="data.daProofPhotoDisputePartner"
            :disabled="!isShowDispute"
          />
        </DataWrapper>
        <DataWrapper
          v-if="!isShowTimeOverDispute && isConsole"
          label="Komentar Sanggahan"
          class="pt-4"
        >
          <lp-input
            placeholder="Masukkan Sanggahan Anda Disini"
            type="textarea"
            textAreaRows="3"
            :maxLength="255"
            :showMaxLength="true"
            v-model="data.daRemarksPartner"
            :disabled="!isShowDispute"
          />
        </DataWrapper>
      </div>
      <!-- reason section -->
      <div>
        <Card>
          <div class="flex flex-row justify-between">
            <div class="flex flex-row p-field-checkbox">
              <div class="p-4 text-gray-lp-600">Foto Bukti</div>
              <div
                v-if="editable"
                class="custom-checkbox cursor-pointer"
                @click="
                  () => toggleCheckbox(data.daPhotoProofAssessment, 'photo')
                "
              >
                <div
                  :class="{
                    'checkbox-icon': true,
                    checked: data.daPhotoProofAssessment
                  }"
                >
                  <span v-if="data.daPhotoProofAssessment">x</span>
                </div>
              </div>
              <div v-else class="flex flex-row">
                <img
                  v-if="!data.daPhotoProofAssessment"
                  src="@/app/ui/assets/svg/success-status.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <img
                  v-if="data.daPhotoProofAssessment"
                  src="@/app/ui/assets/svg/exclamation-triangle.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <span
                  :class="
                    `text-14px pt-4 pl-2 ${
                      !data.daPhotoProofAssessment
                        ? 'text-green-lp-400'
                        : 'text-red-lp-1200'
                    }`
                  "
                  >{{
                    !data.daPhotoProofAssessment ? "Sesuai" : "Tidak Sesuai"
                  }}</span
                >
              </div>
            </div>
            <div
              v-if="
                data.daPhotoProofAssessment &&
                  data.daPhotoProofAssessmentFromSystem
              "
              class="p-4 text-gray-lp-600 italic text-12px"
            >
              Otomatis dari sistem
            </div>
          </div>
        </Card>
        <Card class="mt-2">
          <div class="flex flex-row justify-between">
            <div class="flex flex-row p-field-checkbox">
              <div class="p-4 text-gray-lp-600">Alasan DEX</div>
              <div
                v-if="editable"
                class="custom-checkbox cursor-pointer"
                @click="
                  () => toggleCheckbox(data.daReasonDexAssessment, 'reason')
                "
              >
                <div
                  :class="{
                    'checkbox-icon': true,
                    checked: data.daReasonDexAssessment
                  }"
                >
                  <span v-if="data.daReasonDexAssessment">x</span>
                </div>
              </div>
              <div v-else class="flex flex-row">
                <img
                  v-if="!data.daReasonDexAssessment"
                  src="@/app/ui/assets/svg/success-status.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <img
                  v-if="data.daReasonDexAssessment"
                  src="@/app/ui/assets/svg/exclamation-triangle.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <span
                  :class="
                    `text-14px pt-4 pl-2 ${
                      !data.daReasonDexAssessment
                        ? 'text-green-lp-400'
                        : 'text-red-lp-1200'
                    }`
                  "
                  >{{
                    !data.daReasonDexAssessment ? "Sesuai" : "Tidak Sesuai"
                  }}</span
                >
              </div>
            </div>
            <div
              v-if="
                data.daReasonDexAssessment &&
                  data.daReasonDexAssessmentFromSystem
              "
              class="p-4 text-gray-lp-600 italic text-12px"
            >
              Otomatis dari sistem
            </div>
          </div>
          <div class="px-4 pb-4 text-gray-lp-300">
            {{ data.daDeliveryReasonTitle }} - {{ data.daDeliveryReasonCode }}
          </div>
        </Card>
        <Card class="mt-2">
          <div class="flex flex-row justify-between">
            <div class="flex flex-row p-field-checkbox">
              <div class="p-4 text-gray-lp-600">Lokasi DEX</div>
              <div
                v-if="editable"
                class="custom-checkbox cursor-pointer"
                @click="
                  () => toggleCheckbox(data.daLocationDexAssessment, 'location')
                "
              >
                <div
                  :class="{
                    'checkbox-icon': true,
                    checked: data.daLocationDexAssessment
                  }"
                >
                  <span v-if="data.daLocationDexAssessment">x</span>
                </div>
              </div>
              <div v-else class="flex flex-row">
                <img
                  v-if="!data.daLocationDexAssessment"
                  src="@/app/ui/assets/svg/success-status.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <img
                  v-if="data.daLocationDexAssessment"
                  src="@/app/ui/assets/svg/exclamation-triangle.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <span
                  :class="
                    `text-14px pt-4 pl-2 ${
                      !data.daLocationDexAssessment
                        ? 'text-green-lp-400'
                        : 'text-red-lp-1200'
                    }`
                  "
                  >{{
                    !data.daLocationDexAssessment ? "Sesuai" : "Tidak Sesuai"
                  }}</span
                >
              </div>
            </div>
            <div
              v-if="
                data.daLocationDexAssessment &&
                  data.daLocationDexAssessmentFromSystem
              "
              class="p-4 text-gray-lp-600 italic text-12px"
            >
              Otomatis dari sistem
            </div>
          </div>
          <div class="px-4">
            <span
              v-if="data.daDeliveryAddressDex"
              class="underline text-blue-600 cursor-pointer"
              @click="() => openLink(data.daDeliveryGeolocationDex)"
            >
              {{ data.daDeliveryAddressDex }}
            </span>
            <span v-else>
              -
            </span>
          </div>
          <div class="p-4 text-gray-lp-600">Alamat Penerima</div>
          <div v-if="data.daSttRecipientAddress" class="px-4 pb-4">
            {{ data.daSttRecipientAddress }},
            {{ data.daDestinationDistrictName }}
          </div>
          <div v-else class="px-4 pb-4">
            -
          </div>
        </Card>
        <Card class="mt-2">
          <div class="flex flex-row justify-between">
            <div class="flex flex-row p-field-checkbox">
              <div class="p-4 text-gray-lp-600">Asal DEX</div>
              <div
                v-if="editable"
                :class="
                  `custom-checkbox ${
                    uneditableSourceDex
                      ? 'cursor-not-allowed'
                      : 'cursor-pointer'
                  }`
                "
                @click="
                  () => toggleCheckbox(data.daSourceDexAssessment, 'source')
                "
              >
                <div
                  :class="{
                    'checkbox-icon': true,
                    checked: data.daSourceDexAssessment
                  }"
                >
                  <span v-if="data.daSourceDexAssessment">x</span>
                </div>
              </div>
              <div v-else class="flex flex-row">
                <img
                  v-if="!data.daSourceDexAssessment"
                  src="@/app/ui/assets/svg/success-status.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <img
                  v-if="data.daSourceDexAssessment"
                  src="@/app/ui/assets/svg/exclamation-triangle.svg"
                  class="max-w-none w-4"
                  alt="success"
                />
                <span
                  :class="
                    `text-14px pt-4 pl-2 ${
                      !data.daSourceDexAssessment
                        ? 'text-green-lp-400'
                        : 'text-red-lp-1200'
                    }`
                  "
                  >{{
                    !data.daSourceDexAssessment ? "Sesuai" : "Tidak Sesuai"
                  }}</span
                >
              </div>
            </div>
            <div
              v-if="
                data.daSourceDexAssessment &&
                  data.daSourceDexAssessmenFromSystemt
              "
              class="p-4 text-gray-lp-600 italic text-12px"
            >
              Otomatis dari sistem
            </div>
          </div>
          <div v-if="data.daSourceDex" class="px-4 pb-4">
            {{ data.daSourceDex }}
          </div>
          <div v-else class="px-4 pb-4">
            -
          </div>
        </Card>
        <Card
          v-if="
            !isDisputeConsole &&
              !isAgentDexL1 &&
              !isConsole &&
              !data.daFinishedL2Date
          "
          class="mt-2"
        >
          <DataWrapper
            label="Catatan Dari CS"
            class="px-4 pt-4 pb-2 text-16px"
            optional
          >
            <lp-input
              placeholder="Masukkan Catatan"
              type="textarea"
              textAreaRows="3"
              :maxLength="255"
              :showMaxLength="true"
              v-model="data.daRemarksL2"
            />
          </DataWrapper>
          <DataWrapper label="Proses Ke RTS" optional class="px-4 pt-4 text-14px">
            <Select
              :dataSelect="selectProses"
              :onOpenSelect="onOpenprosesSelect"
              :onCloseSelect="onCloseprosesSelect"
              :onChooseSelect="onSelectproses"
              :value="prosesName"
              :isOpenMenu="prosesSelect"
              class="text-12px xxl:text-14px my-2 z-20 w-full"
              :isShowDefault="false"
            />
          </DataWrapper>
        </Card>
        <Card
          v-if="isDisputeConsole || isConsole || data.daFinishedL2Date"
          class="mt-2"
        >
          <DataWrapper
            v-if="isAgentDexL2"
            label="Catatan Dari CS"
            class="px-4 pt-4 text-16px"
          >
            <div v-if="data.daRemarksL2" class="my-2">
              <span class="my-2 mb-4">{{ data.daRemarksL2 }}</span>
            </div>
            <div v-else class="my-2">
              <span class="my-2 mb-4">-</span>
            </div>
            <Chips
              v-if="data.daNeedToRTS"
              class="my-2"
              color="chocolate-lp-100"
              label="Proses RTS"
              rounded
              style="background-color: #FDF3E7; width: 100px ;border-radius: 4px; color: #786B59;"
            />
          </DataWrapper>
          <DataWrapper
            v-if="!isStatusRejected && isConsole"
            label="Catatan Dari CS"
            class="px-4 pt-4 text-16px"
          >
            <div v-if="data.daRemarksL2" class="my-2">
              <span class="my-2 mb-4">{{ data.daRemarksL2 }}</span>
            </div>
            <div v-else class="my-2">
              <span class="my-2 mb-4">-</span>
            </div>
            <Chips
              v-if="data.daNeedToRTS"
              class="my-2"
              color="chocolate-lp-100"
              label="Proses RTS"
              rounded
              style="background-color: #FDF3E7; width: 100px ;border-radius: 4px; color: #786B59;"
            />
          </DataWrapper>
          <DataWrapper
            v-if="isStatusRejected && isConsole"
            label="Catatan Sanggah dari CS"
            class="px-4 pt-4 text-16px"
          >
            <div v-if="data.daRemarksL2Dispute" class="my-2">
              <span class="my-2 mb-4">{{ data.daRemarksL2Dispute }}</span>
            </div>
            <div v-else class="my-2">
              <span class="my-2 mb-4">-</span>
            </div>
            <Chips
              v-if="data.daNeedToRTS"
              class="my-2"
              color="chocolate-lp-100"
              label="Proses RTS"
              rounded
              style="background-color: #FDF3E7; width: 100px ;border-radius: 4px; color: #786B59;"
            />
          </DataWrapper>
        </Card>
        <Card v-if="data.daFinishedL2DisputeDate && isAgentDexL2" class="mt-2">
          <DataWrapper
            label="Catatan Sanggah dari CS"
            class="px-4 pt-4 text-16px"
          >
            <div v-if="data.daRemarksL2Dispute" class="my-2">
              <span class="my-2 mb-4">{{ data.daRemarksL2Dispute }}</span>
            </div>
            <div v-else class="my-2">
              <span class="my-2 mb-4">-</span>
            </div>
          </DataWrapper>
        </Card>
        <Card
          v-if="
            isDisputeConsole &&
              !data.daFinishedL2DisputeDate &&
              isShowDisputeL2Assigne
          "
          class="mt-2"
        >
          <DataWrapper
            label="Catatan Sanggah dari CS"
            class="px-4 pt-4 pb-2 text-16px"
            asterisk
          >
            <lp-input
              placeholder="Masukkan Catatan"
              type="textarea"
              textAreaRows="3"
              :maxLength="255"
              :showMaxLength="true"
              v-model="data.daRemarksL2Dispute"
            />
          </DataWrapper>
        </Card>
        <LpButton
          v-if="isAgentDexL1"
          textColor="white"
          title="Selesai"
          fontWeight="semibold"
          @click="doneDEX"
          class="mt-4"
          isWidthFull
        />
      </div>
      <!-- detail section -->
      <div>
        <div v-if="!isAgentDexL1" class="grid grid-cols-2 gap-2 pb-2">
          <Card class="col-span-1 py-4">
            <div class="px-2 flex flex-col">
              <span class="text-gray-lp-600 font-normal">Penerima</span>
              <span>{{ data.daRecipientName }}</span>
              <div class="flex-flex-row">
                <Icons
                  name="whatsapp"
                  class="w-4 text-green-lp-100 cursor-pointer"
                  @click="goToWhatsapp(data.daRecipientPhone)"
                />
                <span class="pl-1">{{ data.daRecipientPhone }}</span>
              </div>
            </div>
          </Card>
          <Card class="col-span-1 py-4">
            <div class="px-2 flex flex-col">
              <span class="text-gray-lp-600 font-normal">Pengirim</span>
              <span>{{ data.daSenderName }}</span>
              <div class="flex-flex-row">
                <Icons
                  name="whatsapp"
                  class="w-4 text-green-lp-100 cursor-pointer"
                  @click="goToWhatsapp(data.daSenderPhone)"
                />
                <span class="pl-1">{{ data.daSenderPhone }}</span>
              </div>
            </div>
          </Card>
          <Card class="col-span-1 py-4">
            <div class="px-2 flex flex-col">
              <span class="text-gray-lp-600 font-normal">Kurir</span>
              <span>{{ data.daDeliveryCourierName }}</span>
              <div class="flex-flex-row">
                <Icons
                  name="whatsapp"
                  class="w-4 text-green-lp-100 cursor-pointer"
                  @click="goToWhatsapp(data.daDeliveryCourierPhone)"
                />
                <span class="pl-1">{{ data.daDeliveryCourierPhone }}</span>
              </div>
            </div>
          </Card>
          <Card class="col-span-1 py-4">
            <div class="px-2 flex flex-col">
              <span class="text-gray-lp-600 font-normal">{{
                data.daDeliveryCaptainCourierName
                  ? "Kapten Kurir"
                  : "Konsolidator"
              }}</span>
              <span>{{
                data.daDeliveryCaptainCourierName || data.daAssignedPartnerName
              }}</span>
              <div class="flex-flex-row">
                <Icons
                  name="whatsapp"
                  class="w-4 text-green-lp-100 cursor-pointer"
                  @click="
                    goToWhatsapp(
                      data.daDeliveryCaptainCourierPhone ||
                        data.daAssignedPartnerPhone
                    )
                  "
                />
                <span class="pl-1">{{
                  data.daDeliveryCaptainCourierPhone ||
                    data.daAssignedPartnerPhone
                }}</span>
              </div>
            </div>
          </Card>
        </div>
        <Card>
          <div class="flex flex-row p-4">
            <div class="p4 flex flex-col pt-3">
              <div class="font-semibold text-16px text-gray-lp-600">
                Tiket ID
              </div>
              <div class="flex flex-row">
                <div class="text-16px font-semibold">{{ data.daTicketNo }}</div>
                <div
                  class="text-16px font-semibold text-red-lp-100 pl-4 cursor-pointer"
                  @click="toDetail(data.daId)"
                >
                  Lihat Detail
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div class="grid grid-cols-2 gap-4 p-4">
            <DataWrapper
              label="No. STT"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{ data.daSttNo }}</span>
            </DataWrapper>
            <DataWrapper
              label="Rute"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300"
                >{{ data.daOriginId }} - {{ data.daDestinationId }}</span
              >
            </DataWrapper>
            <DataWrapper
              v-if="!isConsole"
              label="Tipe Alamat"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{
                data.daSttRecipientAddressType
              }}</span>
            </DataWrapper>
            <DataWrapper
              v-if="!isConsole"
              label="Percobaan DEX"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{
                data.daDeliveryDexAttempt
              }}</span>
            </DataWrapper>
            <DataWrapper
              v-if="!isConsole"
              label="Jenis Pengiriman"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{
                data.daProductType
              }}</span>
            </DataWrapper>
            <DataWrapper
              v-if="isConsole"
              label="SLA"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{
                data.daSttSla
              }}</span>
            </DataWrapper>
            <DataWrapper
              v-if="!isAgentDexL1"
              label="Sanggah Customer"
              class="col-span-1 pt-4 text-gray-lp-600 font-normal"
            >
              <Chips
                class="my-2"
                color="red-lp-1300"
                textColor="orange-lp-200"
                :label="data.daDisputeCustomer ? 'Ya' : 'Tidak'"
                rounded
              />
            </DataWrapper>
            <DataWrapper
              v-if="!isConsole"
              label="SLA"
              class="col-span-2 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{
                data.daSttSla
              }}</span>
            </DataWrapper>
            <DataWrapper
              label="Waktu DEX"
              class="col-span-2 pt-4 text-gray-lp-600 font-normal"
            >
              <span class="text-16px text-gray-lp-300">{{
                deliveryDate(data.daDeliveryDexDateLocal)
              }}</span>
            </DataWrapper>
            <div
              v-if="!isAgentDexL1 && !isConsole && data.daStatus === 'invalid'"
              class="bg-red-lp-1300 py-6 px-4 rounded col-span-2"
            >
              <div class="flex flex-row pl-8">
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle.svg"
                  class="max-w-none w-20px"
                  alt="error"
                />
                <div class="flex flex-col pl-2">
                  <span class="text-red-lp-100 text-20px font-semibold"
                    >Status Final Asesment</span
                  >
                  <span class="text-red-lp-100 text-16px font-normal"
                    >Tidak Sesuai</span
                  >
                </div>
              </div>
            </div>
            <div
              v-if="!isAgentDexL1 && !isConsole && data.daStatus === 'valid'"
              class="bg-green-lp-500 py-6 px-4 rounded col-span-2"
            >
              <div class="flex flex-row pl-8">
                <img
                  src="@/app/ui/assets/svg/success-status.svg"
                  class="max-w-none w-20px"
                  alt="error"
                />
                <div class="flex flex-col pl-2">
                  <span class="text-green-lp-200 text-20px font-semibold"
                    >Status Final Asesment</span
                  >
                  <span class="text-green-lp-200 text-16px font-normal"
                    >Sesuai</span
                  >
                </div>
              </div>
            </div>
            <div
              v-if="
                !isAgentDexL1 &&
                  !isConsole &&
                  data.daStatusDisputePartner === 'rejected'
              "
              class="bg-red-lp-1300 py-6 px-4 rounded col-span-2"
            >
              <div class="flex flex-row pl-8">
                <img
                  src="@/app/ui/assets/svg/exclamation-triangle.svg"
                  class="max-w-none w-20px"
                  alt="error"
                />
                <div class="flex flex-col pl-2">
                  <span class="text-red-lp-100 text-20px font-semibold"
                    >Status Sanggah</span
                  >
                  <span class="text-red-lp-100 text-16px font-normal"
                    >Tidak Disetujui</span
                  >
                </div>
              </div>
            </div>
            <div
              v-if="
                !isAgentDexL1 &&
                  !isConsole &&
                  data.daStatusDisputePartner === 'approved'
              "
              class="bg-green-lp-500 py-6 px-4 rounded col-span-2"
            >
              <div class="flex flex-row pl-8">
                <img
                  src="@/app/ui/assets/svg/success-status.svg"
                  class="max-w-none w-20px"
                  alt="error"
                />
                <div class="flex flex-col pl-2">
                  <span class="text-green-lp-200 text-20px font-semibold"
                    >Status Sanggah</span
                  >
                  <span class="text-green-lp-200 text-16px font-normal"
                    >Disetujui</span
                  >
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
    <LpButton
      v-if="
        !isDisputeConsole &&
          !isAgentDexL1 &&
          !isConsole &&
          !data.daFinishedL2DisputeDate &&
          !data.daFinishedL2Date
      "
      textColor="white"
      title="Selesai"
      fontWeight="semibold"
      @click="doneDEX"
      class="my-4 mx-2"
      isWidthFull
    />
    <div
      v-if="
        isDisputeConsole &&
          !data.daFinishedL2DisputeDate &&
          isShowDisputeL2Assigne
      "
      class="w-full grid grid-cols-2 gap-1"
    >
      <LpButton
        :disabled="data.daRemarksL2Dispute.length < 3"
        textColor="white"
        :color="
          data.daRemarksL2Dispute.length < 3 ? 'gray-lp-600' : 'red-lp-100'
        "
        title="Tidak Setujui"
        fontWeight="semibold"
        @click="() => (data.daRemarksL2Dispute.length < 3 ? {} : rejectedDex())"
        class="my-4 mx-2"
        isWidthFull
      />
      <LpButton
        textColor="white"
        color="green-lp-400"
        title="Setujui"
        fontWeight="semibold"
        @click="approveDex"
        class="my-4 mx-2"
        isWidthFull
      />
    </div>
    <div
      v-if="isConsole && !isShowTimeOverDispute && isShowDispute"
      class="w-full grid grid-cols-2 gap-1"
    >
      <LpButton
        :disabled="
          data.daRemarksPartner.length < 3 ||
            data.daProofPhotoDisputePartner.length === 0
        "
        textColor="white"
        :color="
          data.daRemarksPartner.length < 3 ||
          data.daProofPhotoDisputePartner.length === 0
            ? 'gray-lp-600'
            : 'red-lp-100'
        "
        title="Sanggah"
        fontWeight="semibold"
        @click="
          () =>
            data.daRemarksPartner.length < 3 ||
            data.daProofPhotoDisputePartner.length === 0
              ? {}
              : rejectedDex()
        "
        class="my-4 mx-2"
        isWidthFull
      />
      <LpButton
        textColor="white"
        color="green-lp-400"
        title="Terima"
        fontWeight="semibold"
        @click="approveDex"
        class="my-4 mx-2"
        isWidthFull
      />
    </div>
  </Card>
  <PreviewImage
    :onClose="() => actionModalPreview(false, '')"
    v-if="showPreviewImage && images"
    :data="images"
  />
</template>

<script lang="ts">
import { Vue, prop, Options } from "vue-class-component";
import Checkbox from "primevue/checkbox";
import PreviewImage from "@/app/ui/views/shipment/tracking-stt-cargo/tracking-stt-tab/component/preview-image-pod.vue";
import formatDateTrackingHistory from "@/app/infrastructures/misc/common-library/FormatDateTrackingHistory";
import formatDateBasedTimezoneValue from "@/app/infrastructures/misc/common-library/FormatDateBasedTimezoneValue";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { SubmitDexAssessmentRequest } from "@/data/payload/api/DexAssessmentRequest";
import { DexAssessmentController } from "@/app/ui/controllers/DexAssessmentController";
import { parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import {
  DexAssessmentData,
  DexAssessmentList,
  DexAssessmentSummary,
  RequestDexAssessmentL1,
  RequestDexAssessmentSummary
} from "@/domain/entities/DexAssessment";
import UploadImageFileName from "@/app/ui/components/upload-image-file-name/index.vue";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  data = prop<DexAssessmentData>({
    default: new DexAssessmentData()
  });
  roleType = prop<string>({
    default: ""
  });
}
@Options({
  components: { Checkbox, PreviewImage, UploadImageFileName }
})
export default class CardSection extends Vue.with(Props) {
  openLink(location: string) {
    window.open(`https://www.google.com/maps/search/?api=1&query=${location}`);
  }
  images = [];
  statusDisputeAgenDexL2 = "";

  get isAgentDexL1() {
    return this.roleType === "Agent DEX L1";
  }
  get isAgentDexL2() {
    return this.roleType === "Agent DEX L2";
  }
  get isConsole() {
    return AccountController.accountData.isConsoleAccount;
  }

  get isDisputeConsole() {
    return this.isAgentDexL2 && this.data.daFinishedPartnerDate.length;
  }
  get isShowDispute() {
    return this.data.daStatusDisputePartner === "";
  }
  get isStatusRejected() {
    return this.data.daStatusDisputePartner === "rejected";
  }
  get profile() {
    return AccountController.accountData;
  }
  get isShowDisputeL2Assigne() {
    return this.data.daAssignedL2DisputeAccountId === this.profile.account_id;
  }

  mounted() {
    this.daReasonDexAssessment = this.data.daReasonDexAssessment;
    this.daSourceDexAssessment = this.data.daSourceDexAssessment;
  }
  approveDex() {
    this.statusDisputeAgenDexL2 = "approved";
    this.doneDEX();
  }
  rejectedDex() {
    this.statusDisputeAgenDexL2 = "rejected";
    this.doneDEX();
  }
  toggleCheckbox(value: boolean, type: string) {
    if (type === "photo") {
      this.data.daPhotoProofAssessment = !value;
    }
    if (type === "reason") {
      this.data.daReasonDexAssessment = !value;
    }
    if (type === "location") {
      this.data.daLocationDexAssessment = !value;
    }
    if (type === "source" && !this.uneditableSourceDex) {
      this.data.daSourceDexAssessment = !value;
    }
  }

  sourcePayload(): SubmitDexAssessmentRequest {
    if (this.isAgentDexL1) {
      return new SubmitDexAssessmentRequest({
        daPhotoProofAssessment: !!this.data.daPhotoProofAssessment, //used
        daReasonDexAssessment: !!this.data.daReasonDexAssessment, //used
        daLocationDexAssessment: !!this.data.daLocationDexAssessment, //used
        daSourceDexAssessment: !!this.data.daSourceDexAssessment, //used
        daRemarksL2Dispute: this.data.daRemarksL2Dispute,
        daStatusDisputePartner: this.data.daStatusDisputePartner,
        daRemarksL2: this.data.daRemarksL2,
        daNeedToRts: this.data.daNeedToRTS
      });
    }
    if (this.isDisputeConsole) {
      return new SubmitDexAssessmentRequest({
        daPhotoProofAssessment: this.data.daPhotoProofAssessment,
        daReasonDexAssessment: this.data.daReasonDexAssessment,
        daLocationDexAssessment: this.data.daLocationDexAssessment,
        daSourceDexAssessment: this.data.daSourceDexAssessment,
        daRemarksL2Dispute: this.data.daRemarksL2Dispute, //used
        daStatusDisputePartner: this.statusDisputeAgenDexL2, //used
        daRemarksL2: this.data.daRemarksL2,
        daNeedToRts: this.data.daNeedToRTS
      });
    }
    if (this.isConsole && !this.isShowTimeOverDispute) {
      return new SubmitDexAssessmentRequest({
        daPhotoProofAssessment: this.data.daPhotoProofAssessment,
        daReasonDexAssessment: this.data.daReasonDexAssessment,
        daLocationDexAssessment: this.data.daLocationDexAssessment,
        daSourceDexAssessment: this.data.daSourceDexAssessment,
        daRemarksL2Dispute: this.data.daRemarksL2Dispute,
        daStatusDisputePartner:
          this.statusDisputeAgenDexL2 === "rejected" ? "requested" : "accepted", //used
        daProofPhotoDisputePartner: this.data.daProofPhotoDisputePartner, //used
        daRemarksPartner: this.data.daRemarksPartner, //used
        daRemarksL2: this.data.daRemarksL2,
        daNeedToRts: this.data.daNeedToRTS
      });
    }
    return new SubmitDexAssessmentRequest({
      //isAgentDEXL2
      daPhotoProofAssessment: this.data.daPhotoProofAssessment,
      daReasonDexAssessment: this.data.daReasonDexAssessment,
      daLocationDexAssessment: this.data.daLocationDexAssessment,
      daSourceDexAssessment: this.data.daSourceDexAssessment,
      daRemarksL2Dispute: this.data.daRemarksL2Dispute,
      daStatusDisputePartner: this.data.daStatusDisputePartner,
      daRemarksL2: this.data.daRemarksL2, //used
      daNeedToRts: this.prosesName === "iya" //used
    });
  }

  isValid = false;
  daReasonDexAssessment = false;
  daSourceDexAssessment = false;
  async doneDEX() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    const payload = this.sourcePayload();
    this.isValid = !this.convertValidOrInvalid(payload);
    try {
      this.customStyles();
      await DexAssessmentController.submitTicketDexAssesmentL1({
        payload,
        id: this.data.daId
      });
      await DexAssessmentController.setNotificationTicket(true);
      this.onSuccessDoneDEX();
    } catch (err) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(err, "Submit Dex Assessment Gagal !", () =>
          this.doneDEX()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }
  async onSuccessDoneDEX() {
    DexAssessmentController.setSearch("");
    DexAssessmentController.setFilterReasonCode("");
    DexAssessmentController.setFirstPage();
    DexAssessmentController.setIsFirstLanding(true);
    DexAssessmentController.setStatusDisputePartner("");
    if (DexAssessmentController.isConsole) {
      DexAssessmentController.setStartDate(
        DexAssessmentController.filter.startDate
      );
      DexAssessmentController.setEndDate(
        DexAssessmentController.filter.endDate
      );
    }

    // get list summary
    const summaryResponse: DexAssessmentSummary = await DexAssessmentController.getDexAssessmentSummaryOnly(
      new RequestDexAssessmentSummary({
        startDate: DexAssessmentController.filter.startDate
          ? new Date(
              DexAssessmentController.filter.startDate
            ).toLocaleDateString("fr-CA")
          : "",
        endDate: DexAssessmentController.filter.endDate
          ? new Date(DexAssessmentController.filter.endDate).toLocaleDateString(
              "fr-CA"
            )
          : ""
      })
    );
    DexAssessmentController.setDexAssessmentSummary(summaryResponse);

    // get list dex assesment
    DexAssessmentController.setInfiniteScroll(false);
    const listResponse: DexAssessmentList = await DexAssessmentController.getDexAssessmentListOnly(
      new RequestDexAssessmentL1({
        page: DexAssessmentController.dexAssessmentList.pagination.page,
        limit: DexAssessmentController.dexAssessmentList.pagination.limit,
        q: "",
        ticketTypes: "",
        startAssignedPartnerDate: DexAssessmentController.filter.startDate
          ? new Date(
              DexAssessmentController.filter.startDate
            ).toLocaleDateString("fr-CA")
          : "",
        endAssignedPartnerDate: DexAssessmentController.filter.endDate
          ? new Date(DexAssessmentController.filter.endDate).toLocaleDateString(
              "fr-CA"
            )
          : "",
        statusFollowup: "",
        statusDisputePartner: "",
        reasonCode: ""
      })
    );
    DexAssessmentController.setDexAssessmentList(listResponse.data);

    DexAssessmentController.setIsFirstLanding(false);
  }

  customStyles() {
    if (this.isAgentDexL2) {
      if (this.data.daFinishedPartnerDate.length) {
        DexAssessmentController.setCustomStyleNotification({
          background: "bg-green-lp-500",
          text: "font-semibold text-green-lp-400",
          icon: "snackbar-success",
          message: `Tiket ID ${
            this.data.daTicketNo
          } telah berhasil diselesaikan dengan status Sanggahan ${
            this.statusDisputeAgenDexL2 === "approved"
              ? "Disetujui"
              : "Tidak Disetujui"
          }`,
          width: "w-300px",
          border: "border-green-lp-400"
        });
        return;
      }
      DexAssessmentController.setCustomStyleNotification({
        background: "bg-green-lp-500",
        text: "font-semibold text-green-lp-400",
        icon: "snackbar-success",
        message: `Tiket ID ${this.data.daTicketNo} telah berhasil diselesaikan`,
        width: "w-300px",
        border: "border-green-lp-400"
      });
      return;
    }
    if (!this.isShowTimeOverDispute && this.isConsole) {
      DexAssessmentController.setCustomStyleNotification({
        background: "bg-green-lp-500",
        text: "font-semibold text-green-lp-400",
        icon: "snackbar-success",
        message: `Tiket ID ${this.data.daTicketNo} telah berhasil ${
          this.statusDisputeAgenDexL2 === "approved" ? "diterima" : "disanggah"
        }`,
        width: "w-300px",
        border: "border-green-lp-400"
      });
      return;
    }
    DexAssessmentController.setCustomStyleNotification({
      background: "bg-green-lp-500",
      text: "font-semibold text-green-lp-400",
      icon: "snackbar-success",
      message: `Tiket ID ${
        this.data.daTicketNo
      } telah berhasil diselesaikan dengan status ${
        this.isValid ? "sesuai" : "tidak sesuai"
      }`,
      width: "w-300px",
      border: "border-green-lp-400"
    });
  }

  convertValidOrInvalid(data: any) {
    let result: any = false;
    Object.entries(data.payload).forEach(([, value]) => {
      if (value) {
        result = value;
      }
    });
    return result;
  }
  toDetail(id: any) {
    this.$router.push(
      `/dex-assessment${
        this.isAgentDexL1 ? "-l1" : !this.isAgentDexL2 ? "" : "-l2"
      }/detail/${id}`
    );
  }
  showPreviewImage = false;

  actionModalPreview(boolean: boolean, type: string) {
    this.showPreviewImage = boolean;
    if (type === "console") {
      this.images = this.data.daProofPhotoDisputePartner;
    }
    if (type === "dex") {
      this.images = this.data.daDeliveryProofPhoto;
    }
  }

  deliveryDate(date: string) {
    return formatDateBasedTimezoneValue(date);
  }

  selectProses = [
    { name: "Pilih", value: "" },
    { name: "Iya", value: "iya" }
  ];
  prosesSelect = false;
  prosesName = "";
  onOpenprosesSelect() {
    this.prosesSelect = true;
  }

  onCloseprosesSelect() {
    this.prosesSelect = false;
  }
  onSelectproses(name: string, value: string) {
    if (this.prosesName) {
      this.prosesName = "";
    } else {
      this.prosesName = value;
    }
    this.onCloseprosesSelect();
  }

  get timeLeft() {
    const newDate = new Date(this.data.daTimeLeftPartnerDate);
    return formatDateTrackingHistory(newDate, "GMT+7:00");
  }

  goToWhatsapp(phoneNumber: string) {
    const phoneFormat = phoneNumber
      ?.replace(/\+/g, "")
      .slice(1, phoneNumber.length);
    window.open(
      `https://api.whatsapp.com/send?phone=62${phoneFormat}`,
      "_blank"
    );
  }

  get isShowTimeOverDispute() {
    const currentTime = new Date().getTime();
    const timeLeft = new Date(this.data.daTimeLeftPartnerDate).getTime();
    return currentTime > timeLeft;
  }

  get uneditableSourceDex(): boolean {
    return (
      !!this.data.daSourceDexAssessmenFromSystemt &&
      !!this.data.daSourceDex.match(/genesis/i) &&
      this.isAgentDexL1
    );
  }

  get editable() {
    const isEdit = !this.isConsole && !this.data.daFinishedL2Date;
    if (this.isAgentDexL2) {
      return isEdit;
    }
    return isEdit;
  }
}
</script>
<style>
.p-checkbox .p-checkbox-box.p-highlight {
  background-color: #b82025 !important;
  border-color: #b82025 !important;
}
.p-focus {
  border-color: #b82025 !important;
  box-shadow: 0 0 0 0.2rem #f9bdc8 !important;
}
.p-checkbox:hover {
  border-color: #f9bdc8 !important;
}
.custom-checkbox {
  display: flex;
  align-items: center;
}

.checkbox-icon {
  width: 20px;
  height: 20px;
  border: 2px solid #aaaaaa; /* Border color */
  border-radius: 4px;
  margin-right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  transition: background-color 0.3s;
}

.checked {
  background-color: #b82025; /* Background color when checked */
  border-color: #b82025; /* Border color when checked */
  color: #fff; /* Color of the checkmark */
}
</style>
