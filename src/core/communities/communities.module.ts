import { CommunitiesController } from "./communities.controller.js";
import { CommunitiesService } from "./communities.service.js";

export class CommunitiesModule {
  readonly service: CommunitiesService;
  readonly controller: CommunitiesController;

  constructor() {
    this.service = new CommunitiesService();
    this.controller = new CommunitiesController(this.service);
  }
}
