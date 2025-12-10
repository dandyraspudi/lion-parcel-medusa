import { mount } from "@vue/test-utils";
import TabComponent from "@/app/ui/views/shipment/tracking-stt-cargo/index.vue";
import { GTMCommonEvent } from "@/app/infrastructures/misc/gtm-event/common-event";
import {
  STT_TRACKING,
  CARGO_TRACKING
} from "@/app/infrastructures/misc/RolePermission";

const $route = {
  name: "tracking-stt"
};

const $router = {
  push: jest.fn()
};

STT_TRACKING.ENABLE = "allowed";
CARGO_TRACKING.ENABLE = "allowed";

describe("Show tabs on Tracking STT default", () => {
  const wrapper = mount(TabComponent, {
    global: {
      mocks: {
        $route,
        $router
      },
      stubs: {
        RouterView: {
          template: "<span />"
        }
      }
    }
  });
  const button = wrapper.findAll("button");

  describe("Show tab active on Tracking STT", () => {
    it("Should Tracking STT tab is active", () => {
      expect(button[0].classes()).toContain("text-red-lp-100");
    });

    it("Should Tracking Cargo tab is not active", () => {
      expect(button[1].classes()).toContain("text-gray-lp-600");
    });
  });

  describe("Show tab active on Tracking Cargo", () => {
    let wrappers: any;
    let btn: any;

    it("Button to be called Tracking Cargo", async () => {
      await button[1].trigger("click");
      $route.name = "tracking-cargo";
      wrapper.vm.$route.name = "tracking-cargo";

      wrappers = mount(TabComponent, {
        global: {
          mocks: {
            $route,
            $router
          },
          stubs: {
            RouterView: {
              template: "<span />"
            }
          }
        }
      });
      btn = wrappers.findAll("button");

      expect($router.push).toHaveBeenCalledWith({ name: "tracking-cargo" });
    });

    it("Should Tracking STT tab is not active", () => {
      expect(btn[0].classes()).toContain("text-gray-lp-600");
    });

    it("Should Tracking Cargo tab is active", () => {
      expect(btn[1].classes()).toContain("text-red-lp-100");
    });
    it("Should track GTM button tracking", () => {
      expect(GTMCommonEvent('sender_lacak_stt_click')).toBe(true)
    });
  });
});
