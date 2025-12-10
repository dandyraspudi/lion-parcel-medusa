import { VueWrapper, mount } from "@vue/test-utils";
import fs from "fs";
import LPIcons from "@/app/ui/components/lp-icon/index.vue";

describe("Test LP Icons Component", () => {
  let wrapper: VueWrapper<any>;
  beforeEach(() => {
    wrapper = mount(LPIcons, {
      props: {
        name: "",
        fill: false,
        status: false
      }
    });
  });
  afterEach(() => {
    wrapper.unmount();
  });

  test("should render dialog successfully", () => {
    const files = fs.readdirSync("./src/app/ui/components/lp-icon/svgs");
    for (const file of files) {
      wrapper = mount(LPIcons, {
        props: {
          name: file.replace(/\.vue$/, ""),
          fill: false,
          status: false
        }
      });
      expect(wrapper.vm).toBeTruthy();
    }
  });
});
