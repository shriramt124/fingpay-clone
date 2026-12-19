import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

export type Row = Record<string, unknown>;

let client: NeonQueryFunction<false, false> | null = null;

function getClient(): NeonQueryFunction<false, false> {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    client = neon(url);
  }
  return client;
}

/** Tagged-template query: sql`SELECT * FROM posts WHERE slug = ${slug}` (always parameterised). */
export function sql(strings: TemplateStringsArray, ...values: unknown[]): Promise<Row[]> {
  return getClient()(strings, ...values) as Promise<Row[]>;
}

/** Query with a text statement and a params array, for dynamic SQL built from fixed fragments. */
export function query(text: string, params: unknown[] = []): Promise<Row[]> {
  return getClient().query(text, params) as Promise<Row[]>;
}
