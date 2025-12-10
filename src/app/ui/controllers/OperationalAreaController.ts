/* eslint-disable @typescript-eslint/camelcase */
import { container } from "tsyringe";
import {
  VuexModule,
  Module,
  Mutation,
  Action,
  getModule
} from "vuex-module-decorators";
import store from "@/store";
import { OperationalAreaPresenter } from "@/app/ui/presenters/OperationalAreaPresenter";
import {
  BulkEntities,
} from "@/domain/entities/Bulk";;





class OperationaAreaStore extends VuexModule  {
  
}

export const OperationalAreaController = getModule(OperationaAreaStore);
