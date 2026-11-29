import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { preferencesSchema } from "./dish-recommendations";

export const getDishRecommendations = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => preferencesSchema.parse(input))
  .handler(async ({ data }) => {
    const { recommendDishes } = await import("./dish-recommendations.server");
    return recommendDishes(data, getRequest().signal);
  });