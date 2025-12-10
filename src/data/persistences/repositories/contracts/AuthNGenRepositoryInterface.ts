import { AuthNGenEntities } from "@/domain/entities/NGen";

export interface AuthNGenRepositoryInterface {
  loginNGen(): Promise<AuthNGenEntities>;
}
