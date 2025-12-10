import { injectable } from "tsyringe";
import { OperationalApiRepository } from "@/app/infrastructures/repositories/api/OperationalAreaApiRepository";
import { OperationalAreaEntities } from "@/domain/entities/OperationalArea";
import { BulkUploadRequestInterface } from "@/data/payload/contracts/BulkRequest";

@injectable()
export class OperationalAreaPresenter {
  private repository: OperationalApiRepository;

  constructor(repository: OperationalApiRepository) {
    this.repository = repository;
  }

}