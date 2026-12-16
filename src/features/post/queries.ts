import "server-only";

import type { Route } from "next";

import type { PostSummary } from "./components/post-list";

export type TagSummary = {
  name: string;
  postCount: number;
  href: Route;
};

export type CategorySummary = {
  name: string;
  postCount: number;
  href: Route;
};

export async function getPosts(): Promise<PostSummary[]> {
  return [];
}

export async function getTags(): Promise<TagSummary[]> {
  return [];
}

export async function getCategories(): Promise<CategorySummary[]> {
  return [];
}
