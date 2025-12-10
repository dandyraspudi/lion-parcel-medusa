import { RequestDownloadIncomingOutgoing } from "@/domain/entities/IncomingOutgoing";

export interface IncomingOutgoingRepositoryInterface {
  getDownload(params: RequestDownloadIncomingOutgoing): Promise<any>;
}
