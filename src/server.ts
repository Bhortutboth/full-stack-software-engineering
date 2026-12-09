import { createServer } from "node:http";
import { CommunitiesModule } from "./core/communities/communities.module.js";

const communitiesModule = new CommunitiesModule();
const controller = communitiesModule.controller;

const PORT = 3000;

function sendJson(res: import("node:http").ServerResponse, status: number, data: unknown) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

async function readBody(req: import("node:http").IncomingMessage): Promise<unknown> {
  let body = "";

  for await (const chunk of req) {
    body += chunk.toString();

    if (body.length > 1_000_000) {
      throw new Error("Request body is too large");
    }
  }

  return JSON.parse(body);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
    const pathname = url.pathname;

    // GET /api/communities
    if (req.method === "GET" && pathname === "/api/communities") {
      const search = url.searchParams.get("search") ?? undefined;
      const communities = controller.getCommunities(search);

      return sendJson(res, 200, communities);
    }

    // GET /api/communities/:id
    if (req.method === "GET" && pathname.startsWith("/api/communities/")) {
      const id = decodeURIComponent(
        pathname.slice("/api/communities/".length)
      );

      if (!id || id.includes("/")) {
        return sendJson(res, 404, { message: "Community not found" });
      }

      const community = controller.getCommunityById(id);

      if (!community) {
        return sendJson(res, 404, { message: "Community not found" });
      }

      return sendJson(res, 200, community);
    }

    // POST /api/communities
    if (req.method === "POST" && pathname === "/api/communities") {
      let body: unknown;

      try {
        body = await readBody(req);
      } catch {
        return sendJson(res, 400, { message: "Invalid JSON request body" });
      }

      if (
        typeof body !== "object" ||
        body === null ||
        !("name" in body) ||
        !("description" in body) ||
        !("type" in body) ||
        typeof body.name !== "string" ||
        typeof body.description !== "string" ||
        typeof body.type !== "string" ||
        !body.name.trim() ||
        !body.description.trim() ||
        !body.type.trim()
      ) {
        return sendJson(res, 400, {
          message: "name, description and type are required strings"
        });
      }

      const community = controller.createCommunity({
        name: body.name,
        description: body.description,
        type: body.type
      });

      return sendJson(res, 201, community);
    }

    return sendJson(res, 404, { message: "Route not found" });
  } catch {
    return sendJson(res, 500, { message: "Internal server error" });
  }
});

server.listen(PORT, () => {
  console.log(`Communities API running at http://localhost:${PORT}`);
});
