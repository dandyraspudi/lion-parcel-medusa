import { sendActivityApiRequest } from '@/data/payload/api/ActivityApiRequest';

export interface ActivityRepositoryInterface {
  sendActivity(payload: sendActivityApiRequest): Promise<boolean>;
}

