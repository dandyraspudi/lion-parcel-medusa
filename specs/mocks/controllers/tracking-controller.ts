const TrackingControllerOriginalState = jest.requireActual(
    "@/app/ui/controllers/TrackingController"
);
export const onInitStt = jest.fn();
export const onTrackCargo = jest.fn();
export const setShowSttDetailCargo = jest.fn();
export const setError = jest.fn();
export const onTrackStt = jest.fn();
jest.mock("@/app/ui/controllers/TrackingController", () => ({
    TrackingController: {
        ...TrackingControllerOriginalState.TrackingController,
        ...TrackingControllerOriginalState.TrackingController.store._state.data["tracking-stt-cargo"],
        initTrackingStt: () => onInitStt(),
        trackingCargo: () => onTrackCargo(),
        setError: () => setError(),
        setShowSttDetailCargo: () => setShowSttDetailCargo(),
        trackStt: () => onTrackStt(),
        trackingSttData: {
        sttDetail: {
            sttNo: "",
            totalPieces: 0,
            status: "",
            statusLabel: "",
            productType: "",
            estimations: "",
            chargeableWeight: 0,
            senderName: "",
            originLocation: "",
            recipientName: "",
            destinationLocation: ""
        },
        sttListTracking: []
        }
    }
}));
