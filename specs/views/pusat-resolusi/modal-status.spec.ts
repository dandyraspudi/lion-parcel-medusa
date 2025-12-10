import { shallowMount } from "@vue/test-utils";
import ModalStatusPusatResolusi from "@/app/ui/views/pusat-resolusi/components/modal-status/index.vue";

const factory = (values = {}) => {
    return shallowMount(ModalStatusPusatResolusi, {
        props: {
          ...values
        }
    });
}

describe("ModalStatusPusatResolusi", () => {
  const wrapper = factory();

    it("should render modal status pusat resolusi", () => {
        expect(wrapper.vm.fontSize).toBeDefined();
      });
  
    it("renders the component", () => {
      expect(wrapper.exists()).toBe(true);
    });
  
    it("renders formats the date correctly", () => {
      const date = "2022-01-01T12:00:00.000Z";
      const formattedDate = wrapper.vm.formatDate(date);
      expect(formattedDate).toBeDefined();
    });
  
    it("handles the status message correctly", () => {
      const status = "new";
      const name = "John";
      const message = wrapper.vm.handleStatusMsg(status, name);
      expect(message).toBe("Laporan kendala telah dikirim");
    });
  
    it("gets the modal status correctly", () => {
      const modalStatus = wrapper.vm.modalStatus;
      expect(modalStatus).toBeFalsy();
    });
});