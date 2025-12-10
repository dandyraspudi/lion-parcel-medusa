<template>
  <div
    class="flex flex-row justify-between items-center border-b border-gray-lp-400 font-montserrat mt-2 md:mt-0 lg:mt-0 xl:mt-0 xxl:mt-0"
  >
    <div class="flex flex-row my-4">
      <img
        src="@/app/ui/assets/svg/arrow-left.svg"
        @click="goBack"
        class="w-5 mr-3 cursor-pointer"
        alt="back"
      />
      <div
        class="font-semibold text-14px lg:text-20px xl:text-20px xxl:text-20px mr-4 text-black-lp-200"
      >
        Buat User Baru
      </div>
    </div>
    <div class="inline-flex" v-if="!isFormValid">
      <button
        class="text-white bg-gray-lp-600 px-6 lg:px-8 xl:px-8 xxl:px-8 text-12px xxl:text-14px py-1.5 lg:py-2 xl:py-2 xxl:py-3 font-bold rounded-md focus:outline-none"
      >
        Simpan
      </button>
    </div>
    <div class="inline-flex" v-if="isFormValid">
      <button-fill
        title="Simpan"
        @click="onOpenSave()"
        class="px-8 bg-red-lp-300"
      />
    </div>
  </div>
  <div class="flex flex-row h-screen py-6 overflow-y-auto">
    <div class="w-full lg:w-2/3 px-4 text-12px xxl:text-14px">
      <div class="py-3 w-full md:w-3/4">
        <div class="font-semibold text-black-lp-300">Username</div>
        <div class="inline-block relative w-full">
          <input
            v-model="username"
            type="text"
            @input="validateUsername"
            @keydown.space.prevent
            placeholder="Masukkan nama user"
            :class="
              `focus:border-red-lp-100 py-1.5 xxl:py-3 px-4 rounded border ${!validUsername &&
                'border-red-lp-100'} focus:outline-none focus:shadow my-1 text-black-lp-300 w-full ${isDisabled &&
                'bg-white'}`
            "
          />
          <div
            v-show="!validUsername"
            class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
          >
            <img
              src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
              class="w-5 mr-3"
              alt="warning"
            />
          </div>
        </div>
        <span v-show="!validUsername" class="text-red-lp-100"
          >Jangan gunakan spasi pada username</span
        >
      </div>
      <div class="flex flex-col w-full md:flex-row md:w-3/4">
        <div class="w-full py-3 md:w-1/2 mr-4">
          <div class="font-semibold text-black-lp-300">Email</div>
          <div class="inline-block relative w-full">
            <input
              v-model="email"
              type="text"
              @input="validateEmail"
              placeholder="e.g email@gmail.com"
              :class="
                `focus:border-red-lp-100
            py-1.5 my-1.5 xxl:py-3 px-4 rounded border ${!validEmail &&
              'border-red-lp-100'} focus:outline-none focus:shadow my-1
            text-black-lp-300 w-full ${isDisabled && 'bg-white'}`
              "
            />
            <div
              v-show="!validEmail"
              class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
            >
              <img
                src="@/app/ui/assets/svg/exclamation-circle-solid.svg"
                class="w-5 mr-3"
                alt="warning"
              />
            </div>
          </div>
          <span
            v-if="!validEmail"
            class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
          >
            Email yang anda masukkan salah
          </span>
          <div v-else-if="isWhitelistEmail" class="flex gap-2 justify-start items-center">
            <img
              :src="require('@/app/ui/assets/svg/warning-red.svg')"
              style="width: 13px; height: 12px;"
              alt=""
            />
            <span
              class="text-red-lp-100 text-12px xxl:text-14px whitespace-no-wrap"
            >
              Email domain tidak terdaftar dan valid
            </span>
          </div>
        </div>
        <div class="w-full py-3 md:w-1/2">
          <div class="font-semibold text-black-lp-300">No. handphone</div>
          <div class="flex flex-row">
            <div
              :class="
                'bg-gray-lp-700 rounded-l-md text-black-lp-300 text-center my-1.5 border-gray-lp-400 border outline-none focus:shadow items-center py-1.5 xxl:py-3 text-12px xxl:text-14px px-2'
              "
            >
              +62
            </div>
            <input
              type="text"
              @keydown.space.prevent
              maxlength="15"
              @input="filterInput"
              v-model="phoneNumber"
              placeholder="e.g 2112341234"
              :class="
                'py-1.5 xxl:py-3 px-3 rounded-l-none rounded-r-md border border-gray-lp-400 focus:outline-none focus:shadow my-1.5 text-black-lp-300 w-full'
              "
            />
          </div>
        </div>
      </div>

      <!-- field add user management  -->
      <div class="grid grid-cols-1 md:grid-cols-2 md:w-3/4 gap-3 mb-0">
       <!-- Tipe Akun -->
        <div class="w-full py-3">
          <div class="font-semibold text-black-lp-300 pb-2">Tipe Akun</div>
          <Select
            id="account-type-input"
            :dataSelect="typeData"
            :onOpenSelect="onOpenTypeSelect"
            :onCloseSelect="onCloseTypeSelect"
            :onChooseSelect="onSelectType"
            :value="typeName"
            :isOpenMenu="typeSelect"
            class="w-full z-10"
          />
        </div>
        <!-- Divisi -->
        <div class="w-full py-3" v-show="typeName.match(/^Internal$/)">
          <div class="font-semibold text-black-lp-300 pb-2">Divisi</div>
          <SelectSearch
            @filter="fetchListDivision"
            @focus="focusListDivision"
            :isLoading="loadingDivision"
            :options="divisionDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih divisi"
            :model-value="divisionName"
            @update:model-value="onSelectDivision"
            :is-disabled="typeValue === ''"
             :isSelectedNotReset="true"
          />
        </div>
        
        <!-- Reference -->
        <div class="w-full py-3" v-show="!typeName.match(/^Internal$|^Customer Service$/)">
          <div class="font-semibold text-black-lp-300 w-full pb-2">Referensi</div>
          <SelectSearch
            @filter="fetchListReference"
            @focus="focusListReference"
            :isLoading="loadingReference"
            :options="referenceDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih reference"
            :model-value="referenceName"
            @update:model-value="onSelectReference"
            :is-disabled="typeValue === ''"
             :isSelectedNotReset="true"
          />
        </div>

        <!-- Role -->
        <div class="w-full py-3">
          <div class="font-semibold text-black-lp-300 pb-2">Role</div>
          <Select
           :class="[{
              'disabled-hub-field': showRoleWithDivision
            }]"
            :dataSelect="roleData"
            :onOpenSelect="onOpenRoleSelect"
            :onCloseSelect="onCloseRoleSelect"
            :onChooseSelect="onSelectRole"
            :value="roleName"
            :isOpenMenu="roleSelect"
            class="w-full z-10"
            :is-disabled="typeValue === '' || showRoleWithDivision"
          />
        </div>
        
        <!-- Hub -->
        <div class="w-full py-3"  v-show="showHubNewField">
          <div class="font-semibold text-black-lp-300 w-full pb-2">Hub</div>
          <SelectSearch
            :class="[{
              'disabled-hub-field': isReferenceEmptyHub
            
            }]"
            :isLoading="loadingHub"
            :options="listHubDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih hub"
            :model-value="hubName"
            :is-disabled="typeValue === '' || isReferenceEmptyHub"
            useInfiniteScroll
            @update:model-value="onSelectHub"
            @scrolled="fetchListHubInfiniteScroll"
             :isSelectedNotReset="true"
          />
        </div>
        <!-- shuttle -->
        <div
          class="w-full py-3"
           v-if="
           this.showShuttleFiled &&
            typeName !== 'Pilih tipe akun' &&
            typeName &&
              typeName.match(/^Console$/) && roleName === 'konsol_shuttle'
          "
        >
          <div class="font-semibold text-black-lp-300 w-full pb-2">
            Shuttle <span class="text-gray-lp-800">(opsional)</span>
          </div>
          <SelectSearch
            :isLoading="loadingShuttle"
            :options="shuttleDataList"
            keyName="name"
            keyValue="value"
            placeholder="Pilih shuttle"
            :model-value="shuttleName"
            @update:model-value="onSelectShuttle"
            :is-disabled="typeValue === ''"
             :isSelectedNotReset="true"
          /> 
        </div>

      </div>
      
      <DataWrapper v-if="isShowAssigned3Lc" label="Ditugaskan ke 3LC" class="w-full md:w-3/4">
        <MultipleSelectSearch
          modal-title="3LC Origin Terpilih"
          option-name="kota"
          customDisplayAll="Semua 3LC"
          @focus="fetchCity"
          @filter="filterCity"
          :options="cityOptions"
          v-model="assignTo"
          keyName="name"
          keyValue="value"
          placeholder="Cari atau Pilih 3LC"
          showReset
          @change="
            {
            }
          "
          class="mt-2"
          able-to-delete-in-modal
          useInfiniteScroll
          @scrolled="fetchCityListInfiniteScroll"
          id="multiple-select-search_3LC_buat-user"
        />
      </DataWrapper>
    </div>
  </div>

  <!-- Modal Success -->
  <Modal
    v-show="openSuccess"
    :onSubmit="onCloseSuccess"
    title="Buat User Baru Selesai"
    :message="`User dengan nama ${username} berhasil dibuat`"
    image="image-modal-success"
    textSuccess="Oke"
    class="px-8"
  />

  <!-- Close when changed -->
  <Modal
    v-show="isEditTerminated"
    :onSubmit="handlerClose"
    :onClose="handlerCancelClose"
    title="Yakin ingin keluar?"
    message="Pastikan kembali, Anda akan kehilangan semua data jika Anda keluar halaman ini."
    image="are-you-sure"
    textSuccess="Keluar"
    textCancel="Kembali"
    class="px-8"
  />

  <!-- Save data -->
  <Modal
    v-show="openSave"
    :onSubmit="_onCreate"
    :onClose="onCloseSave"
    title="Konfirmasi Pembuatan User"
    :message="`Anda yakin akan menyimpan user dengan nama ${username}`"
    image="are-you-sure"
    textSuccess="Simpan"
    textCancel="Kembali"
    class="px-8"
  />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Input from "@/app/ui/components/input/index.vue";
import { UserController } from "@/app/ui/controllers/UserController";
import router from "@/app/ui/router";
import {
  convertPhoneNumber,
  formatInputNumberOnlyV2
} from "@/app/infrastructures/misc/Utils";
import debounce from "lodash/debounce";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { LocationController } from "@/app/ui/controllers/LocationController";
import { CityData } from "@/domain/entities/Location";
import isAssigned3lc from "@/app/infrastructures/misc/common-library/isAssigned3lc";
import { HubController } from '@/app/ui/controllers/HubController';
import { RequestHubList, Hub } from '@/domain/entities/Hub';
import { OptionsClass } from '@/domain/entities/MainApp';
import { FlagsUserManagement } from "@/feature-flags/flags-user-management";


@Options({
  components: {
    Input
  },
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.hasChanged && !this.openSuccess) {
      this.onOpenClosePage(to);
      if (this.answer) {
        this.answer = false;
        next();
      } else {
        next(false);
      }
    } else {
      UserController.setOpenModalSuccess(false);
      next();
    }
  }
})
export default class Add extends Vue {
  isDivisionEmptyHub = true;
  goBack() {
    this.$router.back();
  }

  item = {
    status: "Active"
  };

  isDisabled = true;

  // Modal Success
  messageSuccess = "";
  get openSuccess() {
    return UserController.openModalSuccess;
  }
  onCloseSuccess() {
    router.push(`/user-management`);
  }

  // Save data
  get openSave() {
    return UserController.openModal;
  }
  onOpenSave() {
    UserController.setOpenModal(true);
  }
  onCloseSave() {
    UserController.setOpenModal(false);
  }

  _onCreate() {
    this.onCloseSave();
    UserController._onAddUser({
      username: this.username,
      email: this.email,
      phoneNumber: convertPhoneNumber(this.phoneNumber),
      accountType: this.typeValue.split("_")[0],
      roleId: this.roleValue,
      referenceId: this.referenceName.value,
      assigned3Lc: this.isShowAssigned3Lc ? this.assignTo.map(item => item.value).join(",") : "",
      hubId: Number(this.hubName.value),
      divisionId: Number(this.divisionName.value),
      shuttleId: Number(this.shuttleName.value)
    });
  }

  // Close when changed
  isEditTerminated = false;
  newPath = "";
  answer = false;

  get hasChanged() {
    return (
      this.username !== "" ||
      this.email !== "" ||
      this.phoneNumber !== "" ||
      this.typeName !== "" ||
      this.roleName !== "" ||
      this.referenceName !== "" ||
      this.divisionName !== ""
    );
  }

  onOpenClosePage(to: any) {
    this.isEditTerminated = true;
    this.newPath = to.path;
  }

  handlerClose() {
    this.isEditTerminated = false;
    this.answer = true;
    this.$router.push(this.newPath);
  }

  handlerCancelClose() {
    this.answer = false;
    this.isEditTerminated = false;
  }

  // Tipe Akun
  typeSelect = false;
  onOpenTypeSelect() {
    this.typeSelect = true;
  }
  onCloseTypeSelect() {
    this.typeSelect = false;
  }
  typeName = "";
  typeValue = "";
  onSelectType(name: string, value: string) {
    if (value === "Internal" && this.divisionName == "") {
      this.isDivisionEmptyHub = true;
    }
    this.onCloseTypeSelect();
    UserController.selectTypeActionAdd(value);
    this.isReferenceEmptyHub = false;
    this.referenceName = "";
    this.divisionName = "";
    this.typeName = name;
    this.typeValue = value;
    this.assignTo = [{ name: "Semua", value: "All" }]
    this.hubName = new OptionsClass();
    this.whitelistEmail();
  }

  get roleAccount() {
    return (
      AccountController.accountData.account_type_detail.type ||
      AccountController.accountData.account_type
    );
  }
  get isClientParent() {
    return AccountController.accountData.account_type_detail.parentId === 0;
  }
  get typeData() {
    switch (this.roleAccount) {
      case "internal":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Internal", value: "internal" },
          { name: "Client Parent", value: "client_parent" },
          { name: "Client Branch", value: "client_branch" },
          { name: "Vendor", value: "vendor" },
          { name: "Console", value: "console" },
          { name: "Sub-Console", value: "sub-console" },
          { name: "POS", value: "pos" },
          { name: "Customer Service", value: "customer-service" }
        ];
      case "console":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Console", value: "console" }
        ];
      case "sub-console":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Sub-Console", value: "sub-console" }
        ];
      case "pos":
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "POS", value: "pos" }
        ];
      case "client":
        if (this.isClientParent) {
          return [
            { name: "Pilih tipe akun", value: "" },
            { name: "Client Parent", value: "client_parent" },
            { name: "Client Branch", value: "client_branch" }
          ];
        }
        return [
          { name: "Pilih tipe akun", value: "" },
          { name: "Client Branch", value: "client_branch" }
        ];
      default:
        return [{ name: "Pilih tipe akun", value: "" }];
    }
  }

  // Role
  roleSelect = false;
  onOpenRoleSelect() {
    this.roleSelect = true;
  }
  onCloseRoleSelect() {
    this.roleSelect = false;
  }
  roleName = "";
  roleValue = 0;
  onSelectRole(name: string, value: number) {
    this.onCloseRoleSelect();
    this.roleName = name;
    this.roleValue = value;
    this.assignTo = [{ name: "Semua", value: "All" }]
  }

  get roleData() {
    return [{ name: "Pilih role", value: "" }, ...UserController.roleDataList];
  }

  // Reference
  loadingReference = false;
  loadingDivision = false;
  loadingShuttle = false;
  referenceName: any = "";
  divisionName: any = "";
  shuttleName: any = "";
  focusListReference() {
    this.loadingReference = true;
    this.fetchListReference("");
  }
  fetchListReference = debounce(async (search: string) => {
    this.loadingReference = true;
    await UserController.getReference(search);
    this.loadingReference = false;
  }, 250);
  get referenceDataList() {
    return this.typeValue.includes("client")
      ? UserController.referenceDataList.filter((key: any) => {
          return key.isStatusClientActive;
        })
      : UserController.referenceDataList;
  }
  isReferenceEmptyHub = false;
  async onSelectReference(value: any) {
    this.isReferenceEmptyHub = false;
    if (value) {
      this.referenceName = value;
      await this.fetchListHub();
      await this.fetchListShuttle("");
      await this.$nextTick();
      this.hubName = new OptionsClass(); // reset hubName
      this.handleHubBySelectReference();
      this.shuttleName = "";
    } else {
      this.shuttleName = "";
      this.referenceName = "";
      this.hubName = new OptionsClass(); // reset hubName
    }
  }

  handleHubBySelectReference() {
    if (this.listHubDataList.length === 1) {
      this.hubName = this.listHubDataList[0];
    }

    if (!this.listHubDataList.length) {
      this.isReferenceEmptyHub = true;
    }
  }
  


  // Field Division
  focusListDivision() {
    this.loadingDivision = true;
    this.fetchListDivision("");
  }
  fetchListDivision = debounce(async (search: string) => {
    this.loadingDivision = true;
    await UserController.getDivision(search);
    this.loadingDivision = false;
  }, 250);
  
    get divisionDataList() {
    return UserController.divisionDataList.map(item => ({
      name: item.divisionName,
      value: item.divisionId
    }));
  }


  onSelectDivision(value: any) {
    if (value) {
      this.divisionName = value;
      this.isDivisionEmptyHub = false;
      UserController.getRoleWithDivision({
        // eslint-disable-next-line @typescript-eslint/camelcase
        account_type: this.typeValue.split("_")[0],
        // eslint-disable-next-line @typescript-eslint/camelcase
        division_id: value.value
      });
    }
  }

  // Field Shuttle
  focusListShuttle() {
    this.loadingShuttle = true;
    this.fetchListShuttle("");
  }


  fetchListShuttle = debounce(async (search: string) => {
    this.loadingShuttle = true;

    const hubId = Number(this.hubName?.value ?? 0);
    const partnerId = Number(this.referenceName?.value ?? 0);

    await UserController.getShuttle({
      search,
      hubId,
      partnerId
    });

    this.loadingShuttle = false;
  }, 250);


    get shuttleDataList() {
    return UserController.shuttleDataList.map(item => ({
      name: item.shuttleName,
      value: item.shuttleId
    }));
  }
  onSelectShuttle(value: any) {
    if (value) {
      this.shuttleName = value;
    }
  }

  get showHubField() {
    return this.typeName.match(/^Console$/)
  }

  get showHubNewField() {
    return this.typeName.match(/^Console$/) && this.referenceName.value && this.roleName
  }

  get showShuttleFiled() {
    return this.referenceName.value && this.roleName;
  }



  hubPage = 1;
  hubName: OptionsClass = new OptionsClass();
  loadingHub = false;
  listHub: Hub[] = [];
  get listHubDataList() {
    return [
      ...this.listHub.map(hub => new OptionsClass({
        name: hub.hubName,
        value: hub.hubId.toString()
      }))
    ]
  }

  async fetchListHub() {
    if (!this.typeName.match(/^Console$/)) return;
    try {
      this.hubPage = 1;
      this.loadingHub = true;
      const hubList = await HubController.getHubList(new RequestHubList({
        page: this.hubPage,
        partnerId: this.referenceName.value,
        city: this.referenceName.partnerCityCode,
        status: 'active'
      }))

      this.listHub = hubList.data;
    } catch(err) {
      this.listHub = [];
    } finally {
      this.loadingHub = false;
    }
  }

  async fetchListHubInfiniteScroll() {
    this.hubPage++
    try {
      this.loadingHub = true;
      const hubList = await HubController.getHubList(new RequestHubList({
        page: this.hubPage,
        partnerId: this.referenceName.value,
        city: this.referenceName.partnerCityCode,
        status: 'active'
      }))

      this.listHub.push(...hubList.data);
    } catch(err) {
      this.listHub = [];
    } finally {
      this.loadingHub = false;
    }
  }

  onSelectHub(value: OptionsClass) {
    if (!value) return this.hubName = new OptionsClass();
    this.hubName = value;
  }

  // validation username
  username = "";
  validUsername = true;

  validateUsername() {
    this.validUsername = /^\S*$/.test(this.username);
  }

  // validation email
  email = "";
  validEmail = true;

  validateEmail() {
    this.validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
    this.whitelistEmail();
  }

  // validate whitelist email
  isWhitelistEmail = false;

  whitelistEmail() {
    this.isWhitelistEmail = false;
    if (this.typeName.toLowerCase() === "internal") {
      const emailWhitelist = FlagsUserManagement.email_validation.getValue().split(",");

      this.isWhitelistEmail = !emailWhitelist.some(domain =>
        this.email?.toLowerCase().endsWith(domain)
      )
    }
  }

  // phone number
  phoneNumber = "";

  filterInput(e: any) {
    e.target.value = formatInputNumberOnlyV2(e.target.value);
  }

    get isFormValid() {
    const isInternal = this.typeName === "Internal";
    const isConsole = this.typeName === "Console";

    
    const divisionValue = this.divisionName?.value ?? 0;
    const shuttleValue = this.shuttleName?.value ?? 0;

    const isDivisionValid = !isInternal || (isInternal && divisionValue !== 0);
    const isShuttleValid = !isConsole || (isConsole && shuttleValue !== 0);

    return [
      this.username?.trim() !== "",
      this.email?.trim() !== "",
      this.phoneNumber?.trim() !== "",
      this.validUsername,
      this.validEmail,
      this.typeValue !== "",
      this.roleValue !== 0,
      this.isValidAssignTo,
      this.isValidHub,
      !this.isWhitelistEmail,
      isDivisionValid
    ].every(valid => valid);
  }



  get isValidAssignTo() {
    return this.isShowAssigned3Lc ? this.assignTo.length : this.isValidReference 
  }
  get isValidReference() {
    if (this.typeName.match(/^Internal$|^Customer Service$/)) {
      return true;
    }
    return this.referenceName !== "";
  }

  get isValidHub() {
    if (this.showHubField && !this.isReferenceEmptyHub) return !!this.hubName.value;
    return true;
  }

  get isShowAssigned3Lc() {
    return isAssigned3lc({ accountType: this.typeName, roleName: this.roleName })
  }

  assignTo = [{ name: "Semua", value: "All" }]
  dataListCity: CityData[] = [];
  // origin city
  async fetchCity(search: string) {
   const city = await LocationController.getCityList({
      search: search,
      status: "active",
      page: 1,
      limit: 20,
      newEndpoint: true
    });
    this.dataListCity = city.cityData
  }
  filterCity = debounce((search: string) => {
    if (search.length > 2 || !search) this.fetchCity(search);
  }, 250);
  get cityExcludeOptions() {
    return this.dataListCity.map((e) => ({
      id: e.id,
      name: `${e.code}`,
      value: `${e.code}`,
    }));
  }
  get cityOptions() {
    return [
      {
        name: "Semua",
        value: "All",
      },
      ...this.cityExcludeOptions,
    ];
  }
  get isLoadingCity() {
    return LocationController.isLoading;
  }
  async fetchCityListInfiniteScroll(search = "") {
    const currentPage = LocationController.cityData.pagination.page + 1;
    const city = await LocationController.getCityList({
      search: search,
      status: "active",
      page: currentPage,
      limit: 20,
      newEndpoint: true
    });
    this.dataListCity.push(...city.cityData);
  }
  
  get showRoleWithDivision() {
    return this.isDivisionEmptyHub && this.typeName === 'Internal';
  }
}
</script>

<style>
/* Toggle */
.toggle-switch,
.toggle-switch .toggle-knob {
  -moz-transition: all 0.2s ease-in;
  -webkit-transition: all 0.2s ease-in;
  -o-transition: all 0.2s ease-in;
  transition: all 0.2s ease-in;
}

.toggle-switch {
  height: 30px;
  width: 55px;
  margin: 2px;
  margin-bottom: 5px;
  border-radius: 30px;
  border: solid 1px #d2d6de;
  box-shadow: inset 1px 1px 9px -3px rgba(4, 4, 4, 0.08),
    1px 2px 6px -2px rgba(0, 0, 0, 0.01);
}

.toggle-switch .toggle-knob {
  width: 28px;
  height: 26px;
  border: solid 1px rgba(126, 126, 126, 0.07);
  box-shadow: 0 1px 3px rgba(107, 106, 106, 0.26),
    0 5px 1px rgba(107, 106, 106, 0.13);
  border-radius: 26px;
  margin: 1px 1px;
}

.toggle-switch.toggle-active {
  border: solid 1px transparent;
}

.toggle-switch.toggle-active .toggle-knob {
  margin-left: 24px;
}

#account-type-input
  > div.inline-block.relative.bottom-0.left-0.text-12px.xxl\:text-14px.mr-2.cursor-pointer {
  margin-right: 0px;
}

.disabled-hub-field,
.disabled-hub-field input {
  @apply bg-gray-lp-1500;
}
</style>
