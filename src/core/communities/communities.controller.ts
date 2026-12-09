import { CommunitiesService } from "./communities.service.js";
import { CreateCommunityDto } from "./community.type.js";

export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  getCommunities(search?: string) {
    return this.communitiesService.findAll(search);
  }

  getCommunityById(id: string) {
    const community = this.communitiesService.findById(id);

    if (!community) {
      return null;
    }

    return community;
  }

  createCommunity(data: CreateCommunityDto) {
    return this.communitiesService.create(data);
  }
}
