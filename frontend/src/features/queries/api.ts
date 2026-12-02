import { api } from "@/lib/api";
import type {
  CreateQueryRequest,
  Indexer,
  Job,
  Query,
  QueryDetail,
  QueueStatus,
  ResultIndexer,
  UpdateQueryRequest,
} from "@/lib/types";

export const queriesApi = {
  list: () => api.get<Query[]>("/queries"),
  get: (id: number) => api.get<QueryDetail>(`/queries/${id}`),
  create: (body: CreateQueryRequest) => api.post<Query>("/queries", body),
  update: (id: number, body: UpdateQueryRequest) => api.patch<Query>(`/queries/${id}`, body),
  remove: (id: number) => api.delete<void>(`/queries/${id}`),
  deleteResult: (qid: number, rid: number) => api.delete<void>(`/queries/${qid}/results/${rid}`),
  clearResults: (qid: number) => api.delete<{ deleted: number }>(`/queries/${qid}/results`),
  resultIndexers: () => api.get<{ indexers: ResultIndexer[] }>("/results/indexers"),
  clearIndexerResults: (indexer: string) =>
    api.delete<{ deleted: number }>("/results", { query: { indexer } }),
  markSeen: (qid: number, resultIds: number[]) =>
    api.post<{ cleared: number }>(`/queries/${qid}/mark-seen`, { resultIds }),
  markAllSeen: () => api.post<{ cleared: number }>("/queries/mark-seen"),
  grabResult: (qid: number, rid: number) =>
    api.post<{ jobId: string }>(`/queries/${qid}/results/${rid}/grab`),
  run: (id: number) => api.post<void>(`/queries/${id}/run`),
  runMany: (ids: number[]) => api.post<{ queued: number }>("/queries/run", { ids }),
  queueStatus: () => api.get<QueueStatus>("/queue-status"),
  indexers: () => api.get<{ indexers: Indexer[] }>("/indexers"),
  searchPreview: (query: string) => api.post<{ jobId: string }>("/search-preview", { query }),
  getJob: (jobId: string) => api.get<Job>(`/jobs/${jobId}`),
};
