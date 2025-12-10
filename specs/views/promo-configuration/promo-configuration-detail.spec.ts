import { mount } from "@vue/test-utils";
import PromoConfigurationDetail from "@/app/ui/views/promo-configuration/promo-configuration-detail/index.vue";
import { PromoConfigurationController } from "@/app/ui/controllers/PromoConfigurationController";

import { getDetailPromoConfiguration } from "../../mocks/controllers/promo-configuration-controller";

const mockRouter = {
  push: jest.fn()
};

describe("test promo configuration detail", () => {
  const factory = () =>
    mount(PromoConfigurationDetail, {
      global: {
        mocks: {
          $router: mockRouter
        }
      }
    });
  
  const status = [
    "expired",
    "active",
    "pending",
    "canceled",
    "nearly-expired"
  ];

  const statusValue = [
    {
      style: "bg-red-lp-600 text-red-lp-300",
      value: "Expired"
    },
    {
      style: "bg-green-lp-300 text-green-lp-400",
      value: "Active"
    },
    {
      style: "bg-yellow-lp-200 text-yellow-lp-100",
      value: "Pending"
    },
    {
      style: "bg-gray-lp-200 text-black-lp-300",
      value: "Dibatalkan"
    },
    {
      style: "bg-yellow-lp-500 text-white",
      value: "Nearly Expired"
    }
  ];

  const promo = [
    "total_tariff",
    "publish_rate",
    "publish_rate,shipping_surcharge",
    "publish_rate,shipping_surcharge,origin_forward_rate,destination_forward_rate"
  ];

  const promoValue = [
    "Total Tariff",
    "Publish Rate",
    "Publish Rate + Shipping Surcharge",
    "Publish Rate + Shipping Surcharge + Origin Forward Rate + Destination Forward Rate"
  ];

  test("it should mounted", () => {
    const wrapper = factory();
    expect(getDetailPromoConfiguration).toBeCalled();
    expect(wrapper.vm.detailPromoConfiguration).toBeDefined();
    expect(wrapper.vm.id).toBeDefined();
  });

  test("should go back", () => {
    const wrapper = factory();
    wrapper.vm.goBack();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/promo-configuration`);
  });

  test("should go to edit", () => {
    const wrapper = factory();
    wrapper.vm.goToEdit();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/promo-configuration`);
  });

  test("should go to add duplicate", () => {
    const wrapper = factory();
    wrapper.vm.goToAddDuplicate();
    expect(mockRouter.push).toHaveBeenCalledWith(`/tarif/promo-configuration`);
  });

  test("should return correct onChipStatus value", () => {
    const wrapper = factory();
    for (let i = 0; i < status.length; i++) {
      expect(JSON.stringify(wrapper.vm.onChipStatus(status[i]))).toBe(JSON.stringify(statusValue[i]));
    }
  });

  test("should return correct promoQuantifier value", () => {
    const wrapper = factory();
    for (let i = 0; i < promo.length; i++) {
      expect(wrapper.vm.promoQuantifier(promo[i])).toBe(promoValue[i]);
    }
  });

  test("should set errorCause when getDetailPromoConfiguration error", () => {
    PromoConfigurationController.getDetailPromoConfiguration = jest.fn().mockRejectedValue({error: "error"});
    const wrapper = factory();
    expect(wrapper.vm.errorCause).toBeDefined();
  });

  test("should return jenis promo", () => {
    const wrapper = factory();
    wrapper.vm.startCase("tactical");
    expect(wrapper.vm.startCase("tactical")).toBe("Tactical")
  });
})