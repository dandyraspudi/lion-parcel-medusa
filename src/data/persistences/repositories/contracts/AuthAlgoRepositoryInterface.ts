import { AuthAlgoEntities } from "@/domain/entities/AuthAlgo";
import { LoginAlgoRequestInterface } from "@/data/payload/contracts/AuthAlgoRequest";

export interface AuthAlgoRepositoryInterface {
  loginAlgo(payload: LoginAlgoRequestInterface): Promise<AuthAlgoEntities>;
}
