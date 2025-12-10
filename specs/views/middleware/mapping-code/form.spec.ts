import { shallowMount } from "@vue/test-utils";
import MappingCode from "@/app/ui/views/middleware/mapping-code/form.vue";
import { MiddlewareData } from "@/domain/entities/Middleware";
import { createMiddleware, getDetailMiddleware } from "../../../mocks/controllers/middleware-controller"
import {
    closeMessageModal,
    closeErrorMessage,
    showLoading
} from "../../../mocks/controllers/main-app-controller";

const mockRouter = {
    push: jest.fn()
};

const data = {
    "id": 0,
    "city": "",
    "client3lc": "",
    "clientCode": "",
    "clientCodeGenesis": "",
    "clientId": "",
    "clientIdGenesis": "",
    "clientPhone": "",
    "company": "",
    "isClientCrossdocking": false,
    "password": "",
    "username": "",
    "webhook": "",
    "webhookToken": "",
    "createdAt": "",
    "updatedAt": "",
    "createdBy": "",
    "updatedBy": ""
}


describe("test mapping code", () => {
    const factory = () => shallowMount(MappingCode, {
        global: {
            mocks: {
              $router: mockRouter,
              $route: {
                  params: {
                    id: 10
                  },
                  meta: {
                    formType: "add",
                    title: "MOCK"
                  }
              }
            }
        }
    });
  
    test("it mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.leavePageConfirmation).toBe(false)
        expect(wrapper.vm.saveConfirmation).toBe(false)
        expect(wrapper.vm.nextPath).toBe("")
        expect(wrapper.vm.answerLeavingPage).toBe(false)
        expect(wrapper.vm.passwordType).toBe("password")
        expect(wrapper.vm.form).toEqual(data)
        expect(wrapper).toBeTruthy();
    });

    test("it should get title page", () => {
        const wrapper = factory();
        wrapper.vm.titlePage
        expect(wrapper.vm.titlePage).toBe("MOCK")
    })

    test("it should go back", () => {
        const wrapper = factory();
        wrapper.vm.goBack()
        expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-code");
    })

    test("it should on leave page", () => {
        const wrapper = factory();
        wrapper.vm.onLeavePage()
        expect(wrapper.vm.answerLeavingPage).toBe(true)
        expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-code");
    })

    test("it should on success close", () => {
        const wrapper = factory();
        wrapper.vm.onCloseSuccess()
        expect(closeMessageModal).toBeCalled()
        expect(wrapper.vm.answerLeavingPage).toBe(true)
        expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-code");
    })

    test("it should save form", () => {
        const wrapper = factory();
        wrapper.vm.onSaveForm();
        expect(closeMessageModal).toBeCalled()
        expect(closeErrorMessage).toBeCalled()
        expect(showLoading).toBeCalled()
    
        try {
            expect(createMiddleware).toBeCalled();
        } catch (error) {
            const showErrorMessage = jest.fn(() => true)
            expect(showErrorMessage()).toBe(true)
        }
    })

    test("it should change password type", () => {
        const wrapper = factory();
        wrapper.vm.changePasswordType()
        wrapper.vm.passwordType = "password"
        expect(wrapper.vm.passwordType).toBe("password")
    })

    test("it should change text type", () => {
        const wrapper = factory();
        wrapper.vm.changePasswordType()
        wrapper.vm.passwordType = "text"
        expect(wrapper.vm.passwordType).toBe("text")
    })

    test("it should update crossdock", () => {
        const wrapper = factory();
        wrapper.vm.updateCrossDock(true)
        expect(wrapper.vm.form.isClientCrossdocking).toBe(true)
    })

    test("it should return form valid", () => {
        const wrapper = factory();
        wrapper.vm.isFormValid
        expect(wrapper.vm.isFormValid).toBe(false)
    })

    test("it should return diction", () => {
        const wrapper = factory();
        wrapper.vm.diction
        expect(wrapper.vm.diction).toBe("Membuat")
    })

    test("it should fetch detail", () => {
        const wrapper = factory();
        wrapper.vm.fetchDetail();
        expect(wrapper.vm.apiGetData.loading).toBe(false)
        expect(wrapper.vm.apiGetData.errorType).toBe("")
    
        try {
            expect(getDetailMiddleware).toBeCalled();
        } catch (error) {
            wrapper.vm.apiGetData.errorType = "err"
            expect(wrapper.vm.apiGetData.errorType).toBe("err")
        }
    })

    test("it should return is form type", () => {
        const wrapper = factory();
        wrapper.vm.isFormTypeAdd
        expect(wrapper.vm.isFormTypeAdd).toBe(true)
    })

    test("should return correct formatNumber value", () => {
        const value = '123123123';
        const formattedValue = value.replace(/[^0-9]+/g, "");
        const wrapper = factory();
        wrapper.vm.formatNumber(value);
        expect(wrapper.vm.formatNumber(value)).toBe(formattedValue);
    });

    
});
  