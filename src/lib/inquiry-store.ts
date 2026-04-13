import "server-only";

import postgres from "postgres";

const connectionString =
  process.env.POSTGRES_URL_NON_POOLING ??
  process.env.POSTGRES_URL ??
  process.env.DATABASE_URL ??
  "";

let sqlClient: ReturnType<typeof postgres> | null | undefined;

export interface InquiryRecordInput {
  locale: "en" | "es";
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  sourcePath: string;
}

function getSqlClient() {
  if (sqlClient !== undefined) {
    return sqlClient;
  }

  sqlClient = connectionString
    ? postgres(connectionString, {
        max: 1,
        prepare: false,
      })
    : null;

  return sqlClient;
}

async function ensureInquiryTable() {
  const sql = getSqlClient();

  if (!sql) {
    return null;
  }

  await sql`
    create table if not exists portfolio_inquiries (
      id bigserial primary key,
      locale varchar(10) not null,
      name varchar(120) not null,
      email varchar(160) not null,
      company varchar(160) not null default '',
      project_type varchar(80) not null,
      budget varchar(80) not null,
      timeline varchar(80) not null,
      message text not null,
      source_path varchar(120) not null,
      created_at timestamptz not null default now()
    )
  `;

  return sql;
}

export async function saveInquiry(input: InquiryRecordInput) {
  const sql = await ensureInquiryTable();

  if (!sql) {
    return {
      ok: false as const,
      reason: "unconfigured" as const,
    };
  }

  await sql`
    insert into portfolio_inquiries (
      locale,
      name,
      email,
      company,
      project_type,
      budget,
      timeline,
      message,
      source_path
    ) values (
      ${input.locale},
      ${input.name},
      ${input.email},
      ${input.company},
      ${input.projectType},
      ${input.budget},
      ${input.timeline},
      ${input.message},
      ${input.sourcePath}
    )
  `;

  return {
    ok: true as const,
  };
}
