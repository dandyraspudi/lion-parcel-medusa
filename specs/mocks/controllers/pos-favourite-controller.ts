/* eslint-disable @typescript-eslint/camelcase */

import {
  PosFavoriteSubscriberEntities,
  PosFavoriteSubscriberOutstandingEntities,
  PosFavouriteDefaultDiscount
} from "@/domain/entities/PosFavorite";
import { Pagination } from "@/domain/entities/Pagination";

export const getListPosFavoriteSubscriberOutstanding = jest.fn();
export const initFetchPosFavoriteSubscriberOutstanding = jest.fn();
export const fetchListPosFavoriteSubscriberOutstanding = jest.fn();
export const initFetchPosFavoriteSubscriber = jest.fn();
export const fetchListPosFavoriteSubscriber = jest.fn();
export const getListPosFavoriteSubscriber = jest.fn();
export const editMemberDiscount = jest.fn();
export const editDefaultDiscount = jest.fn();
export const getDetailDefaultDiscount = jest.fn();
export const setLoadingDetailDefaultDiscount = jest.fn();
export const setDetailDefaultDiscount = jest.fn();
export const setErrorDetailDefaultDiscount = jest.fn();
export const setErrorCauseDetailDefaultDiscount = jest.fn();
export const initPagination = jest.fn();
export const resetPosFavoriteSubscriber = jest.fn();
export const resetPosFavoriteSubscriberOutstanding = jest.fn();
export const setPosFavoriteSubscriber = jest.fn();
export const setPosFavoriteSubscriberOutstanding = jest.fn();
export const setSearch = jest.fn();
export const setFilterStatus = jest.fn();
export const setLoading = jest.fn();
export const setLoadingEditDefaultDiscount = jest.fn();
export const setError = jest.fn();
export const setErrorEditDefaultDiscount = jest.fn();
export const setSuccess = jest.fn();
export const setSuccessEditDefaultDiscount = jest.fn();
export const setErrCause = jest.fn();
export const setErrCauseEditDefaultDiscount = jest.fn();
export const setFirstRequest = jest.fn();
export const setShowModal = jest.fn();
export const setShowModalSuccess = jest.fn();
export const setIndexMembers = jest.fn();
export const setDiscount = jest.fn();
export const setCacheDiscount = jest.fn();

jest.mock("@/app/ui/controllers/PosFavoriteController", () => ({
  PosFavoriteController: {
    isLoading: false,
    isError: false,
    isSuccess: false,
    isFirstRequest: false,
    errorCause: "",
    search: "",
    isShowModal: false,
    isShowModalSuccess: false,
    indexMembers: 0,
    filterStatus: "",
    discount: 0,
    cacheDiscount: 0,
    posFavoriteSubscriber: new PosFavoriteSubscriberEntities(
      new Pagination(1, 20),
      []
    ),
    posFavoriteSubscriberOutstanding: new PosFavoriteSubscriberOutstandingEntities(
      new Pagination(1, 10),
      []
    ),
    isLoadingEditDefaultDiscount: false,
    isErrorEditDefaultDiscount: false,
    isSuccessEditDefaultDiscount: false,
    errorCauseEditDefaultDiscount: "",
    isLoadingDetailDefaultDiscount: false,
    detailDefaultDiscount: new PosFavouriteDefaultDiscount(0, "", ""),
    isErrorDetailDefaultDiscount: false,
    errorCauseDetailDefaultDiscount: "",
    getListPosFavoriteSubscriberOutstanding: () =>
      getListPosFavoriteSubscriberOutstanding(),
    initFetchPosFavoriteSubscriberOutstanding: () =>
      initFetchPosFavoriteSubscriberOutstanding(),
    fetchListPosFavoriteSubscriberOutstanding: () =>
      fetchListPosFavoriteSubscriberOutstanding(),
    initFetchPosFavoriteSubscriber: () => initFetchPosFavoriteSubscriber(),
    fetchListPosFavoriteSubscriber: () => fetchListPosFavoriteSubscriber(),
    getListPosFavoriteSubscriber: () => getListPosFavoriteSubscriber(),
    editMemberDiscount: () => editMemberDiscount(),
    editDefaultDiscount: () => editDefaultDiscount(),
    getDetailDefaultDiscount: () => getDetailDefaultDiscount(),
    setLoadingDetailDefaultDiscount: () => setLoadingDetailDefaultDiscount(),
    setDetailDefaultDiscount: () => setDetailDefaultDiscount(),
    setErrorDetailDefaultDiscount: () => setErrorDetailDefaultDiscount(),
    setErrorCauseDetailDefaultDiscount: () =>
      setErrorCauseDetailDefaultDiscount(),
    initPagination: () => initPagination(),
    resetPosFavoriteSubscriber: () => resetPosFavoriteSubscriber(),
    resetPosFavoriteSubscriberOutstanding: () =>
      resetPosFavoriteSubscriberOutstanding(),
    setPosFavoriteSubscriber: () => setPosFavoriteSubscriber(),
    setPosFavoriteSubscriberOutstanding: () =>
      setPosFavoriteSubscriberOutstanding(),
    setSearch: () => setSearch(),
    setFilterStatus: () => setFilterStatus(),
    setLoading: () => setLoading(),
    setLoadingEditDefaultDiscount: () => setLoadingEditDefaultDiscount(),
    setErrorEditDefaultDiscount: () => setErrorEditDefaultDiscount(),
    setError: () => setError(),
    setSuccess: () => setSuccess(),
    setSuccessEditDefaultDiscount: () => setSuccessEditDefaultDiscount(),
    setErrCause: () => setErrCause(),
    setErrCauseEditDefaultDiscount: () => setErrCauseEditDefaultDiscount(),
    setFirstRequest: () => setFirstRequest(),
    setShowModal: () => setShowModal(),
    setShowModalSuccess: () => setShowModalSuccess(),
    setIndexMembers: () => setIndexMembers(),
    setDiscount: () => setDiscount(),
    setCacheDiscount: () => setCacheDiscount()
  }
}));
