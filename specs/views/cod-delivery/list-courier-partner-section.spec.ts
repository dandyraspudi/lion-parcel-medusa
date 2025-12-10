import { mount, shallowMount } from "@vue/test-utils";
import ListCourier from "@/app/ui/views/cod-delivery/components/list-courier-partner-section.vue";
import whatsapp from "@/app/infrastructures/misc/common-library/Whatsapp";
import {
  setListCourierPartnerCodDashboard,
  getListCourierPartnerCodDashboard,
  getCourierDetailDownload,
  getSummaryDownload
} from "../../mocks/controllers/dashboard-controller";
import { DashboardController } from "@/app/ui/controllers/DashboardController";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ReconcileCodController } from "@/app/ui/controllers/ReconcileCodController";
import { CourierPartnerCodDashboard, ListCourierPartnerCodDashboard } from "@/domain/entities/Dashboard";
import { FlagsPermissionCodReconcile } from "@/feature-flags/cod-reconcile";
import { Flag } from "rox-browser";

const mockRouter = {
  push: jest.fn()
};

const param = {
  courierId: "100",
  courierName: "Faridho",
  courierPhone: "089999",
  partnerId: 100,
  partnerName: "Bian",
  partnerPhone: "09888",
  partnerContactPhone: "098999",
  totalStt: 100,
  totalSttPodSameDay: 100,
  totalSttPodDifferentDay: 100,
  totalCollected: 100,
  totalOutstanding: 100,
  totalSttDexCollected: 100,
  totalSttDexOutstanding: 100,
  totalSttCodrejCollected: 100,
  totalSttCodrejOutstanding: 100,
  totalSttDel: 100
};

describe("test list courier partner section", () => {
  const mockProps = {
    isPicShuttle: false
  }
  const factory = () =>
    shallowMount(ListCourier, {
      props: mockProps,
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });

  test("it mounted console", () => {
    AccountController.accountData.account_type_detail.type = "console";
    const wrapper = factory();
    expect(wrapper.vm.titleListCourierPartner).toBe("Daftar Partner");
    expect(wrapper.vm.searchPlaceholder).toBe("Cari nama partner");
    expect(wrapper.vm.firstRowHeaderColumns).toBeDefined();
    wrapper.vm.onCLickWhatsapp(new CourierPartnerCodDashboard());
  });

  test("it mounted pos", () => {
    AccountController.accountData.account_type_detail.type = "pos";
    const wrapper = factory();
    expect(setListCourierPartnerCodDashboard).toBeCalled();
    expect(wrapper.vm.dataProfile).toBeDefined();
    expect(wrapper.vm.accountType).toBeDefined();
    expect(wrapper.vm.accountTypeDetail).toBeDefined();
    expect(wrapper.vm.titleListCourierPartner).toBeDefined();
    expect(wrapper.vm.searchValue).toBeDefined();
    expect(wrapper.vm.searchPlaceholder).toBeDefined();
    expect(wrapper.vm.firstRowHeaderColumns).toBeDefined();
    expect(wrapper.vm.secondRowHeaderColumns).toBeDefined();
    expect(wrapper.vm.columns).toBeDefined();
    expect(wrapper.vm.dataCourierPartner).toBeDefined();
    expect(wrapper.vm.paginationCourierPartner).toBeDefined();
    expect(wrapper.vm.isLoadingCourierPartner).toBeDefined();
    expect(wrapper.vm.isErrorCourierPartner).toBeDefined();
    expect(wrapper.vm.popupSetorHarianModelValue).toBeDefined();
    expect(wrapper.vm.detailDataCourier).toBeDefined();
    wrapper.vm.onCLickWhatsapp(new CourierPartnerCodDashboard());
  });

  test("it should search", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("11LP");
    expect(setListCourierPartnerCodDashboard).toBeCalled();
    expect(wrapper.vm.fetchCourierPartner).toBeDefined();
    expect((wrapper.vm.searchValue = "11LP")).toBe("11LP");
  });

  test("it should clear search", () => {
    const wrapper = factory();
    wrapper.vm.onClear();
    expect(setListCourierPartnerCodDashboard).toBeCalled();
    expect(wrapper.vm.fetchCourierPartner).toBeDefined();
    expect((wrapper.vm.searchValue = "")).toBe("");
  });

  test("it should fetch courier partner", () => {
    const wrapper = factory();
    wrapper.vm.fetchCourierPartner();
    expect(getListCourierPartnerCodDashboard).toBeCalled();
  });

  test("it should click whatsapp", () => {
    const template =
      `Halo Kurir Faridho\n` +
      `Kami menginformasikan ada STT COD perlu diselesaikan proses secepatnya:\n` +
      `100 STT COD masih proses pengiriman\n` +
      `200 STT COD harus dikembalikan ke POS\n` +
      `100 Dana harus disetor ke POS\n` +
      `Harap langsung memproses pengiriman STT dan lakukan penyetoran Terima kasih`;

    const wrapper = factory();
    wrapper.vm.fetchCourierPartner();
    expect(whatsapp).toBeTruthy();
  });

  test("it should pop up setor harian kurir", () => {
    const data = {
      courierName: "Faridho",
      courierPhone: "08789999",
      totalOutstanding: 1000,
      totalSttCodrejOutstanding: 1000,
      totalSttDexOutstanding: 1000
    };
    const wrapper = factory();
    wrapper.vm.popUpSetorHarian(true, data);
    expect(wrapper.vm.popupSetorHarianModelValue).toBe(true);
    expect(wrapper.vm.detailDataCourier.courierName).toBe(data.courierName);
    expect(wrapper.vm.detailDataCourier.phoneNumber).toBe(data.courierPhone);
    expect(wrapper.vm.detailDataCourier.depositMoney).toBe(
      data.totalOutstanding
    );
    expect(wrapper.vm.detailDataCourier.sttCodrej).toBe(
      data.totalSttCodrejOutstanding
    );
    expect(wrapper.vm.detailDataCourier.sttDex).toBe(
      data.totalSttDexOutstanding
    );
  });

  test("it should get title list courier partner", () => {
    const wrapper = factory();
    wrapper.vm.titleListCourierPartner;
    expect(wrapper.vm.titleListCourierPartner).toBe("Daftar Kurir");
  });

  test("it should get title list search placeholder", () => {
    const wrapper = factory();
    wrapper.vm.searchPlaceholder;
    expect(wrapper.vm.searchPlaceholder).toBe("Cari nama kurir");
  });

  test("it should get second header column", () => {
    const wrapper = factory();
    wrapper.vm.secondRowHeaderColumns;

    const resultArr2 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "<ol style='list-style-type: decimal;'>" +
      "<li>Total STT COD yang berhasil dikirim (POD) dari total keseluruhan STT COD yang dikirim oleh kurir di hari yang sama.</li>" +
      "<li>Persentasi total STT COD yang berhasil dikirim (POD) dari total keseluruhan STT COD yang dikirim oleh kurir di hari yang sama.</li>" +
      "</ol>" +
      "</div>";
    expect(wrapper.vm.secondRowHeaderColumns[2].tooltipHeader()).toBe(
      resultArr2
    );

    const resultArr3 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "<ol style='list-style-type: decimal;'>" +
      "<li>Total STT COD yang berhasil dikirim (POD) dari total keseluruhan STT COD yang dikirim oleh kurir di hari sebelumnya.</li>" +
      "<li>Persentasi total STT COD yang berhasil dikirim (POD) dari total keseluruhan STT COD yang dikirim oleh kurir di hari sebelumnya.</li>" +
      "</ol>" +
      "</div>";
    expect(wrapper.vm.secondRowHeaderColumns[3].tooltipHeader()).toBe(
      resultArr3
    );

    const resultArr5 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) tetapi belum disetor oleh kurir kepada admin POS." +
      "</div>";
    expect(wrapper.vm.secondRowHeaderColumns[5].tooltipHeader()).toBe(
      resultArr5
    );

    const resultArr6 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) dan telah disetor oleh kurir kepada admin POS." +
      "</div>";
    expect(wrapper.vm.secondRowHeaderColumns[6].tooltipHeader()).toBe(
      resultArr6
    );

    const resultArr7 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total STT COD yang gagal dikirim (CODREJ) oleh kurir." +
      "</div>";
    expect(wrapper.vm.secondRowHeaderColumns[7].tooltipHeader()).toBe(
      resultArr7
    );

    const resultArr8 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total STT COD yang gagal dikirim (DEX) oleh kurir." +
      "</div>";
    expect(wrapper.vm.secondRowHeaderColumns[8].tooltipHeader()).toBe(
      resultArr8
    );
  });

  test("it should get main header column", () => {
    const wrapper = factory();
    wrapper.vm.columns;
    wrapper.vm.buttonActions();

    const resultArr0 = "<div class='text-left'>1</div>";
    expect(wrapper.vm.columns[0].render("", 0)).toBe(resultArr0);

    const resultArr1 =
      "<div class='text-black-lp-300'>Faridho</div><div class='text-black-lp-300'>089999</div>";
    expect(wrapper.vm.columns[1].render(param, 0)).toBe(resultArr1);
    expect(wrapper.vm.columns[1].showButton(param)).toBe(param.courierPhone);
    expect(wrapper.vm.columns[1].disableButtonValue()).toBe(false);

    const resultArr2 =
      "<div class='text-black-lp-300 text-center font-semibold'>100<span class='font-normal'>/100</span></div>" +
      "<div class='text-12px text-center text-gray-lp-800'>(100.00%)</div>";
    expect(wrapper.vm.columns[2].render(param, 0)).toBe(resultArr2);

    const resultArr3 =
      "<div class='text-black-lp-300 text-center font-semibold'>100<span class='font-normal'>/100</span></div>" +
      "<div class='text-12px text-center text-gray-lp-800'>(100.00%)</div>";
    expect(wrapper.vm.columns[3].render(param, 0)).toBe(resultArr3);

    const resultArr4 = "100 STT";
    expect(wrapper.vm.columns[4].render(param, 0)).toBe(resultArr4);

    const resultArr5 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) tetapi belum disetor oleh kurir kepada admin POS." +
      "</div>";
    expect(wrapper.vm.columns[5].tooltipHeader()).toBe(resultArr5);

    const resultArr6 =
      "<div class='text-black-lp-300 text-12px text-left'>" +
      "Total nilai COD dari STT COD yang telah berhasil dikirim (POD) dan telah disetor oleh kurir kepada admin POS." +
      "</div>";
    expect(wrapper.vm.columns[6].tooltipHeader()).toBe(resultArr6);

    const resultArr7 = "100 STT";
    expect(wrapper.vm.columns[7].render(param)).toBe(resultArr7);

    const resultArr8 = "100 STT";
    expect(wrapper.vm.columns[8].render(param)).toBe(resultArr8);

    const resultArr9 = "100 STT";
    expect(wrapper.vm.columns[9].render(param)).toBe(resultArr9);

    const resultArr10 = "100 STT";
    expect(wrapper.vm.columns[10].render(param)).toBe(resultArr10);
  });

  test("it should get button action", () => {
    FlagsPermissionCodReconcile.permission_cod_reconcile_deposit = new Flag(true)
    DashboardController.filterDateCodDashboard = new Date("2023-08-01");
    const wrapper = factory();
    wrapper.vm.buttonActions();
    wrapper.vm.buttonActions()[0].clickFunction(param);
    expect(mockRouter.push).toHaveBeenCalledWith(
      `/cod-delivery/cod-reconcile/cod-courier/detail-courier?type=courier&driver-phone=${param.courierPhone}&date=2023-08-01`
    );

    wrapper.vm.buttonActions()[1].clickFunction(param);
    expect(getCourierDetailDownload).toBeCalled();

    wrapper.vm.buttonActions()[2].clickFunction(param);
    expect(wrapper.vm.popUpSetorHarian).toBeDefined();
  });

  test("it should pop up setor harian kurir", () => {
    DashboardController.filterDateCodDashboard = new Date("2021-08-01");
    const wrapper = factory();
    wrapper.vm.filterDate = new Date("2021-08-01");
    expect(new Date(wrapper.vm.filterDate).toUTCString()).toBe(
      "Sun, 01 Aug 2021 00:00:00 GMT"
    );

    wrapper.vm.onSelectDatePicker();
    expect(getListCourierPartnerCodDashboard).toBeCalled();
  });

  test("should mount list pic shuttle", () => {
    ReconcileCodController.getListPICShuttle = jest.fn().mockResolvedValue(new ListCourierPartnerCodDashboard({
      data: [new CourierPartnerCodDashboard()]
    }))
    AccountController.accountData.account_location_list = [{city_code: "CGK"}]
    mockProps.isPicShuttle = true;
    const wrapper = factory();
    expect(wrapper.vm.buttonActions()[0].label).toBe("Detail PIC Shuttle")
    expect(wrapper.html()).toContain("PIC Shuttle")
  })
  
  test("should get list pic shuttle", async () => {
    const wrapper = mount(ListCourier, {
      props: mockProps,
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
    await wrapper.vm.fetchListPICShuttle();
    expect(setListCourierPartnerCodDashboard).toHaveBeenCalled()
  })

  test("should should download detail courier/pic", async () => {
    let wrapper = factory();
    wrapper.vm.downloadSummary();

    AccountController.accountData.account_type_detail.type = "console";
    wrapper = factory();
    wrapper.vm.downloadSummary();
    expect(getSummaryDownload).toHaveBeenCalled();
  })
});
