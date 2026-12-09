import { randomUUID } from "node:crypto";
import { Community, CreateCommunityDto } from "./community.type.js";

export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return [...this.communities];
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  findById(id: string): Community | undefined {
    return this.communities.find((community) => community.id === id);
  }

  create(data: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: data.name.trim(),
      description: data.description.trim(),
      type: data.type.trim(),
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
