import DetailDeliveryOrder from "@/app/ui/views/sales/clients/client-registration/detail/detail-delivery-order.vue";
import { ClientRegistrationDetail } from "@/domain/entities/ClientRegistration";
import { VueWrapper, mount } from "@vue/test-utils";

describe("Test detail delivery order", () => {
  let wrapper: VueWrapper<any>;
  const mockProps = {
    detailData: new ClientRegistrationDetail({
      clientIsDo: true
    }),
    isForm: false
  };

  const factory = () =>
    mount(DetailDeliveryOrder, {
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

  it("DO on create page", () => {
    mockProps.detailData = new ClientRegistrationDetail({
      clientIsDo: true
    });
    mockProps.isForm = true;
    wrapper = factory();

    expect(wrapper.html()).toContain("Pilih Tipe DO");
    expect(wrapper.vm.dOOptions.length).toBe(2);
    wrapper.vm.onSelectDO(wrapper.vm.dOOptions[0]);
    expect(wrapper.vm.deliveryOrderPaymentType).toBe("Gratis");
  });
});
