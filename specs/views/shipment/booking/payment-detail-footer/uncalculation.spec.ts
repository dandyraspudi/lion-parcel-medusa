/* eslint-disable @typescript-eslint/camelcase */
import { flushPromises, mount, shallowMount } from "@vue/test-utils";
import Uncalculation from "@/app/ui/views/shipment/booking/create-booking/payment-detail-footer/uncalculation.vue";
import {
  getEstimationPrice,
  setIndexElement
} from "../../../../mocks/controllers/booking-controllers";

const mockRouter = {
  push: jest.fn()
};

describe("Test Uncalculation component", () => {
  const factory = () =>
    mount(Uncalculation, {
      global: {
        mocks: {
          $router: mockRouter
        }
      },
      propsData: {
        payload: {
          sttManual: "",
          referenceExternal: "",
          productName: "",
          originCity: "",
          originDistrict: "",
          destinationCity: "",
          destinationDistrict: 0,
          phoneSender: ``,
          phoneReceiver: ``,
          receiver: "",
          sender: "",
          addressReceiver: "",
          addressSender: "",
          commodityCode: "",
          commodityId: "",
          insurance: 0,
          statusGoods: "",
          estimationPrice: 0,
          taxNumber: "",
          isWoodpack: false,
          isCOD: false,
          isSaveSender: false,
          isSaveReceiver: false,
          sttPieces: [
            {
              stt_piece_length: 1,
              stt_piece_width: 1,
              stt_piece_height: 1,
              stt_piece_gross_weight: 1
            }
          ],
          isDO: false,
          isMixpack: false,
          codAmount: 0,
          codFee: 0,
          shipmentPackageId: "",
          shipmentId: "",
          sttId: "",
          sttPiecePerPack: 0,
          sttNextCommodity: "",
          otherShipperTicketCode: "",
          postalCodeDestination: ""
        }
      }
    });
  it("should handle Uncalculation mounted", () => {
    const wrapper = factory();
    expect(wrapper.vm.shipmentList).toBeDefined();
    expect(wrapper.vm.indexElement).toBeDefined();
    expect(wrapper.vm.isInterpack).toBeDefined();
  });
  it("should handle func next & prev", () => {
    const wrapper = factory();
    wrapper.vm.indexElement = 1;
    wrapper.vm.next();
    wrapper.vm.previous();
    expect(setIndexElement).toBeCalled();
  });
  it("should handle func update estimation", async () => {
    const wrapper = factory();
    wrapper.vm.updateEstimationPrice();
    await flushPromises();
    wrapper.vm.getEstimationPrice();
    expect(getEstimationPrice).toBeCalled();
  });
});
