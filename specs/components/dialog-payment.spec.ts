import { mount } from "@vue/test-utils";
import DialogPayment from "@/app/ui/components/dialog-payment/index.vue";
import DialogChoosePayment from "@/app/ui/components/dialog-payment/dialog-choose-payment.vue";
import PaymentSuccess from "@/app/ui/components/dialog-payment/components/payment-success.vue";
import DialogCash from "@/app/ui/components/dialog-payment/payment-cash/index.vue";
import CashActive from "@/app/ui/components/dialog-payment/payment-cash/cash-active.vue";
import DialogQR from "@/app/ui/components/dialog-payment/payment-qr/index.vue";
import QrActive from "@/app/ui/components/dialog-payment/payment-qr/qr-active.vue";
import QRLoading from "@/app/ui/components/dialog-payment/payment-qr/qr-loading.vue";
import QrPaymentFailedExpired from "@/app/ui/components/dialog-payment/payment-qr/qr-payment-failed-expired.vue";
import QRReload from "@/app/ui/components/dialog-payment/payment-qr/qr-reload.vue";
import { changePaymentMethod, changeState, generateQr, toggleDialogPayment } from "../mocks/controllers/payment-controller";
import { PaymentController } from "@/app/ui/controllers/PaymentController";
import { PAYMENT_STATE } from "@/app/ui/components/dialog-payment/payment-props";

describe('Test Dialog Payment Component', () => {
  const factory = () => mount(DialogPayment);

  test("should render dialog payment successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should return correct paymentMethodActive value", () => {
    const wrapper = factory();
    expect(wrapper.vm.paymentMethodActive).toBe("");
  });
});

describe('Test Dialog Choose Payment Component', () => {
  const factory = () => mount(DialogChoosePayment);

  test("should render dialog choose payment successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should call changeState and changePaymentMethod when call payWithCash", () => {
    const wrapper = factory();
    wrapper.vm.payWithCash();
    expect(changePaymentMethod).toHaveBeenCalled();
    expect(changePaymentMethod).toHaveBeenCalled();
  });

  test("should call changeState and changePaymentMethod when call payWithQr and paymentMethod status is active", () => {
    const wrapper = factory();
    const paymentMethod = {
      name: "",
      maxAmount: 5000000,
      status: "active",
      logo: "",
      color: "",
      title: "",
      method: "",
      expTime: 300,
    };
    wrapper.vm.payWithQr(paymentMethod);
    expect(changePaymentMethod).toHaveBeenCalled();
    expect(changePaymentMethod).toHaveBeenCalled();
  });

  test("should return correct amountToBePaid value", () => {
    const wrapper = factory();
    expect(wrapper.vm.amountToBePaid).toBe(PaymentController.billAmount);
  });

  test("should return correct stylePayment value", () => {
    const stylePayment = {
      style: {
        background: '',
        cursor: 'pointer',
      },
      status: 'active'
    };
    const paymentMethod = {
      name: "",
      maxAmount: 5000000,
      status: "active",
      logo: "",
      color: "",
      title: "",
      method: "",
      expTime: 300,
    };
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.stylePayment(paymentMethod))).toBe(JSON.stringify(stylePayment));
  });

  test("should return correct highestMaxAmountPaymentAmountExceed value when paymentMethodsAmountExceed is empty", () => {
    const wrapper = factory();
    const highestMaxAmountPaymentAmountExceed = "- Rp∞";
    expect(wrapper.vm.highestMaxAmountPaymentAmountExceed).toBe(highestMaxAmountPaymentAmountExceed);
  });

  test("should return correct titlePaymentAmountExceed value when paymentMethodsAmountExceed is empty", () => {
    const wrapper = factory();
    expect(wrapper.vm.titlePaymentAmountExceed).toBe("");
  });
});

describe('Test Payment Success Component', () => {
  const factory = () => mount(PaymentSuccess);

  test("should render payment success component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should call toggleDialogPayment, changeState, changePaymentMethod when call successPayment", () => {
    const wrapper = factory();
    wrapper.vm.successPayment();
    expect(toggleDialogPayment).toHaveBeenCalled();
    expect(changeState).toHaveBeenCalled();
    expect(changePaymentMethod).toHaveBeenCalled();
  });
});

describe("Test Payment Cash Component", () => {
  const factory = () => mount(DialogCash);

  test("should render payment cash component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });
});

describe("Test Cash Active Component", () => {
  const factory = () => mount(CashActive);

  test("should render cash active component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should call changeState and changePaymentMethod when call changePayment", () => {
    const wrapper = factory();
    wrapper.vm.changePayment();
    expect(changeState).toHaveBeenCalled();
    expect(changePaymentMethod).toHaveBeenCalled();
  });

  test("should call changeState when call paidCash", () => {
    const wrapper = factory();
    wrapper.vm.paidCash();
    expect(changeState).toHaveBeenCalled();
  });
});

describe("Test Payment QR Component", () => {
  const factory = () => mount(DialogQR);

  test("should render payment qr component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should call changeState and changePaymentMethod when call closeDialogPayment", () => {
    const wrapper = factory();
    wrapper.vm.closeDialogPayment();
    expect(changeState).toHaveBeenCalled();
    expect(changePaymentMethod).toHaveBeenCalled();
  });
});

describe("Test QR Active Component", () => {
  const factory = () => mount(QrActive);

  test("should render qr active component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should clear countDownInterval and checkPaymentInterval when call clearIntervals", () => {
    const wrapper = factory();
    wrapper.vm.clearIntervals();
    expect(wrapper.vm.countDownInterval).toBe(41);
    expect(wrapper.vm.checkPaymentInterval).toBe(42);
  });
});

describe("Test QR Loading Component", () => {
  const factory = () => mount(QRLoading);

  test("should render qr loading component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should return correct paymentMethod value", () => {
    const wrapper = factory();
    expect(JSON.stringify(wrapper.vm.paymentMethod)).toBe(JSON.stringify(PaymentController.paymentMethod));
  });
});

describe("Test QR Payment Failed Expired", () => {
  const factory = () => mount(QrPaymentFailedExpired);

  test("should render qr payment failed expired component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should clear countDownInterval when component unmounted", () => {
    const wrapper = factory();
    wrapper.unmount();
    expect(wrapper.vm.countDownInterval).toBe(52);
  });

  test("should return correct title value when type props is PAYMENT_STATE.EXPIRED_STATE", () => {
    const factory = () => mount(QrPaymentFailedExpired, {
      props: {
        type: PAYMENT_STATE.EXPIRED_STATE
      }
    });
    const wrapper = factory();
    expect(wrapper.vm.title).toBe("Waktu Pembayaran Habis");
  });
});

describe("Test QR Reload Component", () => {
  const factory = () => mount(QRReload);

  test("should render qr reload component successfully", () => {
    const wrapper = factory();
    expect(wrapper).toBeTruthy();
  });

  test("should call changeState and changePaymentMethod when call cancelQrPayment", () => {
    const wrapper = factory();
    wrapper.vm.cancelQrPayment();
    expect(changeState).toHaveBeenCalled();
    expect(changePaymentMethod).toHaveBeenCalled();
  });

  test("should call generateQr when call reGenerateQr", () => {
    const wrapper = factory();
    wrapper.vm.reGenerateQr();
    expect(generateQr).toHaveBeenCalled();
  });
});
