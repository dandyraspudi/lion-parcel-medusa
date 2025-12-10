/* eslint-disable @typescript-eslint/camelcase */

import { VueWrapper, mount } from "@vue/test-utils";
import DetailDO from "@/app/ui/views/sales/clients/client-management/detail/detail-client-information/detail-delivery-order.vue";
import { DetailClientManagement } from "@/domain/entities/ClientManagement";

describe("test client registration detail codrej section", () => {
  let wrapper: VueWrapper<any>;
  const mockProps = {
    detailData: new DetailClientManagement({
      clientIsDo: true
    }),
    isForm: false
  };

  const factory = () =>
    mount(DetailDO, {
      props: mockProps
    });

  beforeEach(() => {
    wrapper = factory();
  });
  afterEach(() => {
    wrapper.unmount();
  });

  it("should render detail delivery order", () => {
    expect(wrapper.html()).toContain("Pengembalian Delivery Order");
    expect(wrapper.html()).toContain("Tipe Pembayaran Delivery Order");
  });

  it("should render client branch do payment type paid", () => {
    mockProps.detailData.clientBranchDoPaymentType = "paid";
    wrapper = factory();
    expect(wrapper.vm.deliveryOrderPaymentType).toBe("Berbayar");
    expect(wrapper.html()).toContain("Berbayar");
  });

  it("should render client branch do payment type free", () => {
    mockProps.detailData.clientBranchDoPaymentType = "free";
    wrapper = factory();
    expect(wrapper.vm.deliveryOrderPaymentType).toBe("Gratis");
    expect(wrapper.html()).toContain("Gratis");
  });

  it("should render form do", () => {
    mockProps.isForm = true;
    mockProps.detailData.clientBranchDoPaymentType = "";

    wrapper = factory();
    expect(wrapper.html()).toContain("Pilih Tipe DO");
    expect(wrapper.vm.dOOptions.length).toBe(2);

    wrapper.vm.onSelectDO(wrapper.vm.dOOptions[1]);
    expect(wrapper.vm.deliveryOrderPaymentType).toBe("Berbayar");
  });
});

