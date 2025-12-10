<template>
  <section>
    <CardTabDetail
      :tabs="tabs"
      title="Detail klien cabang"
      @action="$emit('action')"
      :detailClient="detailData"
    >
      <template #client-info>
        <div class="p-0">
          <div class="font-semibold text-base text-black-lp-200">
            Informasi klien
          </div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{getNewestUpdatedByKey("newestUpdatedClientInfo").updatedAt}}  oleh {{getNewestUpdatedByKey("newestUpdatedClientInfo").updatedByName}}
          </div>
          <div class="flex flex-col mt-6 text-sm gap-4">
            <div class="text-black-lp-300">
              <div class="font-medium mb-1">Tipe klien</div>
              <div>
                {{
                  detailData.clientType
                    ? detailData.clientType
                        .toLowerCase()
                        .replace("client", "klien")[0]
                        .toUpperCase() +
                      detailData.clientType
                        .toLowerCase()
                        .replace("client", "klien")
                        .slice(1)
                    : "-"
                }}
              </div>
            </div>
            <div class="text-black-lp-300 flex">
              <div class="w-1/2 mr-1">
                <div class="font-medium mb-1">Klien ID</div>
                <div>{{ detailData.id ? detailData.id : "-" }}</div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">Kode klien</div>
                <div>
                  {{ detailData.clientCode ? detailData.clientCode : "-" }}
                </div>
              </div>
            </div>
            <div class="flex">
              <div class="text-black-lp-300 mr-1 w-1/2">
                <div class="font-medium mb-1">Nama cabang klien</div>
                <div>
                  {{ detailData.clientName ? detailData.clientName : "-" }}
                </div>
              </div>
              <div class="text-black-lp-300 ml-1 w-1/2">
                <div class="font-medium mb-1">Alias</div>
                <div class="break-all">
                  {{ detailData.clientAlias ? detailData.clientAlias : "-" }}
                </div>
              </div>
            </div>
           
            <div class="text-black-lp-300">
              <div class="font-medium mb-1">Alamat</div>
              <div>
                {{ detailData.clientAddress ? detailData.clientAddress : "-" }}
              </div>
            </div>
            <div class="text-black-lp-300">
              <div class="font-medium mb-1">Kecamatan, kota</div>
              <div>
                {{
                  detailData.clientDistrict.name && detailData.clientCity.name
                    ? detailData.clientDistrict?.name +
                      " , " +
                      detailData.clientCity.name
                    : "-"
                }}
              </div>
            </div>
            <div class="text-black-lp-300 flex">
              <div class="w-1/2 mr-1 break-all">
                <div class="font-medium mb-1">Email</div>
                <div>
                  {{ detailData.clientEmail ? detailData.clientEmail : "-" }}
                </div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">No. telepon</div>
                <div>
                  {{
                    detailData.clientPhone
                      ? "+" + convertPhoneNumber(detailData.clientPhone)
                      : "-"
                  }}
                </div>
              </div>
            </div>
            <div class="text-black-lp-300 flex">
              <div class="w-1/2 mr-1">
                <div class="font-medium mb-1">COD</div>
                <div>{{ detailData.clientIsCod ? "Ya" : "Tidak" }}</div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">Delivery Order</div>
                <div>{{ detailData.clientIsDo ? "Ya" : "Tidak" }}</div>
              </div>
            </div>
            <div class="text-black-lp-300">
              <div class="font-medium mb-1">No. registrasi pajak (NPWP)</div>
              <div>
                {{
                  detailData.clientTaxNumber
                    ? detailData.clientTaxNumber
                        .replace(/\./g, "")
                        .replace(/\-/g, "")
                    : "-"
                }}
              </div>
            </div>
          </div>
        </div>
      </template>
      <template #config-return>
        <div class="p-0">
          <div class="font-semibold text-base text-black-lp-200">
            Konfigurasi retur
          </div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{getNewestUpdatedByKey("newestUpdatedReturnConfigurationInfo").updatedAt}}  oleh {{getNewestUpdatedByKey("newestUpdatedReturnConfigurationInfo").updatedByName}}
          </div>
          <div v-if="detailData.isReturnConfig" class="flex flex-col mt-6 gap-6">
            <div class="text-black-lp-300 flex text-sm">
              <div class="w-1/2 mr-1">
                <div class="font-medium mb-1">Batas konfirmasi retur</div>
                <div>
                  {{
                    detailData.returnConfigLimit
                      ? detailData.returnConfigLimit + " hari"
                      : "-"
                  }}
                </div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">
                  Alasan retur perlu dikonfirmasi
                </div>
                <div
                  v-if="detailData.returnConfigReasonIds"
                  class="flex flex-wrap gap-2 pt-2"
                >
                  <Chips
                    v-for="(reason, id) of getReasonList(
                      detailData.returnConfigReasonIds
                    )"
                    :key="id"
                    color="white"
                    textColor
                    :label="reason"
                    :textSize="14"
                    padding="p-0"
                  />
                </div>
                <div v-else>-</div>
              </div>
            </div>
          </div>
          <div v-else class="font-medium text-black-lp-300 mt-6">
            Tidak ada konfigurasi
          </div>
        </div>
      </template>
      <template #contact>
        <div class="p-0">
          <div class="font-semibold text-base text-black-lp-200">
            Informasi kontak
          </div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{getNewestUpdatedByKey("newestUpdatedContactInfo").updatedAt}}  oleh {{getNewestUpdatedByKey("newestUpdatedContactInfo").updatedByName}}
          </div>
          <div class="flex flex-col mt-6 text-sm">
            <div class="text-black-lp-300 flex">
              <div class="w-1/2 mr-1 break-all">
                <div class="font-medium mb-1">Nama</div>
                <div>
                  {{ clientContact.name || "-" }}
                </div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">Jabatan</div>
                <div>
                  {{ clientContact.jobLevel || "-" }}
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col mt-4 text-sm">
            <div class="text-black-lp-300 flex">
              <div class="w-1/2 mr-1 break-all">
                <div class="font-medium mb-1">Email</div>
                <div>
                  {{ clientContact.email || "-" }}
                </div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">No. telepon</div>
                <div>
                  {{
                    clientContact.phone
                      ? "+" + convertPhoneNumber(clientContact.phone)
                      : "-"
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
      <template #return>
        <div class="p-0">
          <div class="font-semibold text-base text-black-lp-200">
            Pengembalian STT retur
          </div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{getNewestUpdatedByKey("newestUpdatedReturnInfo").updatedAt}}  oleh {{getNewestUpdatedByKey("newestUpdatedReturnInfo").updatedByName}}
          </div>
          <div class="flex flex-col mt-6 text-sm">
            <div class="text-black-lp-300 mb-3 flex">
              <div class="w-1/2 mr-1">
                <div class="font-medium mb-1">Nama Penerima</div>
                <div>
                  {{
                    detailData.clientCodReject.clientCodName
                      ? detailData.clientCodReject.clientCodName
                      : "-"
                  }}
                </div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">No. telepon</div>
                <div>
                  {{
                    detailData.clientCodReject.clientCodPhone
                      ? "+" +
                        convertPhoneNumber(
                          detailData.clientCodReject.clientCodPhone
                        )
                      : "-"
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col mt-4 text-sm">
            <div class="text-black-lp-300 mb-3 flex">
              <div class="w-1/2 mr-1 break-all">
                <div class="font-medium mb-1">Alamat</div>
                <div>
                  {{
                    detailData.clientCodReject.clientCodAddress
                      ? detailData.clientCodReject.clientCodAddress
                      : "-"
                  }}
                </div>
              </div>
              <div class="w-1/2 ml-1 break-all">
                <div class="font-medium mb-1">Kecamatan, kota</div>
                <div>
                  {{
                    detailData.clientCodReject.clientCodDistrict?.name
                      ? detailData.clientCodReject.clientCodDistrict?.name
                      : "-"
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="font-semibold text-base text-black-lp-200 mt-10">
            Pengembalian Delivery Order
          </div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{formatDate(newestUpdatedClientDOPaymentType.updatedAt)}}  oleh {{newestUpdatedClientDOPaymentType.updatedByName}}
          </div>
          <div class="flex flex-col mt-6 text-sm">
            <div class="text-black-lp-300 mb-3">
              <div class="font-medium mb-1">Tipe pembayaran</div>
              <div>
                {{
                  detailData.clientBranchDoPaymentType
                    ? detailData.clientBranchDoPaymentType === "paid"
                      ? "Berbayar"
                      : "Gratis"
                    : "-"
                }}
              </div>
            </div>
          </div>
        </div>
      </template>
      <template #cod>
        <div class="p-0">
          <div class="font-semibold text-base text-black-lp-200">COD</div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{getNewestUpdatedByKey("newestUpdatedCodInfo").updatedAt}}  oleh {{getNewestUpdatedByKey("newestUpdatedCodInfo").updatedByName}}
          </div>
          <div class="flex mt-6 items-center">
            <DataWrapper v-if="detailData.clientIsCod" class="col-span-2">
              <div class="p-field-checkbox flex flex-row items-center">
                <img
                  src="@/app/ui/assets/images/cod-logo.png"
                  class="max-w-none w-12"
                  alt="cod-logo"
                />
                <label for="cod" class="ml-2.5 font-semibold"
                  >Cash on delivery</label
                >
              </div>
            </DataWrapper>
            <div
              class="ml-2.5 bg-black-lp-200 rounded-md text-white px-3 py-1 font-semibold"
            >
              {{
                detailData.clientCodConfigAmount.name
                  ? detailData.clientCodConfigAmount.name
                  : "-"
              }}
            </div>
          </div>
          <DataWrapper v-if="detailData.clientIsDfod" class="col-span-2 mt-6">
            <div class="p-field-checkbox flex flex-row items-center">
              <img
                src="@/app/ui/assets/images/dfod-logo.svg"
                class="max-w-none w-12"
                alt="cod-logo"
              />
              <label for="cod" class="ml-2.5 font-semibold"
                >Delivery fee on delivery</label
              >
            </div>
          </DataWrapper>
          <div class="flex flex-col mt-6">
            <div class="text-black-lp-300 mb-3 flex">
              <div class="w-1/2 mr-1">
                <div class="font-medium mb-1">Biaya COD</div>
                <div>
                  {{
                    detailData.clientCodReject.clientCodCommission
                      ? detailData.clientCodReject.clientCodCommission + "%"
                      : "-"
                  }}
                </div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">Persentase diskon COD</div>
                <div>
                  {{
                    detailData.clientCodShipmentDiscount
                      ? detailData.clientCodShipmentDiscount + "%"
                      : "-"
                  }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
      <template #detail-parent-client>
        <div class="p-0">
          <div class="font-semibold text-base text-black-lp-200">
            Detail induk klien
          </div>
          <div class="text-gray-lp-800 text-10px italic mb-6">
            {{getNewestUpdatedByKey("newestUpdatedClientParentInfo").updatedAt}}  oleh {{getNewestUpdatedByKey("newestUpdatedClientParentInfo").updatedByName}}
          </div>
          <div class="flex flex-col mt-6 gap-4">
            <div class="text-black-lp-300 flex mb-4">
              <div class="w-1/2 mr-1 break-all">
                <div class="font-medium mb-1">Nama klien induk</div>
                <div>
                  {{
                    detailData.clientParentName
                      ? detailData.clientParentName
                      : "-"
                  }}
                </div>
              </div>
              <div class="w-1/2 ml-1 break-all">
                <div class="font-medium mb-1">Nama partner POS</div>
                <div>
                  {{ clientPartner.clientPartnerName || "-" }}
                </div>
              </div>
            </div>
          </div>
          <div class="flex flex-col gap-4 mb-4">
            <div class="text-black-lp-300 flex">
              <div class="w-1/2 mr-1">
                <div class="font-medium mb-1">Komisi POS</div>
                <div>{{ posCommision ? posCommision + "%" : "-" }}</div>
              </div>
              <div class="w-1/2 ml-1">
                <div class="font-medium mb-1">Tipe komisi</div>
                <div>
                  {{ clientPartner.clientPartnerNumeratorCommission }}
                </div>
              </div>
            </div>
          </div>
          <div class="text-black-lp-300">
            <div class="font-medium mb-1">Pembilang komisi</div>
            <div>
              {{ clientPartner.clientPartnerQuantifierCommission }}
            </div>
          </div>
        </div>
      </template>
    </CardTabDetail>
  </section>
</template>

<script lang="ts">
import { prop, Vue, Options } from "vue-class-component";
import { convertPhoneNumber, formatDate } from "@/app/infrastructures/misc/Utils";
import { PodDexController } from "@/app/ui/controllers/PodDexController";
import { ReasonListDex } from "@/data/payload/api/PodDexRequest";
import startCase from "lodash/startCase";
import CardTabDetail from "../../card-tab-detail.vue";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";
import { ClientRegistrationController } from "@/app/ui/controllers/ClientRegistrationController";
import { ClientDetailUpdateItem, ClientDetailUpdate } from '@/domain/entities/ClientManagement';

class Props {
  isManagement = prop<boolean>({
    default: false,
    required: true,
    type: Boolean
  });
}

@Options({
  components: {
    CardTabDetail
  }
})
export default class ClientDetailCard extends Vue.with(Props) {
  formatDate = formatDate;
  mounted() {
    PodDexController.getReasonList(
      new ReasonListDex({
        statusCode: "",
        reasonStatus: "active",
        isCreateTicketSf: true
      })
    );
  }

  getReasonList(val: string) {
    const ListReason = PodDexController.reasonList.map(item => {
      return {
        name: item.statusCode + " - " + item.reasonDescription,
        value: item.reasonId
      };
    });

    if (val === "all") {
      return ["Semua alasan"];
    } else {
      const ids = val.split(",").map(Number);
      const reasons = ListReason.filter(item => ids.includes(item.value));
      return reasons.map(item => item.name);
    }
  }

  tabs = [
    {
      name: "Klien",
      slotName: "client-info"
    },
    {
      name: "Konfigurasi retur",
      slotName: "config-return"
    },
    {
      name: "Kontak",
      slotName: "contact"
    },
    {
      name: "Pengembalian",
      slotName: "return"
    },
    {
      name: "COD",
      slotName: "cod"
    },
    {
      name: "Detail induk klien",
      slotName: "detail-parent-client"
    }
  ];

  convertPhoneNumber: any = convertPhoneNumber;

  get detailDataManagement() {
    return ClientManagementController.detailClientManagement;
  }

  get detailDataRegistration() {
    return ClientRegistrationController.clientRegistrationDetail;
  }

  get detailData() {
    if (this.isManagement) {
      return this.detailDataManagement;
    } else {
      return this.detailDataRegistration;
    }
  }

  get posCommision() {
    if (this.isManagement) {
      return String(
        this.detailDataManagement.clientPartnerCommissionAmount
      );
    } else {
      return String(
        this.detailDataRegistration.clientPartner.clientPartnerCommissionAmount
      );
    }
  }

  get clientContact() {
    if (this.isManagement) {
      return {
        name: this.detailDataManagement.clientContactName,
        jobLevel: this.detailDataManagement.clientContactJobTitle,
        email: this.detailDataManagement.clientContactEmail,
        phone: this.detailDataManagement.clientContactPhone
      };
    } else {
      return {
        name: this.detailDataRegistration.clientContact.clientContactName,
        jobLevel: this.detailDataRegistration.clientContact
          .clientContactJobTitle,
        email: this.detailDataRegistration.clientContact.clientContactEmail,
        phone: this.detailDataRegistration.clientContact.clientContactPhone
      };
    }
  }

  get clientPartner() {
    if (this.isManagement) {
      return {
        clientPartnerName: this.detailDataManagement.clientPartnerName,
        clientPartnerNumeratorCommission: this.detailDataManagement
          .clientPartnerNumeratorCommission === 'client-rate'
          ? 'Harga Klien'
          : 'Harga Retail',
        clientPartnerQuantifierCommission: this.detailDataManagement
          .clientPartnerQuantifierCommission
          ? this.detailDataManagement.clientPartnerQuantifierCommission ===
            "publish_rate_shipping_surcharge"
            ? "Publish Rate + Shipping Surcharge"
            : startCase(
                this.detailDataManagement.clientPartnerQuantifierCommission.replace(
                  /_/g,
                  " "
                )
              )
          : "-"
      };
    } else {
      return {
        clientPartnerName: this.detailDataRegistration.clientPartner
          .clientPartnerName,
        clientPartnerNumeratorCommission: this.detailDataRegistration
          .clientPartner.clientPartnerNumeratorCommision === 'client-rate'
          ? 'Harga Klien'
          : 'Harga Retail',
        clientPartnerQuantifierCommission: this.detailDataRegistration
          .clientPartner.clientPartnerQuantifierCommission
          ? this.detailDataRegistration.clientPartner
              .clientPartnerQuantifierCommission ===
            "publish_rate_shipping_surcharge"
            ? "Publish Rate + Shipping Surcharge"
            : startCase(
                this.detailDataRegistration.clientPartner.clientPartnerQuantifierCommission.replace(
                  /_/g,
                  " "
                )
              )
          : "-"
      };
    }
  }

  startCase(str: string) {
    return startCase(str);
  }

  get defaultClientUpdated() {
    return new ClientDetailUpdateItem({
      updatedByName: this.detailData.clientCreatedBy,
      updatedAt: formatDate(this.detailData.clientCreatedAt)
    })
  }

  getNewestUpdatedByKey(key: keyof ClientDetailUpdate) {
    if (this.detailData.detailUpdate[key].length) {
      return (this.detailData.detailUpdate[key] as ClientDetailUpdateItem[])[0]
    }

    return this.defaultClientUpdated
  }

  get newestUpdatedClientDOPaymentType() {
    return this.detailData.detailUpdate.returnInfo?.client_do_payment_type ?? this.defaultClientUpdated
  }
}
</script>
