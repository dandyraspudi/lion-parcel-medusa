/* eslint-disable @typescript-eslint/camelcase */
import { AccountEntities } from "@/domain/entities/Account";
import { RegionBaggingGrouping } from "@/domain/entities/Bagging";
import {
  AirportData,
  AirportEntities,
  CargoAddResponse,
  CargoData,
  CargoDetailStt,
  CargoInputData,
  DimensionData,
  SearchCargoOptions
} from "@/domain/entities/Cargo";
import { OptionsClass } from "@/domain/entities/MainApp";
import { FlightDetail } from "@/domain/entities/NGen";
import { Pagination } from "@/domain/entities/Pagination";
import { ReadyToCargo, ReadyToCargoListEntities } from "@/domain/entities/ReadyToCargo";

export const setSearch = jest.fn();
export const setFirstPage = jest.fn();
export const getDownloadData = jest.fn();
export const setErrorPrint = jest.fn();
export const setErrorCause = jest.fn();
export const setAdvanceFilterData = jest.fn();
export const getDownload = jest.fn();
export const setPeriodeStart = jest.fn();
export const setPeriodeEnd = jest.fn();
export const onReset = jest.fn();
export const fetchCargoList = jest.fn();
export const setPlaneBooking = jest.fn();
export const searchAction = jest.fn();
export const setCargoStatus = jest.fn();
export const cancelCargo = jest.fn();
export const deleteCargo = jest.fn();
export const calculationVolumeWeight = jest.fn();
export const updateLastReadCargo = jest.fn();
export const setDefaultFlightData = jest.fn();
export const setOnChangeVehicleNumber = jest.fn(value => value);
export const resetCargoInputForm  = jest.fn();
export const setShowSelectAirportToLocalStorage = jest.fn(value => value);
export const resetTotalColiOnLocalStorage = jest.fn();
export const setFlightData = jest.fn();
export const resetIsEditReadyToCargo = jest.fn();
export const setOnChangeTotalColi = jest.fn(value => value);
export const setEstimationTotalVolumeWeight = jest.fn();
export const setCargoComodity = jest.fn();
export const setEstimationTotalGrossWeight = jest.fn();
export const setOnSelectCargoProduct = jest.fn();
export const setUpdateFromBookingCargoNumber = jest.fn(value => value);
export const setOnChangeNog = jest.fn(value => value);
export const setOnChangeDimension = jest.fn(value => value);
export const setOnChangeTotalCargoVolumeWeight = jest.fn(value => value);
export const setOnChangeTotalActualGrossWeight = jest.fn(value => value);
export const resetFlightData = jest.fn();
export const setDefaultAirportOrigi = jest.fn();
export const setDefaultAirportOrigin = jest.fn();
export const setResetDefaultAirportOrigin = jest.fn();
export const resetErrorDiffPiecesActualThanDimensionPieces = jest.fn();
export const setEditFlightData = jest.fn();
export const setIsChangeCargoType = jest.fn();
export const setIsDeleteStt = jest.fn();
export const setCargoType = jest.fn();
export const getDetailCargo = jest.fn().mockResolvedValue({
  id: 0,
  cargoNumber: "TUC-DEP-1677591979405",
  cargoType: "truck",
  vehiclePoliceNumber: "TESTCRG123",
  originCityCode: "CGK",
  originCityName: "JAKARTA",
  destinationCityCode: "DEP",
  destinationCityName: "DEPOK",
  airportOriginCityCode: "CGK",
  airportOriginCityName: "",
  airportDestinationCityCode: "CGK",
  airportDestinationCityName: "",
  originDistrictCode: "",
  destinationDistrictCode: "",
  totalStt: 1,
  totalPieces: 1,
  totalGrossWeight: 1,
  totalVolumeWeight: 0.166667,
  totalEstCargoGrossWeight: 1,
  totalEstCargoVolumeWeight: 0.17,
  cargoActualPiece: 1,
  partnerName: "PT. Lion Express",
  partnerType: "console",
  cargoCommodity: "GENERAL CARGO",
  cargoCommodityCode: "00001",
  cargoProduct: "Express",
  cargoProductCode: "Express",
  estimationDepartureData: "2023-02-28T20:46:19+07:00",
  departureDate: "2023-02-28T20:46:00+07:00",
  arrivalDate: "2023-03-06T20:46:00+07:00",
  createdAt: "2023-02-28T20:46:19+07:00",
  nGenCreatedAt: "",
  createdBy: "conscgk",
  updatedAt: "2023-02-28T21:01:13+07:00",
  updatedBy: 32376,
  detailStt: [
    {
      baggingVendorNo: "",
      sttNumber: "66LP1677407909011",
      totalPieces: 1,
      grossWeigth: 1,
      volumeWeight: 0.166667,
      productType: "REGPACK",
      commodity: "BAN",
      action: "",
      origin: "CGK",
      destination: "CGK",
      destinationCityCode: "",
      destinationCityName: "",
      regionId: "",
      regionName: "",
      commodityGroupCode: "",
      commodityGroupName: "",
      commodityGroup: "",
      sttElexysNumber: ""
    }
  ],
  totalPiecesBagStt: null,
  actualDimension: {
    length: 30,
    width: 20,
    height: 10
  },
  estDimension: {
    length: 0,
    width: 0,
    height: 0
  },
  nog: "",
  partnerId: 41,
  cargoStatus: "",
  flightNumbers: [],
  totalActualCargoGrossWeight: "1",
  totalActualCargoVolumeWeight: "1"
});
export const getCargoCommodityList = jest.fn();
export const resetForm = jest.fn();
export const setProgressValue = jest.fn(value => value);
export const setSTTResultFinal = jest.fn();
export const setBagResult = jest.fn();
export const setSourceFromLocalStorage = jest.fn();
export const setNotificationWeight = jest.fn();
export const setResetDestinationCity = jest.fn();
export const resetTotalActualGrossWeight = jest.fn();
export const setTotalActualGrossWeight = jest.fn();
export const mappingReadyToCargo = jest.fn();
export const autoFillDestination = jest.fn();
export const setDestinationCity = jest.fn();
export const getRegionBaggingGrouping = jest.fn();
export const appendBagOrSttNumber = jest.fn();
export const setCacheCommodityGroup = jest.fn();
export const setShowNotesDestination = jest.fn();
export const getDetailRetryCargo = jest.fn();
export const getAirportList = jest.fn();
export const setAirportsPopupModel = jest.fn();
export const setShowSelectAirport = jest.fn(value => value);
export const setShowPlaneSchedule = jest.fn();
export const setShowBookingForm = jest.fn();
export const setFillForm = jest.fn();
export const setOpenSuccess = jest.fn();
export const getAirportListOrigin = jest.fn();
export const getAirportListDestination = jest.fn();
export const getCargoOptions = jest.fn();
export const setCancelFromDetail = jest.fn();
export const setDeleteFromDetail = jest.fn();
export const setCargoIdToCancelOrDelete = jest.fn();
export const setCargoNoForModal = jest.fn();
export const setIsEditReadyToCargo = jest.fn();
export const setPlaneAutoFlow = jest.fn();
export const setShowModalCargoType = jest.fn(value => value);
export const getCargoProductList = jest.fn();
export const mappingCommodityOptions = jest.fn();
export const setCommodityItem = jest.fn();
export const setBookingDate = jest.fn();
export const setFailed = jest.fn();
export const setTimestampBooking = jest.fn();
export const onCreateCargo = jest.fn().mockResolvedValue(new CargoAddResponse("", 0,0,[], false));
export const setSttFailed = jest.fn();
export const onEditCargo = jest.fn();
export const setResetErrorInputStepThree = jest.fn();
export const setHaveBeenSubmit = jest.fn();
export const setFormDetailPieces = jest.fn();
export const setShowPopupDimensionPieces = jest.fn();

jest.mock("@/app/ui/controllers/CargoController", () => ({
  CargoController: {
    cargoInputForm: new CargoInputData(),
    CargoInputData: new CargoInputData(),
    isLoading: false,
    setSearch: () => setSearch(),
    advanceFilterData: {
      type: { name: "MOCK", value: "MOCK" },
      cityOriginCode: "MOCK",
      cityDestinationCode: "MOCK",
      airport: "MOCK  "
    },
    airportDataDestination: new AirportEntities({ page: 1, limit: 20 }, []),
    errorCause: "",
    cargoData: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    retryCargo: {
      pagination: {
        page: 1,
        limit: 10
      },
      data: []
    },
    cargoOptions: new SearchCargoOptions([]),
    search: "",
    periodeStart: new Date(),
    periodeEnd: new Date(),
    isLoadingPrint: false,
    sttResultFinal: [new CargoDetailStt()],
    totalSttPieces: 16,
    form: {
      cargoType: "plane",
      cargoTypeStatus: "auto",
      destinationCityName: "",
      destinationCityCode: "",
      estDepartureDate: new Date() as any,
      estArrivalDate: "",
      nog: "-",
      estTotalCargoGrossWeight: "0",
      estTotalCargoVolumeWeight: "0",
      cargoCommodityName: "",
      cargoCommodityCode: "CGK",
      cargoProduct: "Express",
      cargoNumber: "",
      vehicleNumber: "",
      actualTotalCargoGrossWeight: "1",
      actualTotalCargoVolumeWeight: "1",
      totalSttPieces: 1,
      actualTotalSTTPieces: 1,
      sttList: [] as CargoDetailStt[],
      totalCargoVolumeWeight: 400,
      airportOrigin: {
        airportCode: "",
        airportName: "",
        cityCode: "",
        cityName: "",
        name: "",
        value: ""
      },
      airportDestination: {
        airportCode: "",
        airportName: "",
        cityCode: "",
        cityName: "",
        name: "",
        value: ""
      },
      flightsData: [] as FlightDetail[],
      airports: ["mock"] as any[],
      transit: "0",
      isChangeAirport: false,
      estDimension: {
        length: 0,
        width: 0,
        height: 0
      },
      actualDimension: {
        length: 1,
        width: 1,
        height: 1
      },
      ngenCreatedAt: ""
    },
    airportsPopupModel: [] as any[],
    cargoDetailData: {
      id: 0,
      cargoNumber: "mock",
      cargoType: "mock",
      vehiclePoliceNumber: "mock",
      originCityCode: "mock",
      originCityName: "mock",
      destinationCityCode: "mock",
      destinationCityName: "mock",
      airportOriginCityCode: "mock",
      airportOriginCityName: "mock",
      airportDestinationCityCode: "mock",
      airportDestinationCityName: "mock",
      originDistrictCode: "mock",
      destinationDistrictCode: "mock",
      totalStt: 0,
      totalPieces: 0,
      totalGrossWeight: 0,
      totalVolumeWeight: 0,
      totalEstCargoGrossWeight: 0,
      totalEstCargoVolumeWeight: 0,
      totalActualCargoGrossWeight: 0,
      totalActualCargoVolumeWeight: 0,
      cargoActualPiece: 0,
      partnerName: "mock",
      partnerType: "mock",
      cargoCommodity: "mock",
      cargoCommodityCode: "mock",
      cargoProduct: "mock",
      cargoProductCode: "mock",
      estimationDepartureData: "mock",
      departureDate: "mock",
      arrivalDate: "mock",
      createdAt: "mock",
      nGenCreatedAt: "mock",
      createdBy: "mock",
      updatedAt: "mock",
      updatedBy: "mock",
      detailStt: [
        {
          baggingNumber: "CGK-1677590445668",
          baggingVendorNumber: "mock",
          baggingVendorNo: "mock",
          sttNumber: "mock",
          totalPieces: 1,
          grossWeigth: 1,
          volumeWeight: 1,
          productType: "mock",
          commodity: "mock",
          action: "mock",
          origin: "mock",
          destination: "mock",
          destinationCityCode: "mock",
          destinationCityName: "mock",
          regionId: "mock",
          regionName: "mock",
          commodityGroupCode: "mock",
          commodityGroupName: "mock",
          commodityGroup: "mock",
          sttElexysNumber: "mock",
        }
      ],
      totalPiecesBagStt: 0,
      actualDimension: {
        length: 0,
        width: 0,
        height: 0,
      },
      estDimension: {
        length: 0,
        width: 0,
        height: 0,
      },
      nog: "mock",
      partnerId: 0,
      cargoStatus: "mock",
      flightNumbers: ["mock"],
    },
    regionBaggingGrouping: new RegionBaggingGrouping({
      baggingRegionDestinationId: "mock",
      baggingRegionDestinationName: "mock"
    }),
    dataProfile: new AccountEntities({
      account_location: {
        city_code: "CGK"
      }
    }),
    sourceSttFromLocalStorage: [],
    showSelectAirport: true,
    airportDataOrigin: new AirportEntities(new Pagination(1, 10), [
      new AirportData("mock", "mock", "mock", "mock")
    ]),
    airportData: new AirportEntities(new Pagination(1, 10), [
      new AirportData("mock", "mock", "mock", "mock")
    ]),
    readyToCargoDetail: new ReadyToCargo(),
    isShowPlaneSchedule: false,
    destinationCity: new OptionsClass(),
    commodityItem: new OptionsClass(),
    commodityOptions: [new OptionsClass()],
    isErrorInputStepThree: {
      dimension : false,
      volumeWeight : false,
      grossWeight: false,
      totalPieces: false,
    },
    readyToCargoList: new ReadyToCargoListEntities(),
    destinationCityRTC: "",
    setReadyToCargoList: ()=> jest.fn(),
    setActiveTabs:()=> jest.fn(),
    setDestinationCityRTC: ()=> jest.fn(),
    setFirstPage: () => setFirstPage(),
    getDownloadData: () => getDownloadData(),
    setErrorPrint: () => setErrorPrint(),
    setErrorCause: () => setErrorCause(),
    setAdvanceFilterData: () => setAdvanceFilterData(),
    setPeriodeStart: () => setPeriodeStart(),
    setPeriodeEnd: () => setPeriodeEnd(),
    onReset: () => onReset(),
    fetchCargoList: () => fetchCargoList(),
    setPlaneBooking: () => setPlaneBooking(),
    searchAction: () => searchAction(),
    setCargoStatus: () => setCargoStatus(),
    cancelCargo: () => cancelCargo(),
    deleteCargo: () => deleteCargo(),
    setOpenSuccess: () => setOpenSuccess(),
    getDetailCargo: () => getDetailCargo(),
    getCargoCommodityList: () => getCargoCommodityList(),
    resetForm: () => resetForm(),
    setSTTResultFinal: () => setSTTResultFinal(),
    setBagResult: () => setBagResult(),
    setSourceFromLocalStorage: () => setSourceFromLocalStorage(),
    setNotificationWeight: () => setNotificationWeight(),
    setResetDestinationCity: () => setResetDestinationCity(),
    resetTotalActualGrossWeight: () => resetTotalActualGrossWeight(),
    setTotalActualGrossWeight: () => setTotalActualGrossWeight(),
    autoFillDestination: () => autoFillDestination(),
    mappingReadyToCargo: () => mappingReadyToCargo(),
    setDestinationCity: () => setDestinationCity(),
    getRegionBaggingGrouping: () => getRegionBaggingGrouping(),
    appendBagOrSttNumber: () => appendBagOrSttNumber(),
    setCacheCommodityGroup: () => setCacheCommodityGroup(),
    setShowNotesDestination: () => setShowNotesDestination(),
    getDetailRetryCargo: () => getDetailRetryCargo(),
    setProgressValue: (value: any) => setProgressValue(value),
    getAirportList: () => getAirportList(),
    setAirportsPopupModel: () => setAirportsPopupModel(),
    setShowSelectAirport: (value: any) => setShowSelectAirport(value),
    setShowPlaneSchedule: () => setShowPlaneSchedule(),
    setCancelFromDetail: () => setCancelFromDetail(),
    setDeleteFromDetail: () => setDeleteFromDetail(),
    setCargoIdToCancelOrDelete: () => setCargoIdToCancelOrDelete(),
    setCargoNoForModal: () => setCargoNoForModal(),
    getAirportListDestination: () => getAirportListDestination(),
    setShowBookingForm: () => setShowBookingForm(),
    setFillForm: () => setFillForm(),
    getAirportListOrigin: () => getAirportListOrigin(),
    getCargoOptions: () => getCargoOptions(),
    setIsEditReadyToCargo: () => setIsEditReadyToCargo(),
    setPlaneAutoFlow: () => setPlaneAutoFlow(),
    setShowModalCargoType: (value: boolean) => setShowModalCargoType(value),
    getCargoProductList: () => getCargoProductList(),
    mappingCommodityOptions: () => mappingCommodityOptions(),
    setCommodityItem: () => setCommodityItem(),
    setBookingDate: () => setBookingDate(),
    setFailed: () => setFailed(),
    setTimestampBooking: () => setTimestampBooking(),
    onCreateCargo: () => onCreateCargo(),
    setSttFailed: () => setSttFailed(),
    calculationVolumeWeight:() => calculationVolumeWeight(),
    updateLastReadCargo: () => updateLastReadCargo(),
    onEditCargo: () => onEditCargo(),
    setDefaultFlightData: () => setDefaultFlightData(),
    setOnChangeVehicleNumber: (value: any) => setOnChangeVehicleNumber(value),
    resetCargoInputForm: () => resetCargoInputForm(),
    setShowSelectAirportToLocalStorage: (value: any) => setShowSelectAirportToLocalStorage(value),
    resetTotalColiOnLocalStorage: () => resetTotalColiOnLocalStorage(),
    setFlightData: () => setFlightData(),
    resetIsEditReadyToCargo: () => resetIsEditReadyToCargo(),
    setOnChangeTotalColi: (value: any) => setOnChangeTotalColi(value),
    setEstimationTotalVolumeWeight: () => setEstimationTotalVolumeWeight(),
    setCargoComodity: () => setCargoComodity(),
    setEstimationTotalGrossWeight: () => setEstimationTotalGrossWeight(),
    setOnSelectCargoProduct: () => setOnSelectCargoProduct(),
    setUpdateFromBookingCargoNumber: (value: any) => setUpdateFromBookingCargoNumber(value),
    setOnChangeNog: (value: any) => setOnChangeNog(value),
    setOnChangeDimension: (value: DimensionData) => setOnChangeDimension(value),
    setOnChangeTotalCargoVolumeWeight: (value: any) => setOnChangeTotalCargoVolumeWeight(value),
    setOnChangeTotalActualGrossWeight: (value: any) => setOnChangeTotalActualGrossWeight(value),
    resetFlightData: () => resetFlightData(),
    setDefaultAirportOrigi: () => setDefaultAirportOrigi(),
    setDefaultAirportOrigin: () => setDefaultAirportOrigin(),
    setResetErrorInputStepThree: () => setResetErrorInputStepThree(),
    setResetDefaultAirportOrigin: () => setResetDefaultAirportOrigin(),
    setHaveBeenSubmit: () => setHaveBeenSubmit(),
    setFormDetailPieces: () => setFormDetailPieces(),
    setShowPopupDimensionPieces: () => setShowPopupDimensionPieces(),
    resetErrorDiffPiecesActualThanDimensionPieces: () => resetErrorDiffPiecesActualThanDimensionPieces(),
    setEditFlightData: () => setEditFlightData(),
    setIsTimeoutNgen: () => jest.fn(),
    setIsChangeCargoType: () => setIsChangeCargoType(),
    setCargoType: ()=> setCargoType(),
    setIsDeleteStt: () => setIsDeleteStt()
  }
}));
