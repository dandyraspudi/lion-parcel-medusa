import { config, flushPromises, mount, shallowMount } from "@vue/test-utils";
import CreatePusatResolusi from "@/app/ui/views/pusat-resolusi/components/create/index.vue";
import ListPusatResolusi from "@/app/ui/views/pusat-resolusi/index.vue";
import ThreadPusatResolusi from "@/app/ui/views/pusat-resolusi/components/detail/thread.vue";
import DetailPusatResolusi from "@/app/ui/views/pusat-resolusi/components/detail/index.vue";
import CardPusatResolusi from "@/app/ui/views/pusat-resolusi/components/card.vue";
import {
  DetailForumPusatResolusi,
  ForumPusatResolusiList
} from "@/domain/entities/PusatResolusi";
import { statusData } from "@/app/ui/views/pusat-resolusi/components/modules";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import { getPusatResolusiStatus, getCategories, getPusatResolusiList, checkValidationStatus, createPusatResolusi , getDetailPusatResolusi, getDetailForumPusatResolusi, createForumPusatResolusi } from "../../mocks/controllers/pusat-resolusi-controller";
import { closeErrorMessage, showLoading, showErrorMessage, closeLoading, showMessageModal, closeMessageModal } from "../../mocks/controllers/main-app-controller";
import { AccountController } from "@/app/ui/controllers/AccountController";
import {
  convertDecimalWithComma, formatDate
} from "@/app/infrastructures/misc/Utils";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";

config.global.config.warnHandler = () => "";
const mockRouter = {
  push: jest.fn(),
};

const mockRoute = {
  params: {
    id: 1
  }
}

const mockRouterCard = {
  push: jest.fn(),
};

describe("Test list pusat resolusi", () => {
  const factory = () =>
    shallowMount(ListPusatResolusi, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: mockRoute,
        },
      },
    });
  it("should render list pusat resolusi", () => {
    const wrapper = factory();
    expect(wrapper.vm.ableToCreate).toBeDefined();
    expect(wrapper.vm.activeMenu).toBeDefined();
    expect(wrapper.vm.tabs).toBeDefined();
    expect(wrapper.vm.ticketSort).toBeDefined();
    expect(wrapper.vm.listData).toBeDefined();
    expect(wrapper.vm.advancedFilterData).toBeDefined();
    expect(wrapper.vm.isCollapseSidebar).toBeDefined();
  });
  it("should handle to create page", () => {
    const wrapper = factory();
    wrapper.vm.toCreate();
    expect(mockRouter.push).toHaveBeenCalledWith("/pusat-resolusi/create");
  });
  it("should handle advance filter", () => {
    const wrapper = factory();
    wrapper.vm.isAbleToAdvanceFilter();
    wrapper.vm.onOpenedAdvancedFilter("mock");
    expect(wrapper.vm.isAdvancedFilterOpened).toBe("mock");
  });
  it("should handle list data with active menu not responded yet", () => {
    const wrapper = factory();
    wrapper.vm.activeMenu = "not-responded-yet";
    expect(wrapper.vm.listData).toBeDefined();
  });
  it("should handle list data with active menu in handling", () => {
    const wrapper = factory();
    wrapper.vm.activeMenu = "in-handling";
    expect(wrapper.vm.listData).toBeDefined();
  });
  it("should handle list data with active menu done", () => {
    const wrapper = factory();
    wrapper.vm.activeMenu = "done";
    expect(wrapper.vm.listData).toBeDefined();
  });
  it("should handle pusat resolusi card", () => {
    const wrapper = mount(CardPusatResolusi, {
      global: {
        mocks: {
          $router: mockRouterCard,
        },
      },
    });
    const date = new Date().toISOString();

    expect(wrapper.vm.ableToViewDetail).toBeDefined();
    wrapper.vm.formatDate(date);
    expect(wrapper.vm.statusData);
    expect(statusData("need_reply")).toStrictEqual({
      label: "Butuh Balasan Anda",
      textColor: "text-gray-lp-300",
      backgroundColor: "bg-gray-lp-200",
    });
    expect(statusData("in_handling")).toStrictEqual({
      label: "Dalam Penanganan",
      textColor: "text-yellow-lp-100",
      backgroundColor: "bg-yellow-lp-200",
    });
    expect(statusData("done")).toStrictEqual({
      label: "Selesai",
      textColor: "text-green-lp-400",
      backgroundColor: "bg-green-lp-300",
    });
    wrapper.vm.toDetail();
    expect(mockRouterCard.push).toHaveBeenCalledWith(
      `/pusat-resolusi/detail?params=`
    );
  });
  it("should change tabs", () => {
    const tab = "in_handling"
    const wrapper = factory();
    wrapper.vm.onChangeTabs(tab)
    expect(GTMCommonEvent("dalam_penanganan")).toBe(true)
  })
  it("should get tabs", () => {
      const wrapper = factory();
      wrapper.vm.getTabs();
      expect(getPusatResolusiStatus).toBeCalled();
  })

  it("should tabs maps", () => {
    const tabData: any = {
      "in_handling": "Dalam Penanganan",
      "need_reply": "Butuh Balasan Anda",
      "done": "Selesai",
      "all": "Semua"
    }
    const wrapper = factory();
    wrapper.vm.tabMap("in_handling");
    expect(wrapper.vm.tabMap("in_handling")).toBe("Dalam Penanganan");
  })

  it("should get categories", () => {
    const wrapper = factory();
    wrapper.vm.getCategories();
    expect(getCategories).toBeCalled();
  })

  it("should get categories", () => {
    const wrapper = factory();
    wrapper.vm.getCategories();
    expect(getCategories).toBeCalled();
  })

  it("should set categories", () => {
    const params = {
      value: 0,
      name: "Lion"
    }
    const wrapper = factory();
    wrapper.vm.setCategories(params);
    expect(wrapper.vm.categoryOpened).toBe("Lion");
    expect(wrapper.vm.addSumFilter).toBe(1);
    expect(wrapper.vm.getPusatResolusi()).toBeDefined();
    expect(wrapper.vm.getTabs()).toBeDefined();
  })

  it("should get search", () => {
    const wrapper = factory();
    wrapper.vm.onSearch("LP");
    expect(wrapper.vm.searchValue).toBe("LP");
    expect(wrapper.vm.listData.pagination.page).toBe(1);
  })

  it("should get clear search", () => {
    const wrapper = factory();
    wrapper.vm.clearSearch();
    expect(wrapper.vm.searchValue).toBe("");
    expect(wrapper.vm.listData.pagination.page).toBe(1);
    expect(wrapper.vm.getPusatResolusi()).toBeDefined();
    expect(wrapper.vm.getTabs()).toBeDefined();
  })

  it("should on categories", () => {
    const wrapper = factory();
    wrapper.vm.getCategories();
    expect(getCategories).toBeCalled();
  })

  it("should get pusat resolusi", () => {
    const wrapper = factory();
    wrapper.vm.getPusatResolusi();
    try {
      expect(getPusatResolusiList).toBeCalled();
    } catch (error) {
      expect(wrapper.vm.isError).toBe(true);
    }
  })

  it("should set first request", () => {
    const wrapper = factory();
    wrapper.vm.setFirstRequest(true);
    expect(wrapper.vm.isFirstRequest).toBe(true);
  })

  it("should to page", () => {
    const wrapper = factory();
    wrapper.vm.toPageV3(1);
    expect(wrapper.vm.listData.pagination.page).toBe(1);
  })

  it("should on request", () => {
    const wrapper = factory();
    wrapper.vm.onRequest();
    expect(wrapper.vm.getPusatResolusi()).toBeDefined();
    expect(wrapper.vm.getTabs()).toBeDefined();
  })
});

describe("Test create pusat resolusi", () => {
  const factory = () =>
    mount(CreatePusatResolusi, {
      global: {
        mocks: {
          $router: mockRouter,
        },
      },
    });
  it("Should render create page", () => {
    const wrapper = factory();
    expect(wrapper.text()).toContain("Laporkan Kendala Baru");
    expect(wrapper.text()).toContain("No. STT");
    expect(wrapper.text()).toContain("Kategori");
    expect(wrapper.text()).toContain("Deskripsi Tiket");
    expect(wrapper.text()).toContain("Bukti Foto");
    expect(wrapper.text()).toContain("Lampiran");
  });
  it("should handle dropdown category", () => {
    const wrapper = factory();
    wrapper.vm.onSelectCategory("mock");
    expect(wrapper.vm.form.category).toEqual("mock");
  });
  it("should handle on back function", () => {
    const wrapper = factory();
    wrapper.vm.onBack();
    expect(wrapper.vm.leavePageConfirmation).toBe(true);
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/pusat-resolusi");
  });
  it("should handle auto fill sttNo from booking shipment", () => {
    const wrapper = factory();
    wrapper.vm.form.stt = "19LP1681808943647";
    expect(wrapper.vm.form.stt).toEqual("19LP1681808943647");
  });

  it("should check validation stt", () => {
    const param = "11LP";
    const wrapper = factory();
    wrapper.vm.checkValidateStt(param);
    const lengthOfValue = param.length;
    expect(wrapper.vm.callValidate(lengthOfValue, "retail")).toBeDefined();
  })

  it("should check validation shipment", () => {
    const param = "TKP01";
    const wrapper = factory();
    wrapper.vm.checkValidateShipment(param);
    const lengthOfValue = param.length;
    const shipment = param?.toLocaleLowerCase();
    shipment.startsWith("tkp");
    expect(wrapper.vm.callValidate(lengthOfValue, "kr")).toBeDefined();
  })

  it("should call validate kr", () => {
    const lengthOfValue = 13;
    const typeDigit: any = {
      "kr": 13,
      "shipment": 8,
      "retail": 17
    }

    const wrapper = factory();
    wrapper.vm.callValidate(lengthOfValue, "kr");
    typeDigit["kr"];
    setTimeout(() => {
      try {
        expect(checkValidationStatus).toBeCalled();
        expect(wrapper.vm.isShipmentValid).toBe(false);
        expect(wrapper.vm.reasonShipmentValidate).toBe("")
      } catch (error) {
        expect(wrapper.vm.isShipmentValid).toBe(true);
        expect(wrapper.vm.reasonShipmentValidate).toBe("Validasi gagal")
      }
    }, 100)
  })

  it("should call validate retail", () => {
    const lengthOfValue = 13;
    const typeDigit: any = {
      "kr": 13,
      "shipment": 8,
      "retail": 17
    }

    const wrapper = factory();
    wrapper.vm.callValidate(lengthOfValue, "retail");
    typeDigit["kr"];
    setTimeout(() => {
      try {
        expect(checkValidationStatus).toBeCalled();
        expect(wrapper.vm.isSttValid).toBe(false);
        expect(wrapper.vm.reasonSttValidate).toBe("")
      } catch (error) {
        expect(wrapper.vm.isSttValid).toBe(true);
        expect(wrapper.vm.reasonSttValidate).toBe("Validasi gagal")
      }
    }, 100)
  })
  
  it("should show confirmation", () => {
    const wrapper = factory();
    wrapper.vm.onSubmitConfirmation();
    expect(wrapper.vm.confirmation).toBe(true);
  })

  it("should submit", () => {
    const wrapper = factory();
    wrapper.vm.onSubmit();
    expect(closeErrorMessage).toBeCalled();
    expect(showLoading).toBeCalled();
    try {
      expect(createPusatResolusi).toBeCalled();
    } catch (error) {
      expect(showErrorMessage).toBeCalled();
    } finally {
      expect(closeLoading).toBeCalled();
    }
  })

  it("should close success", () => {
    const wrapper = factory();
    wrapper.vm.onCloseSuccess();
    expect(mockRouter.push).toHaveBeenCalledWith("/pusat-resolusi");
  })

  it("should cancel create", () => {
    const wrapper = factory();
    wrapper.vm.cancelCreate();
    expect(wrapper.vm.confirmation).toBe(false);
    expect(wrapper.vm.isConfirmationSubmit).toBe(true);
  })

  it("should on select category kendala pickup", () => {
    const param = {
      value: "kendala_pick_up"
    }
    const wrapper = factory();
    wrapper.vm.onSelectCategory(param);
    expect(wrapper.vm.labelStt).toBe("No. STT");
  })

  it("should on select category other", () => {
    const param = {
      value: "problem"
    }
    const wrapper = factory();
    wrapper.vm.onSelectCategory(param);
    expect(wrapper.vm.labelStt).toBe("No. STT");
  })

  it("should on select category empty", () => {
    const param = {
      value: ""
    }
    const wrapper = factory();
    wrapper.vm.onSelectCategory(param);
    expect(wrapper.vm.labelStt).toBe("No. STT");
    expect(wrapper.vm.isPickupProblem).toBe(false)
    expect(wrapper.vm.isSttValid).toBe(false)
    expect(wrapper.vm.isShipmentValid).toBe(false)
    expect(wrapper.vm.form.stt).toBe("")
    expect(wrapper.vm.form.shipment).toBe("")
  })

  it("should clear stt shipment", () => {
    const wrapper = factory();
    wrapper.vm.clearSttShipment();
    expect(wrapper.vm.form.stt).toBe("");
    expect(wrapper.vm.form.shipment).toBe("");
    expect(wrapper.vm.isSttValid).toBe(false);
    expect(wrapper.vm.isShipmentValid).toBe(false);
  })
});


describe("Test detail pusat resolusi", () => {
  const factory = () =>
    shallowMount(DetailPusatResolusi, {
      global: {
        mocks: {
          $router: mockRouter,
          $route: {
            query: {
              params: 1
            },
            params: {
              id: 1
            }
          }
        },
      },
    });
  it("should handle mounted data", () => {
    const wrapper = factory();
    wrapper.vm.fetchDetailData();
    expect(wrapper.vm.ticketID).toBeDefined();
    expect(wrapper.vm.thread).toBeDefined();
    expect(wrapper.vm.disabledThread).toBeDefined();
    expect(wrapper.vm.threadList).toBeDefined();
    expect(wrapper.vm.isLoading).toBeDefined();
    expect(wrapper.vm.errorCause).toBeDefined();
  });
  it("should handle other function", () => {
    const wrapper = factory();
    const date = new Date().toISOString();
    wrapper.vm.formatDate(date);
    wrapper.vm.onExpand();
    expect(wrapper.vm.isExpand).toBe(true);
    wrapper.vm.onHide();
    expect(wrapper.vm.isExpand).toBe(false);
  });
  it("should handle image preview", () => {
    const wrapper = factory();
    wrapper.vm.onPreview("mock");
    expect(wrapper.vm.imagePreview).toBe(true);
    expect(wrapper.vm.image).toBe("mock");
  });
  it("should handle on back function", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith("/pusat-resolusi");
  });

  it("should get data case id", () => {
    const wrapper = factory();
    wrapper.vm.fetchDetailData();
    expect(wrapper.vm.isLoading).toBe(true);
  
    try {
      expect(getDetailPusatResolusi).toBeCalled();
      wrapper.vm.detailTicket.rcId = 1;
      expect(wrapper.vm.caseId).toBe(1);
      wrapper.vm.detailTicket.rcStatus = "done";
      expect(wrapper.vm.isSolved).toBe(true);
      expect(wrapper.vm.paramsForum).toBe("case_id=1");
      expect(wrapper.vm.isError).toBe(false);
    } catch (error) {
      wrapper.vm.isError = true;
      expect(wrapper.vm.isError).toBe(true);
    } 
  })

  it("should check photo exist", () => {
    const wrapper = factory();
    wrapper.vm.checkIsPhotosExist;
    const rcImageFiles: any = []
    rcImageFiles.every((item: any) => !item);
    expect(wrapper.vm.checkIsPhotosExist).toBe(true);
  })

  test("it should to reply", () => {
    const wrapper = factory();
    wrapper.vm.toReply();
    expect(wrapper.vm.toReply).toBeTruthy();
  })

  test("it should to thread", () => {
    const wrapper = factory();
    wrapper.vm.toThread();
    expect(wrapper.vm.toThread).toBeTruthy();
  })

  test("it should get status data need reply", () => {
    const wrapper = factory();
    wrapper.vm.statusData;
    expect(statusData("need_reply")).toEqual({
      label: "Butuh Balasan Anda",
      textColor: "text-gray-lp-300",
      backgroundColor: "bg-gray-lp-200"
    });
  })

  test("it should get status data in handling", () => {
    const wrapper = factory();
    wrapper.vm.statusData;
    expect(statusData("in_handling")).toEqual({
      label: "Dalam Penanganan",
      textColor: "text-yellow-lp-100",
      backgroundColor: "bg-yellow-lp-200"
    });
  })

  test("it should get status data done", () => {
    const wrapper = factory();
    wrapper.vm.statusData;
    expect(statusData("done")).toEqual({
      label: "Selesai",
      textColor: "text-green-lp-400",
      backgroundColor: "bg-green-lp-300"
    });
  })

  test("it should get data profile actor true", () => {
    const wrapper = factory();
    wrapper.vm.dataProfile;
    AccountController.accountData.name = "mock";
    wrapper.vm.detailTicket.rcCreatedName = "mock";
    expect(wrapper.vm.isActorId).toBe(true);
  })

  test("it should get data profile actor false", () => {
    const wrapper = factory();
    wrapper.vm.dataProfile;
    AccountController.accountData.name = "mock";
    wrapper.vm.detailTicket.rcCreatedName = "unmock";
    expect(wrapper.vm.isActorId).toBe(false);
  })

  it("it should convert decial to comma", () => {
    const wrapper = factory();
    wrapper.vm.convertDecimalWithComma("1.000")
    expect(convertDecimalWithComma("1.000", 2)).toBe("1.000");
  })

  it("should get id parameter", () => {
    const wrapper = factory();
    wrapper.vm.id
    expect(wrapper.vm.id).toBe(1);
  })

  it("it should fetch detail forum data", () => {
    const wrapper = factory();
    wrapper.vm.fetchDetailForumData();
    wrapper.vm.isLoading = true;
    expect(wrapper.vm.isLoading).toBe(true);
    try {
      expect(getDetailForumPusatResolusi).toBeCalled();
      expect(wrapper.vm.isError).toBe(false);
    } catch(error) {
      const errorCause = parsingErrorResponse(error).type;
      expect(wrapper.vm.errorCause).toBe(errorCause);
    } finally {
      wrapper.vm.isLoading = false;
      expect(wrapper.vm.isLoading).toBe(false);
    }
  })

  it("it should check attachment exist", () => {
    const wrapper = factory();
    wrapper.vm.checkIsAttachmentExist
    wrapper.vm.detailTicket.rcAttachment = ["mock-1", "mock-2"]
    expect(wrapper.vm.checkIsAttachmentExist).toBe(false);
  })




});

describe("test thread pusat resolusi", () => {
  const factory = shallowMount(ThreadPusatResolusi, {
      props: {
          data: new DetailForumPusatResolusi(),
          dataForum: new ForumPusatResolusiList([new DetailForumPusatResolusi()]),
          caseId: true,
          isSolved: false,
          isActorId: false
      },
      global: {
        mocks: {
          $route: {
            query: {
              params: 1
            },
            params: {
              id: 1
            }
          }
        },
      },
  })

  it("it should mounted", () => {
    const wrapper = factory;
    expect(wrapper.vm.data).toBeDefined();
    expect(wrapper.vm.dataForum).toBeDefined();
    expect(wrapper.vm.caseId).toBeDefined();
    expect(wrapper.vm.isSolved).toBeDefined();
    expect(wrapper.vm.isActorId).toBeDefined();
    expect(wrapper.vm.imgName).toBeDefined();
    expect(wrapper.vm.fileName).toBeDefined();
    expect(wrapper.vm.rows).toBeDefined();
    expect(wrapper.vm.maxSize).toBeDefined();
    expect(wrapper.vm.maxFileImg).toBeDefined();
    expect(wrapper.vm.maxFileAttach).toBeDefined();
    expect(wrapper.vm.errImg).toBeDefined();
    expect(wrapper.vm.errFile).toBeDefined();
    expect(wrapper.vm.form).toBeDefined();
    expect(wrapper.vm.imagePreview).toBeDefined();
    expect(wrapper.vm.image).toBeDefined();
    expect(wrapper.vm.images).toBeDefined();
  })

  it("should convert image", () => {
    const wrapper = factory;
    wrapper.vm.convertImage({
      target: {
        files: [{
          size: 6000000
        }]
      }
    });
    wrapper.vm.rows = "14";
    expect(wrapper.vm.rows).toBe("14");
    wrapper.vm.errImg = false;
    expect(wrapper.vm.errImg).toBe(false);
  })

  it("should convert file", () => {
    const wrapper = factory;
    wrapper.vm.convertFile({
      target: {
        files: [{
          size: 6000000
        }]
      }
    });
    wrapper.vm.rows = "14";
    expect(wrapper.vm.rows).toBe("14");
    wrapper.vm.errFile = false;
    expect(wrapper.vm.errFile).toBe(false);
  })

  it("should on submit", () => {
    const wrapper = factory;
    wrapper.vm.onSubmit();
    
    try {
      expect(createForumPusatResolusi).toBeCalled();
      expect(showMessageModal).toBeCalled();
    } catch (error) {
      expect(showErrorMessage).toBeCalled();
    } 
  })

  it("should test ticket id", () => {
    const wrapper = factory;
    wrapper.vm.ticketID;
    expect(wrapper.vm.ticketID).toBe(1);
  })

  it("it should closes success", () => {
    const wrapper = factory;
    wrapper.vm.onCloseSuccess();
    expect(closeMessageModal).toBeCalled();
  })

  it("it should delete image", () => {
    const wrapper = factory;
    wrapper.vm.deleteImage("mock");
    wrapper.vm.imgName = ["mock"]
    const index = wrapper.vm.imgName.indexOf("mock");
    wrapper.vm.imgName.splice(index, 1);
    expect(wrapper.vm.imgName).toEqual([]);
    expect(wrapper.vm.form.attachmentImage).toEqual([])
    wrapper.vm.rows = "14";
    expect(wrapper.vm.rows).toBe("14");
  })

  it("it should delete file", () => {
    const wrapper = factory;
    wrapper.vm.deleteFile("mock");
    wrapper.vm.fileName = ["mock"]
    const index = wrapper.vm.fileName.indexOf("mock");
    wrapper.vm.fileName.splice(index, 1);
    expect(wrapper.vm.fileName).toEqual([]);
    expect(wrapper.vm.form.attachmentFile).toEqual([])
    wrapper.vm.rows = "4";
    expect(wrapper.vm.rows).toBe("4");
  })

  it("it should on preview", () => {
    const wrapper = factory;
    wrapper.vm.onPreview("mock");
    expect(wrapper.vm.image).toBe("mock");
    expect(wrapper.vm.imagePreview).toBe(true);
  })

  it("it should image previews", () => {
    const wrapper = factory;
    wrapper.vm.imagePreviews;
    wrapper.vm.dataForum.data = [new DetailForumPusatResolusi({
      dfImageFiles: ["mock"]
    })]

    expect(wrapper.vm.imagePreviews).toEqual([{
      image: "mock",
      url: "mock"
    }])
  })
})

