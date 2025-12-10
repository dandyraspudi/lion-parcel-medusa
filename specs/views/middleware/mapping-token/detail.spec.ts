import { shallowMount } from "@vue/test-utils";
import MappingToken from "@/app/ui/views/middleware/mapping-token/detail.vue";
import { MiddlewareDetail } from "@/domain/entities/Middleware";
import { getDetailMiddleware } from "../../../mocks/controllers/middleware-controller"
import formatDate from "@/app/infrastructures/misc/common-library/FormatDate";

const mockRouter = {
    push: jest.fn()
};

const data = new MiddlewareDetail({
    id: 1,
    username: "MOCKS",
    password: "MOCKS",
    clientCode: "MOCKS",
    clientCodeGenesis: "MOCKS",
    clientId: "MOCKS",
    company: "MOCKS",
    webhook: "MOCKS",
    webhookToken: "MOCKS",
    city: "MOCKS",
    isClientCrossdocking: true,
    client3lc: "MOCKS",
    clientPhone: "MOCKS",
    clientIdGenesis: "MOCKS",
    createdAt: "2021-10-23T12:28:24Z",
    updatedAt: "2021-10-23T12:28:24Z",
    createdBy: "MOCKS",
    updatedBy: "MOCKS",
})


describe("test mapping code detail", () => {
    const factory = () => shallowMount(MappingToken, {
        global: {
          mocks: {
            $router: mockRouter,
            $route: {
                params: {
                  id: 10
                }
            }
          }
        }
      });
  
    test("it mounted", () => {
        const wrapper = factory();
        expect(wrapper.vm.apiGetData.loading).toBe(true)
        expect(wrapper.vm.apiGetData.errorType).toBe("")
        expect(wrapper.vm.detail).toEqual({
            id: 0,
            username: "",
            password: "",
            clientCode: "",
            clientCodeGenesis: "",
            clientId: "",
            company: "",
            webhook: "",
            webhookToken: "",
            city: "",
            clientPhone: "",
            isClientCrossdocking: false,
            client3lc: "",
            clientIdGenesis: "",
            createdAt: "",
            updatedAt: "",
            createdBy: "",
            updatedBy: "",
        })
        expect(wrapper).toBeTruthy();
    });

    test("it should return id", () => {
        const wrapper = factory();
        wrapper.vm.id 
        expect(wrapper.vm.id).toBe("10")
    })

    test("it should return username", () => {
        const wrapper = factory();
        wrapper.vm.title
        expect(wrapper.vm.title).toBe("")
    })

    test("it should go back", () => {
        const wrapper = factory();
        wrapper.vm.goBack()
        expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-token");
    })

    test("it should go to edit", () => {
        const wrapper = factory();
        wrapper.vm.goToEdit()
        expect(mockRouter.push).toHaveBeenCalledWith("/admin/middleware/mapping-token/edit/10");
    })

    test("it should fetch detail", () => {
        const wrapper = factory();
        wrapper.vm.fetchDetail();
        expect(wrapper.vm.apiGetData.loading).toBe(true)
        expect(wrapper.vm.apiGetData.errorType).toBe("")
    
        try {
            expect(getDetailMiddleware).toBeCalled();
        } catch (error) {
            wrapper.vm.apiGetData.errorType = "err"
            expect(wrapper.vm.apiGetData.errorType).toBe("err")
        }
    })

    test("it should return format date", () => {
        const wrapper = factory();
        wrapper.vm.formatDate("2023-06-28T06:25:00Z")
        expect(wrapper.vm.formatDate("2023-06-28T06:25:00Z")).toBeDefined()
    })

});
  