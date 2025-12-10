export const getExistingData = jest.fn(value => value);
export const setErrorCause = jest.fn();

jest.mock("@/app/ui/controllers/BulkDownloadController", () => ({
  BulkDownloadController: {
    getExistingData: (value: any) => getExistingData(value),
    setErrorCause: () => setErrorCause(),
    isLoading: false,
    isError: false,
    isErrorCause: ""
  }
}));
