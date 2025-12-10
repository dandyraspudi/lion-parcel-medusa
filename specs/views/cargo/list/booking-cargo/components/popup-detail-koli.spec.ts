import { VueWrapper, mount } from "@vue/test-utils";
import PopupDetailKoli from "@/app/ui/views/cargo/booking-cargo/components/popup-detail-koli.vue";
import { setHaveBeenSubmit, setShowPopupDimensionPieces } from "../../../../../mocks/controllers/cargo-controller";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
describe("Test component popup detail koli", () => {
    let wrapper: VueWrapper<any>;
    const props = {
        formDetailPieces: {
            totalPieces: 0,
            dimensionPieces: [
                {
                    pieces: 0,
                    length: 30,
                    width: 20,
                    height: 10,
                    grossWeight: 1,
                },
            ],
        }
    }
    const factory = () =>
        mount(PopupDetailKoli, {
            props: props,
            global: {
            }
        })
    beforeEach(() => {
        wrapper = factory();
    });
    afterEach(() => {
        wrapper.unmount();
    });
    it("should render popup detail koli", () => {
        expect(wrapper).toBeTruthy();
        expect(wrapper.vm.totalPiecesDisplay).toContain("Koli")
    });
    test("on setDisabledPieces", () => {
        wrapper.vm.setDisabledPieces();
        expect(wrapper.vm.disabledPieces).toBeFalsy();
    });
    test("on setErrorIndex", () => {
        wrapper.vm.setErrorIndex(2);
        expect(wrapper.vm.errorIndex).toBe(2);
        expect(wrapper.vm.errorLessThanTotalPieces).toBeFalsy();
    });
    test("on numberOnly", () => {
        wrapper.vm.numberOnly("abc123");
        expect(wrapper.vm.numberOnly("abc123")).toBe("123");
    });
    test("on resetAction", () => {
        wrapper.vm.onResetAction();
        expect(wrapper.vm.errorLessThanTotalPieces).toBeFalsy();
        expect(setHaveBeenSubmit).toBeCalled();
    });
    test("on addPieces", () => {
        wrapper.vm.addPieces();
        expect(wrapper.vm.formDetailPieces.dimensionPieces.length).toBe(2);
    });
    test("on removePieces", () => {
        wrapper.vm.removePieces(1);
        expect(wrapper.vm.formDetailPieces.dimensionPieces.length).toBe(1);
    });
    test("on onCalculateVolumeWeight", () => {
        wrapper.vm.onCalculateVolumeWeight(0);
        expect(wrapper.vm.errorLessThanTotalPieces).toBeFalsy();
        expect(wrapper.vm.formDetailPieces.dimensionPieces[0].grossWeight).toBe(1);
    });
    test("on resetPopupDetailPieces", () => {
        wrapper.vm.resetPopupDetailPieces();
        expect(setShowPopupDimensionPieces).toBeCalled();
    });
    test("on onSubmitPoupDetailPieces", () => {
        MainAppController.showMessageModal = jest.fn(
            (params: ModalMessageEntities) => {
                params.image = "image-modal-success";
                params.title = "Dimensi Koli Berhasil Disimpan";
                params.message = "Detail dimensi koli telah berhasil disimpan";

            }
        );
        wrapper.vm.onSubmitPoupDetailPieces();
        expect(setShowPopupDimensionPieces).toBeCalled();
    });
    test("on onSubmitPoupDetailPieces if errorLessThanTotalPieces ", () => {
        props.formDetailPieces.totalPieces = 2;
        wrapper = factory();
        wrapper.vm.onSubmitPoupDetailPieces();
        expect(wrapper.vm.errorLessThanTotalPieces).toBeTruthy();
    });
    test("on onSubmitPoupDetailPieces if errorMaxThanTotalPieces ", () => {
        props.formDetailPieces.totalPieces = -1;
        wrapper = factory();
        wrapper.vm.onSubmitPoupDetailPieces();
    });
    test("on onSubmitPoupDetailPieces if errorInputNol ", () => {
        props.formDetailPieces = {
            totalPieces: 0,
            dimensionPieces: [
                {
                    pieces: 0,
                    length: 0,
                    width: 0,
                    height: 0,
                    grossWeight: 0,
                },
            ],
        }
        wrapper = factory();
        wrapper.vm.onCheckInput();
        console.log(wrapper.vm.isErrorInputNol)
        wrapper.vm.onSubmitPoupDetailPieces();
        expect(wrapper.vm.errorInputNol).toBeTruthy();
    });
    test("on onSubmitPoupDetailPieces call setShowPopupDimensionPieces", () => {
        props.formDetailPieces = {
            totalPieces: 1,
            dimensionPieces: [
                {
                    pieces: 1,
                    length: 30,
                    width: 20,
                    height: 10,
                    grossWeight: 1,
                },
            ],
        }
        wrapper = factory();
        wrapper.vm.onCheckInput();
        wrapper.vm.onSubmitPoupDetailPieces();
        expect(setShowPopupDimensionPieces).toBeCalled();
    });
    test("on onSubmitPoupDetailPieces call setShowPopupDimensionPieces", () => {
        wrapper.vm.removePieces(-1);
        expect(wrapper.vm.errorLessThanTotalPieces).toBeFalsy();
    });


});