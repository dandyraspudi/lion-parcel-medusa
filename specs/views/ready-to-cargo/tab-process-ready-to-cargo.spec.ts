import { ReadyToCargoController } from "@/app/ui/controllers/ReadyToCargoController";
import ProccessReadyToCargoList from "@/app/ui/views/cargo/ready-to-cargo/tab-process-ready-to-cargo.vue";
import {
    LogReadyToCargoListEntities
} from "@/domain/entities/ReadyToCargo";
import { mount } from "@vue/test-utils";
import {
    getLogReadyToCargoList
} from "../../mocks/controllers/ready-to-cargo-controller";

const mockRoute = {
    meta: {
        name: "Siap di Kargo"
    }
};
const mockRouter = {
    push: jest.fn((value) => value)
};
ReadyToCargoController.getLogReadyToCargoList = jest.fn().mockResolvedValue({
    data: [
        {
            id: "xxxxxx-xxxx",
            bagOrSttNo: "88LP123456677",
            createdBy: "Admin",
            createdAt: "2023-10-25T10:38:56+07:00",
            status: "sedang-diproses",
            originCityCode: "CGK",
            originCityName: "JAKARTA",
            destinationCityCode: "TNG",
            destinationCityName: "TANGERANG",
            description: "No. Bagging/STT tidak memenuhi kriteria konfigurasi",
        },
        {
            id: "xxxxxx-xxxx",
            bagOrSttNo: "88LP123456677",
            createdBy: "Admin",
            createdAt: "2023-10-25T10:38:56+07:00",
            status: "gagal-diproses",
            originCityCode: "CGK",
            originCityName: "JAKARTA",
            destinationCityCode: "TNG",
            destinationCityName: "TANGERANG",
            description: "No. Bagging/STT tidak memenuhi kriteria konfigurasi",
        },
        {
            id: "xxxxxx-xxxx",
            bagOrSttNo: "88LP123456677",
            createdBy: "Admin",
            createdAt: "2023-10-25T10:38:56+07:00",
            status: "gagal-diproses",
            originCityCode: "CGK",
            originCityName: "JAKARTA",
            destinationCityCode: "TNG",
            destinationCityName: "TANGERANG",
            description: "",
        },
    ],
    pagination: {
        page: 1,
        limit: 20
    }
});
describe("Tab List Process Ready to Cargo Page", () => {
    const factory = () =>
        mount(ProccessReadyToCargoList, {
            global: {
                mocks: {
                    $route: mockRoute,
                    $router: mockRouter,
                }
            }
        });
    test("if mounted/created, call get list process ready to cargo", async () => {
        const wrapper = factory();
        wrapper.vm.logReadyTocargoList = new LogReadyToCargoListEntities({
            pagination: {
                page: 1,
                limit: 20
            },
            data: [
                {
                    id: "xxxxxx-xxxx",
                    bagOrSttNo: "88LP123456677",
                    createdBy: "Admin",
                    createdAt: "2023-10-25T10:38:56+07:00",
                    status: "sedang-diproses",
                    originCityCode: "CGK",
                    originCityName: "JAKARTA",
                    destinationCityCode: "TNG",
                    destinationCityName: "TANGERANG",
                    description: "No. Bagging/STT tidak memenuhi kriteria konfigurasi",
                },
                {
                    id: "xxxxxx-xxxx",
                    bagOrSttNo: "88LP123456677",
                    createdBy: "Admin",
                    createdAt: "2023-10-25T10:38:56+07:00",
                    status: "gagal-diproses",
                    originCityCode: "CGK",
                    originCityName: "JAKARTA",
                    destinationCityCode: "TNG",
                    destinationCityName: "TANGERANG",
                    description: "No. Bagging/STT tidak memenuhi kriteria konfigurasi",
                },
                {
                    id: "xxxxxx-xxxx",
                    bagOrSttNo: "88LP123456677",
                    createdBy: "Admin",
                    createdAt: "2023-10-25T10:38:56+07:00",
                    status: "success-diproses",
                    originCityCode: "CGK",
                    originCityName: "JAKARTA",
                    destinationCityCode: "TNG",
                    destinationCityName: "TANGERANG",
                    description: "No. Bagging/STT tidak memenuhi kriteria konfigurasi",
                },
            ]
        });
        expect(getLogReadyToCargoList).toBeDefined();
        expect(wrapper.vm.isLoading).toBeDefined();
        expect(wrapper.vm.filter).toBeDefined();
        expect(wrapper.vm.columns).toBeDefined();
        expect(wrapper.vm.statusData).toBeDefined();
        expect(wrapper.vm.statusSelect).toBeDefined();
        expect(wrapper.vm.errCause).toBeDefined();
    });

    test("action on search", async () => {
        const wrapper = factory();
        wrapper.vm.onSearch("RTC-1");
        expect(wrapper.vm.filter.search).toStrictEqual("RTC-1");
        wrapper.vm.onSearch("");
        expect(wrapper.vm.filter.search).toStrictEqual("");
        expect(wrapper.vm.logReadyTocargoList.pagination.page).toBe(1);
        expect(wrapper.vm.logReadyTocargoList.pagination.limit).toBe(20);
    });
    test("action on select status", async () => {
        const wrapper = factory();
        wrapper.vm.onSelectStatus("Harus Dikargo", "Sudah Siap");
        expect(wrapper.vm.filter.status).toBe("Sudah Siap");
        expect(wrapper.vm.statusSelect).toBeFalsy();
        expect(getLogReadyToCargoList).toBeDefined();
    });
    test("get title route name", async () => {
        const wrapper = factory();
        const routeName = "Siap di Kargo";
        expect(wrapper.vm.getCurrentRoute).toBe(routeName);
    });
    test("go to create process ready to cargo", async () => {
        const wrapper = factory();
        wrapper.vm.goToCreate()
        expect(mockRouter.push).toHaveBeenCalledWith("/siap-kargo/create");
    });
    test("on get list process ready to cargo if error", async () => {
        ReadyToCargoController.getLogReadyToCargoList = jest.fn().mockRejectedValue(new LogReadyToCargoListEntities({
            pagination: {
                page: 1,
                limit: 20
            },
            data: []
        }))
        const wrapper = factory();
        await wrapper.vm.fetchLogReadyToCargoList();
        expect(wrapper.vm.isLoading).toBeFalsy();
    });
    test("on send status", async () => {
        const wrapper = factory();
        expect(wrapper.vm.onSendStatus("gagal-diproses")).toStrictEqual("gagal-diproses");
        expect(wrapper.vm.onSendStatus("sedang-diproses")).toStrictEqual("sedang-diproses");
        expect(wrapper.vm.onSendStatus("success-diproses")).toStrictEqual("success-diproses");
    });

    test("on ableToDetailProcess", async () => {
        const wrapper = factory();
        expect(wrapper.vm.ableToDetailProcess()).toBeFalsy();
    });
});
