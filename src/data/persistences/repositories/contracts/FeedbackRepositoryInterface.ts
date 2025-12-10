import { SubmitFeedbackApiRequest } from "@/data/payload/api/FeedbackApiRequest";
import { ShowPopupData } from "@/domain/entities/Feedback";

export interface FeedbackRepositoryInterface {
  submitFeedback(payload: SubmitFeedbackApiRequest): Promise<boolean>;
  getShowPopupFeedback(): Promise<ShowPopupData>;
}
