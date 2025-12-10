import { VuexModule, Module, getModule } from "vuex-module-decorators";
import store from "@/store";

@Module({ namespaced: true, dynamic: true, store, name: "auth" })
class BulkPodStore extends VuexModule {}

export const BulkPodController = getModule(BulkPodStore);
