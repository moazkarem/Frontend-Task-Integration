import { Agent, Language, Model, Prompt, Voice } from "@/types/agent";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

async function fetchData<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }

  return res.json();
}

export function getLanguages() {
  return fetchData<Language[]>("/languages");
}

export function getModels() {
  return fetchData<Model[]>("/models");
}

export function getVoices() {
  return fetchData<Voice[]>("/voices");
}

export function getPrompts() {
  return fetchData<Prompt[]>("/prompts");
}

export function getAgents() {
  return fetchData<Agent[]>("/agents");
}
