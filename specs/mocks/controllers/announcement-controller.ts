export const setOpenModal = jest.fn()
export const setOpenSuccess = jest.fn()
export const setDeleteSuccess = jest.fn()
export const handleError = jest.fn()
export const _onEdit = jest.fn()
export const setError = jest.fn()
export const setErrorEdit = jest.fn()
export const _onDeleteEdit = jest.fn()
export const setLoading = jest.fn()

jest.mock('@/app/ui/controllers/AnnouncementController', () => ({
  AnnouncementController: {
    releasedDate: new Date(),
    isLoading: false,
    openModal: false,
    openSuccess: false,
    isErrorCause: false,
    isErrorEdit: false,
    openDelete: false,
    isDeleteSuccess: false,
    setLoading: () => setLoading(),
    setOpenModal: (val: Boolean) => setOpenModal(val),
    setOpenSuccess: () => setOpenSuccess(),
    setDeleteSuccess: () => setDeleteSuccess(),
    handleError: () => handleError(),
    _onEdit: () => _onEdit(),
    setError: () => setError(),
    setErrorEdit: () => setErrorEdit(),
    _onDeleteEdit: () => _onDeleteEdit(),
  }
}))
