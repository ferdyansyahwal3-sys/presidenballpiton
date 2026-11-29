import "server-only";
import { mockRepo } from "./mock";

/**
 * Satu pintu akses data. Halaman hanya memanggil `repo`.
 * NEXT_PUBLIC_DATA_MODE=supabase -> pakai ./supabase (belum ada; diisi saat Supabase tersambung).
 */
export const repo = mockRepo;
export type Repo = typeof mockRepo;
