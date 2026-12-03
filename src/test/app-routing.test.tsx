import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

const matchLeaf = (path: string) => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).at(-1)?.routeId;
};

describe("App routing", () => {
  it.each(["/", "/location", "/about", "/checkout", "/product/flight-6-galaxy"])(
    "matches a page for %s instead of falling back to not found",
    (path) => {
      expect(matchLeaf(path)).not.toBe(rootRouteId);
    },
  );
});
