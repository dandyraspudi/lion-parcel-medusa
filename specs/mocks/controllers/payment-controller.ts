const PaymentControllerOriginalState = jest.requireActual(
	"@/app/ui/controllers/PaymentController",
)

export const changeState = jest.fn()
export const changePaymentMethod = jest.fn()
export const getPaymentMethodsAvailable = jest.fn()
export const toggleDialogPayment = jest.fn()
export const checkInquiry = jest.fn();
export const generateQr = jest.fn();

jest.mock("@/app/ui/controllers/PaymentController", () => ({
	PaymentController: {
		...PaymentControllerOriginalState.PaymentController,
		...PaymentControllerOriginalState.PaymentController.store._state.data[
			"payment"
		],
		paymentState: "",
    paymentMethod: {
      name: "",
      maxAmount: 5000000,
      status: "active",
      logo: "logo-bca_qris",
      color: "",
      title: "",
      method: "",
      expTime: 300,
    },
		billAmount: 0,
		changeState: () => changeState(),
		changePaymentMethod: () => changePaymentMethod(),
		getPaymentMethodsAvailable: () => getPaymentMethodsAvailable(),
		toggleDialogPayment: () => toggleDialogPayment(),
    checkInquiry: () => checkInquiry(),
    generateQr: () => generateQr(),
	},
}))
