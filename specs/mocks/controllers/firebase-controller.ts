export const getTokenFirebase = jest.fn();
export const onMessageFirebase = jest.fn();

jest.mock("@/app/ui/controllers/FirebaseController", () => ({
  FirebaseController: {
    isLoading: false,
    getTokenFirebase: () => getTokenFirebase(),
    onMessageFirebase: () => onMessageFirebase()
  }
}));
