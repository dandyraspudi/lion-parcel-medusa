import { mount, VueWrapper } from "@vue/test-utils";
import Consolidator from "@/app/ui/views/sales/partner-management/consolidator/index.vue";
import { ConsolidatorController } from "@/app/ui/controllers/ConsolidatorController"

import {
    initDataTable,
    fetchDataTable,
    setFilterConsolidator,
    searchAction,
    clear
} from "../../../mocks/controllers/consolidator-controller"

const mockRouter = {
    push: jest.fn()
}

describe("test partner mgt - consolidator", () => {
    let wrapper: VueWrapper<any>;
    beforeEach(() => {
        wrapper = mount(Consolidator, {
            global: {
                mocks: {
                    $router: mockRouter
                }
            }
        })
        ConsolidatorController.consolidatorData.data = [
            {
                "id": 0,
                "name": "MOCK",
                "address": "MOCK",
                "balance": 0,
                "code": "MOCK",
                "lat": 0,
                "long": 0,
                "type": "console",
                "createdAt": "2021-08-14T05:08:18+07:00",
                "updatedAt": "2023-02-27T14:05:51+07:00",
                "parentId": 0,
                "parentName": "",
                "parentType": "",
                "contractEnd": "2023-08-13T00:00:00+07:00",
                "contractStatus": "active",
                "isBanned": false,
                "isRegistry": true,
                "partnerLocation": {
                    "id": 0,
                    "partner_id": 0,
                    "district_code": "MOCK",
                    "city_code": "CGK",
                    "created_at": "2021-08-14T21:11:45+07:00",
                    "updated_at": "2023-02-22T12:13:21+07:00",
                    "city": {
                        "id": 1, "name": "MOCK",
                        "is_active": "ACTIVE",
                        "is_sunday_delivery": "1",
                        "code": "MOCK",
                        "timezone": "GMT+8:00",
                        "free_trade_zone": "no",
                        "country_id": 1,
                        "origin_transit": "MOCK",
                        "destination_transit": "MOCK",
                        "district_default": "MOCK",
                        "created_by": 1, "updated_by": 1,
                        "created_at": "2023-01-23T15:07:54+07:00",
                        "updated_at": "2023-02-15T23:32:38+07:00"
                    },
                    "default_location": true, "partner": null
                },
                "partnerLocationList": [
                    {
                        "id": 41, "partner_id": 41,
                        "district_code": "MOCK", "city_code": "MOCK",
                        "created_at": "2021-08-14T21:11:45+07:00",
                        "updated_at": "2023-02-22T12:13:21+07:00",
                        "city": {
                            "id": 1, "name": "MOCK",
                            "is_active": "ACTIVE", "is_sunday_delivery": "1",
                            "code": "MOCK", "timezone": "GMT+8:00",
                            "free_trade_zone": "no", "country_id": 15,
                            "origin_transit": "MOCK", "destination_transit": "MOCK",
                            "district_default": "MOCK", "created_by": 1,
                            "updated_by": 1, "created_at": "2023-01-23T15:07:54+07:00",
                            "updated_at": "2023-02-15T23:32:38+07:00"
                        },
                        "default_location": true, "partner": null
                    },
                ]
            },
            {
                "id": 1,
                "name": "MOCK",
                "address": "MOCK",
                "balance": 0,
                "code": "CONS41",
                "lat": 0,
                "long": 0,
                "type": "console",
                "createdAt": "2021-08-14T05:08:18+07:00",
                "updatedAt": "2023-02-27T14:05:51+07:00",
                "parentId": 0,
                "parentName": "",
                "parentType": "",
                "contractEnd": "2023-08-13T00:00:00+07:00",
                "contractStatus": "",
                "isBanned": true,
                "isRegistry": true,
                "partnerLocation": {
                    "id": 0,
                    "partner_id": 0,
                    "district_code": "MOCK",
                    "city_code": "CGK",
                    "created_at": "2021-08-14T21:11:45+07:00",
                    "updated_at": "2023-02-22T12:13:21+07:00",
                    "city": {
                        "id": 1, "name": "MOCK",
                        "is_active": "ACTIVE",
                        "is_sunday_delivery": "1",
                        "code": "MOCK",
                        "timezone": "GMT+8:00",
                        "free_trade_zone": "no",
                        "country_id": 1,
                        "origin_transit": "MOCK",
                        "destination_transit": "MOCK",
                        "district_default": "MOCK",
                        "created_by": 1, "updated_by": 1,
                        "created_at": "2023-01-23T15:07:54+07:00",
                        "updated_at": "2023-02-15T23:32:38+07:00"
                    },
                    "default_location": true,
                    "partner": null
                },
                "partnerLocationList": [
                    {
                        "id": 41, "partner_id": 41,
                        "district_code": "MOCK", "city_code": "MOCK",
                        "created_at": "2021-08-14T21:11:45+07:00",
                        "updated_at": "2023-02-22T12:13:21+07:00",
                        "city": {
                            "id": 1, "name": "MOCK",
                            "is_active": "ACTIVE", "is_sunday_delivery": "1",
                            "code": "MOCK", "timezone": "GMT+8:00",
                            "free_trade_zone": "no", "country_id": 15,
                            "origin_transit": "MOCK", "destination_transit": "MOCK",
                            "district_default": "MOCK", "created_by": 1,
                            "updated_by": 1, "created_at": "2023-01-23T15:07:54+07:00",
                            "updated_at": "2023-02-15T23:32:38+07:00"
                        },
                        "default_location": true, "partner": null
                    },
                ]
            }
        ]
    })
    afterEach(() => {
        wrapper.unmount();
    });
    test("should mounted list consolidator", () => {
        expect(initDataTable).toBeCalled()
    })

    test("should call request search", () => {
        wrapper.vm.onRequest()
        expect(fetchDataTable).toBeCalled()
    })

    test("should update advance filter", () => {
        wrapper.vm.onUpdateAdvancedFilter({
            statusContract: "",
            statusPartner: "",
            originCity: {
                name: "",
                code: ""
            }
        })
        expect(setFilterConsolidator).toBeCalled()
    })
    test("should search type", () => {
        wrapper.vm.onSearch("test")
        expect(searchAction).toBeCalled()
    })
    test("should clear search", () => {
        wrapper.vm.clearSearch()
        expect(clear).toBeCalled()
    })

    test("should click row then redirect url", () => {
        wrapper.vm.onClickRow({
            id: 1,
            name: 'test'
        })
        expect(mockRouter.push).toHaveBeenCalledWith("/partner/consolidator/detail/1?params=test");
    })
    test("should click add then redirect url", () => {
        wrapper.vm.goAdd()
        expect(mockRouter.push).toHaveBeenCalledWith("/partner/consolidator/add");
    })
    it("should show first request", () => {
        ConsolidatorController.firstRequest = true
        expect(wrapper.vm.firstRequest).toBe(true)
    })
})
