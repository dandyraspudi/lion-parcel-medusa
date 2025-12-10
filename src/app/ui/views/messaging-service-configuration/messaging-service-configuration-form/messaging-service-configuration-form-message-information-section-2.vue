<template>
  <div class="space-y-6 px-2">
    <div class="grid grid-cols-2 gap-y-4 gap-x-6">
      <DataWrapper label="Kota Asal" :asterisk="true">
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Kota Asal Terpilih"
            option-name="kota"
            @focus="fetchCity"
            @filter="filterCity"
            :options="cityOptions"
            v-model="form.originCities"
            keyName="name"
            keyValue="value"
            placeholder="Pilih kota"
            :isLoading="isLoadingCity"
            showReset
            @change="onChangeOriginCity"
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
      <DataWrapper
        v-if="isChooseAllCityOrigin"
        label="Pengecualian Kota Asal"
        optional
      >
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Pengecualian Kota Asal Terpilih"
            option-name="kota"
            @focus="fetchCity"
            @filter="filterCity"
            :options="cityExcludeOptions"
            v-model="form.originCitiesExclude"
            keyName="name"
            keyValue="value"
            placeholder="Pilih kota"
            :isLoading="isLoadingCity"
            showReset
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-y-4 gap-x-6">
      <DataWrapper label="Kota Tujuan" :asterisk="true">
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Kota Tujuan Terpilih"
            option-name="kota"
            @focus="fetchDestination"
            @filter="filterDestinationCity"
            :options="cityDestOptions"
            v-model="form.destinationCities"
            keyName="name"
            keyValue="value"
            placeholder="Pilih kota"
            :isLoading="isLoadingCity"
            showReset
            @change="onChangeDestinationCity"
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
      <DataWrapper
        v-if="isChooseAllCityDestination"
        label="Pengecualian Kota Tujuan"
        optional
      >
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Pengecualian Kota Tujuan Terpilih"
            option-name="kota"
            @focus="fetchDestination"
            @filter="filterDestinationCity"
            :options="cityExcludeOptions"
            v-model="form.destinationCitiesExclude"
            keyName="name"
            keyValue="value"
            placeholder="Pilih kota"
            :isLoading="isLoadingCity"
            showReset
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-y-4 gap-x-6" v-if="showSelectPOS">
      <DataWrapper label="Nama POS" :asterisk="true">
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="POS Terpilih"
            option-name="POS"
            @focus="fetchPOS"
            @filter="filterPOS"
            :options="posOptions"
            v-model="form.posPartners"
            keyName="name"
            keyValue="value"
            placeholder="Pilih POS"
            :isLoading="isLoadingPOS"
            showReset
            @change="onChangePOS"
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
      <DataWrapper v-if="isChooseAllPOS" label="Pengecualian POS" optional>
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Pengecualian POS Terpilih"
            option-name="POS"
            @focus="fetchPOS"
            @filter="filterPOS"
            :options="posExcludeOptions"
            v-model="form.posPartnersExclude"
            keyName="name"
            keyValue="value"
            placeholder="Pilih POS"
            :isLoading="isLoadingPOS"
            showReset
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-y-4 gap-x-6" v-if="showSelectClient">
      <DataWrapper label="Nama Client Cabang" :asterisk="true">
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Client Cabang Terpilih"
            option-name="Client Cabang"
            @focus="fetchClientBranch"
            @filter="filterClientBranch"
            :options="clientBranchOptions"
            v-model="form.clientBranches"
            keyName="name"
            keyValue="value"
            placeholder="Pilih Client Cabang"
            :isLoading="isLoadingClientBranch"
            showReset
            @change="onChangeClientBranch"
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
      <DataWrapper
        v-if="isChooseAllClientBranch"
        label="Pengecualian Client Cabang"
        optional
      >
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Pengecualian Client Cabang Terpilih"
            option-name="Client Cabang"
            @focus="fetchClientBranch"
            @filter="filterClientBranch"
            :options="clientBranchExcludeOptions"
            v-model="form.clientBranchesExclude"
            keyName="name"
            keyValue="value"
            placeholder="Pilih Client Cabang"
            :isLoading="isLoadingClientBranch"
            showReset
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
      <div v-else/>
      <DataWrapper label="Nama Client Parent" :asterisk="true">
        <div class="mt-1.5">
          <MultipleSelectSearch
            :isDisabled="form.clientBranches[0]?.value === 'All'"
            modal-title="Client Parent Terpilih"
            option-name="Client Parent"
            @focus="fetchClientParent"
            @filter="filterClientParent"
            :options="clientParentOptions"
            v-model="form.clientParent"
            keyName="name"
            keyValue="value"
            placeholder="Pilih Client Parent"
            :isLoading="isLoadingClientParent"
            showReset
            @change="onChangeClientParent"
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
      <DataWrapper
        v-if="isChooseAllClientBranch"
        label="Pengecualian Client Parent"
        optional
      >
        <div class="mt-1.5">
          <MultipleSelectSearch
            modal-title="Pengecualian Client Parent Terpilih"
            option-name="Client Parent"
            @focus="fetchClientParent"
            @filter="filterClientParent"
            :options="clientParentExcludeOptions"
            v-model="form.clientParentExclude"
            keyName="name"
            keyValue="value"
            placeholder="Pilih Client Parent"
            :isLoading="isLoadingClientParent"
            showReset
            able-to-delete-in-modal
          />
        </div>
      </DataWrapper>
    </div>
    <div class="grid grid-cols-2 gap-y-4 gap-x-6">
      <DataWrapper label="Periode Pesan" :asterisk="true">
        <div class="mt-1.5">
          <DatePicker
            v-model="form.startDate"
            :minDate="new Date(new Date().setDate(new Date().getDate() + 1))"
            class="my-2"
            :disabled="isFormTypeEdit"
          />
          <div
            v-show="invalidStartDate"
            class="text-red-lp-100 text-12px xxl:text-14px"
          >
            Tanggal mulai tidak boleh lebih dari tanggal akhir
          </div>
        </div>
      </DataWrapper>
      <DataWrapper>
        <template #label>
          <div class="text-white">
            sampai
          </div>
        </template>
        <div class="mt-1.5">
          <DatePicker
            class="my-2"
            v-model="form.endDate"
            :minDate="minimumDateForEndDate"
          />
          <div
            v-show="invalidEndDate"
            class="text-red-lp-100 text-12px xxl:text-14px"
          >
            Tanggal akhir tidak boleh kurang dari tanggal mulai
          </div>
        </div>
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import debounce from "lodash/debounce";
import { PartnerController } from "@/app/ui/controllers/PartnerController";
import { ClientManagementController } from "@/app/ui/controllers/ClientManagementController";

@Options({
  components: {
    Title
  }
})
export default class MessagingServiceConfigurationFormMessageInformationSection2 extends Vue {
  get isFormTypeEdit() {
    return this.$route.meta.formType === "edit";
  }
  get form() {
    return MessagingServiceConfigurationController.messageServiceForm;
  }
  get showSelectPOS() {
    return this.form.appliedTo.includes("pos");
  }
  get showSelectClient() {
    return this.form.appliedTo.includes("client");
  }

  // origin city
  fetchCity(search: string) {
    LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 10
    });
  }
  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchCity(search);
  }, 250);
  get cityExcludeOptions() {
    return LocationController.cityData.cityData.map(e => ({
      id: e.id,
      name: `${e.code} - ${e.name}`,
      value: `${e.code}`
    }));
  }
  get cityOptions() {
    return [
      {
        name: "All Origin City",
        value: "All"
      },
      ...this.cityExcludeOptions
    ];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }
  get isChooseAllCityOrigin() {
    const allItemIndex = this.form.originCities.findIndex((item: any) => {
      return item.value === "All";
    });
    return allItemIndex > -1;
  }
  onChangeOriginCity() {
    this.form.originCitiesExclude = [];
  }

  // destination city
  fetchDestination(search: string) {
    LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 10
    });
  }

  filterDestinationCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchDestination(search);
  }, 250);

  get cityDestOptions() {
    return [
      {
        name: "All Destination City",
        value: "All"
      },
      ...this.cityExcludeOptions
    ];
  }

  get isChooseAllCityDestination() {
    const allItemIndex = this.form.destinationCities.findIndex((item: any) => {
      return item.value === "All";
    });
    return allItemIndex > -1;
  }
  
  onChangeDestinationCity() {
    this.form.destinationCitiesExclude = [];
  }

  // pos
  listPOS: any = [];
  isLoadingPOS = false;
  get isChooseAllPOS() {
    const allItemIndex = this.form.posPartners.findIndex((item: any) => {
      return item.value === "All";
    });
    return allItemIndex > -1;
  }
  async fetchPOS(search: string) {
    this.isLoadingPOS = true;
    this.listPOS = await PartnerController.fetchPartnerApi({
      page: 1,
      limit: 10,
      search: search,
      type: "pos",
      cityCode:
        this.isChooseAllCityOrigin || this.form.originCities.length === 0
          ? "ALL"
          : this.form.originCities
              .map((city: any) => {
                return city.value;
              })
              .join(","),
      cityCodeExclude: this.form.originCitiesExclude
        .map((city: any) => {
          return city.value;
        })
        .join(",")
    });
    this.isLoadingPOS = false;
  }
  filterPOS = debounce(async (search: string) => {
    await this.fetchPOS(search);
  }, 250);
  get posOptions() {
    if (this.posExcludeOptions.length === 0) {
      return [];
    }
    return [
      {
        name: "All POS",
        value: "All"
      },
      ...this.posExcludeOptions
    ];
  }
  get posExcludeOptions() {
    return this.listPOS.map((pos: any) => {
      return {
        name: pos.name,
        value: pos.id
      };
    });
  }
  onChangePOS() {
    this.form.posPartnersExclude = [];
  }

  // client branch
  isLoadingClientBranch = false;
  listClientBranch: any = [];
  get isChooseAllClientBranch() {
    const allItemIndex = this.form.clientBranches.findIndex((item: any) => {
      return item.value === "All";
    });
    return allItemIndex > -1;
  }
  get clientBranchExcludeOptions() {
    return this.listClientBranch.map((clientBranch: any) => {
      return {
        name: clientBranch.clientCompanyName,
        value: clientBranch.clientId
      };
    });
  }
  get clientBranchOptions() {
    if (this.clientBranchExcludeOptions.length === 0) {
      return [];
    }
    return [
      {
        name: "All Client Cabang",
        value: "All"
      },
      ...this.clientBranchExcludeOptions
    ];
  }

  async fetchClient(clientType: string, search: string) {
    return await ClientManagementController.fetchClientManagementApi(
      {
        page: 1,
        limit: 10,
        search,
        cityCode:
          this.isChooseAllCityOrigin || this.form.originCities.length === 0
            ? "ALL"
            : this.form.originCities
                .map((city: any) => {
                  return city.value;
                })
                .join(","),
        cityCodeExclude: this.form.originCitiesExclude
          .map((city: any) => {
            return city.value;
          })
          .join(","),
        type: clientType
      }
    );
  }
  async fetchClientBranch(search: string) {
    this.isLoadingClientBranch = true;
    this.listClientBranch = await this.fetchClient("branch", search)
    this.isLoadingClientBranch = false;
  }
  filterClientBranch = debounce(async (search: string) => {
    if (search.length < 3 && search.length > 0) {
      return;
    }
    await this.fetchClientBranch(search);
  }, 250);
  onChangeClientBranch() {
    this.form.clientBranchesExclude = [];
    this.form.clientParent = [];
    this.form.clientParentExclude = [];
  }

  //client parent
  isLoadingClientParent = false;
  listClientParent: any = [];
  get clientParentExcludeOptions() {
    return this.listClientParent.map((clientParent: any) => {
      return {
        name: clientParent.clientCompanyName,
        value: clientParent.clientId
      };
    });
  }
  get clientParentOptions() {
    if (this.clientParentExcludeOptions.length === 0) {
      return [];
    }
    return [
      ...this.clientParentExcludeOptions
    ];
  }
async fetchClientParent(search: string) {
    this.isLoadingClientParent = true;
    this.listClientParent = await this.fetchClient("parent", search);
    this.isLoadingClientParent = false;
  }
  filterClientParent = debounce(async (search: string) => {
    if (search.length < 3 && search.length > 0) {
      return;
    }
    await this.fetchClientParent(search);
  }, 250);
  onChangeClientParent() {
    this.form.clientParentExclude = [];
  }

  get invalidStartDate() {
    return (
      this.form.startDate.getTime() > this.form.endDate.getTime() ||
      this.form.startDate.getTime() === this.form.endDate.getTime()
    );
  }
  get invalidEndDate() {
    return (
      this.form.endDate.getTime() < this.form.startDate.getTime() ||
      this.form.endDate.getTime() === this.form.startDate.getTime()
    );
  }
  get minimumDateForEndDate() {
    const date =
      this.form.startDate.getTime() >= new Date().getTime()
        ? this.form.startDate
        : new Date();
    return new Date(new Date().setDate(date.getDate() + 1));
  }
}
</script>
