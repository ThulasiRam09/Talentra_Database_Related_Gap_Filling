export type GapStatus = 'Completed' | 'Partial' | 'Pending' | 'Blocked' | 'Unverified';
export type Priority = 'P0' | 'P1' | 'P2';
export type DeploymentScope =
  | 'Live on Talentra'
  | 'V001–V004 Live · V005–V008 Staged'
  | 'V001–V004 Live · V006–V007 Staged'
  | 'V005 & V008 Staged in Isolation'
  | 'Verified in Isolation · CI Ready'
  | 'Read-Only Verified'
  | 'Team Scope (Other Owner)';

export interface GlossaryTerm {
  term: string;
  shortLabel: string;
  explanation: string;
  example?: string;
}

export interface GapDetail {
  id: 'GAP-01' | 'GAP-02' | 'GAP-03' | 'GAP-05' | 'GAP-06' | 'GAP-07';
  priority: Priority;
  topic: string;
  title: string;
  status: GapStatus;
  deploymentScope: DeploymentScope;
  phases: string[];
  phaseIds: ('A' | 'B' | 'C' | 'D' | 'E')[];
  isolatedPass: boolean;
  hasLiveChanges: boolean;
  hasPendingWork: boolean;
  /** Short plain-English card summary */
  simpleProblem: string;
  simpleAction: string;
  simpleImpact: string;
  /** Plain-English 8-point mentor guide (shown in View Details) */
  originalProblem: string;
  whyImportant: string;
  whatChanged: string;
  howFixWorks: string;
  recordsAffected: string;
  whereToVerify: {
    visibleIn: 'pgAdmin' | 'Repository' | 'Both';
    pgAdmin: string;
    repository: string;
  };
  evidence: string[];
  statusSummary: string;
  remainingWork: string[];
  /** Scorecard shorthand */
  scorecardIssue: string;
  scorecardSolution: string;
}

export interface TeamOtherGap {
  id: 'GAP-04' | 'GAP-08';
  priority: Priority;
  topic: string;
  owner: string;
  status: GapStatus;
  scopeNote: string;
}

export interface PhaseDetail {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  code: string;
  title: string;
  subtitle: string;
  status: GapStatus;
  relatedGaps: string[];
  objective: string;
  problem: string;
  workPerformed: string[];
  howItWorked: string;
  whereToVerify: string;
  remainingPending: string;
  before: string;
  after: string;
  result: string;
  evidence: string[];
  safetyNote: string;
}

export interface PendingApproval {
  id: string;
  decision: string;
  owner: string;
  gaps: string;
  status: string;
}

export interface VerificationSignal {
  label: string;
  value: string;
  note: string;
  tone: 'emerald' | 'amber' | 'rose' | 'slate' | 'sky';
}

export interface PgAdminRow {
  gapId: string;
  topic: string;
  whatChanges: string;
  whereToVerify: string;
  visibleIn: 'pgAdmin' | 'Repository' | 'Both';
  detail: string;
}

export interface VerifiedRuleExample {
  id: string;
  label: 'Verified Project Evidence' | 'Illustrative Example';
  gapId: string;
  phase: string;
  title: string;
  before: string;
  after: string;
  existingRecords: string;
  proofRef: string;
}

export interface BeforeAfterCard {
  id: string;
  area: string;
  gapId: string;
  phase: string;
  status: GapStatus;
  deploymentLabel: string;
  simpleBefore: string;
  simpleFix: string;
  simpleAfter: string;
  before: string;
  fix: string;
  after: string;
}

export interface RowCountVerification {
  table: string;
  filter: string;
  preCount: string;
  postCount: string;
  delta: string;
  checkedIn: string;
}

export interface SafetyCategory {
  category: string;
  items: string[];
  touchedLiveDb: string;
  status: 'Verified' | 'Staged';
}

export interface PresentationSlide {
  id: number;
  tag: string;
  title: string;
  durationSec: number;
  bullets: string[];
  highlightMetric?: { label: string; value: string; note: string };
  speakerNotes: string;
}

export const DASHBOARD_META = {
  project: 'Talentra',
  initiative: 'Database Remediation Dashboard (Phases A–E)',
  alignedStandard: 'Talencia Global — Data-Driven Development Lifecycle Playbook',
  auditDate: '2026-12-27',
  dbEngine: 'PostgreSQL 18.7',
  dbSize: '4,875 MB',
  totalDbGaps: 6,
  totalPlatformGaps: 8,
  totalPhases: 5,
  liveMigrationsApplied: ['V001', 'V002', 'V003', 'V004'],
  stagedMigrationsPendingApproval: ['V005', 'V006', 'V007', 'V008'],
  referenceSite: 'https://talentra-pre.netlify.app/',
};

export const DB_METRICS = {
  totalRelations: 282,
  logicalTables: 274,
  childPartitions: 8,
  logicalColumnsPhaseA: 3307,
  logicalColumnsLiveAfterV001: 3312,
  commentedColumns: 0,
  unclassifiedNewColumns: 0,
  estimatedRowsTotal: '22.06M',
  estimatedRowsExactReltuples: '22,061,702',
  customFunctions: 44,
  securityDefinerFunctions: 24,
  userTriggers: 81,
  logicalCheckConstraints: 546,
  excludeConstraints: 15,
  logicalForeignKeys: 853,
  unindexedForeignKeys: 682,
  rlsEnabledTables: '282 / 282 live · 276 / 276 staged',
  forceRlsTables: '0 / 282 live · 276 / 276 staged (V007)',
  rlsPolicies: 764,
  sequencesSynced: '272 / 272',
  privacyTiers: {
    personal: 60,
    confidential: 69,
    internal: 2614,
    public: 586,
  },
  tableUsage: {
    live: 51,
    reference: 134,
    historical: 27,
    planned: 69,
    unused: 0,
  },
  issuesFoundPhaseA: 24,
  issuesFixedLivePhaseB: 14,
  defectsCaughtPhaseC: 2,
  phaseCTests: { passed: 68, total: 70, failed: 2 },
  phaseETests: { passed: 104, total: 104, failed: 0, suites: 8 },
  preExistingRepoDbTests: 0,
};

export const PG_GLOSSARY: Record<string, GlossaryTerm> = {
  RLS: {
    term: 'RLS (Row-Level Security)',
    shortLabel: 'RLS',
    explanation:
      'A PostgreSQL rule attached to a table that decides which exact rows a user is allowed to see or change — even if someone queries the table directly.',
    example: 'An Employer from Org A cannot read Org B’s job applications.',
  },
  'FORCE RLS': {
    term: 'FORCE ROW LEVEL SECURITY',
    shortLabel: 'FORCE RLS',
    explanation:
      'Makes Row-Level Security apply even to the table owner. Right now RLS is enabled on 281/281 tables, while FORCE RLS is off (0/281) and remains a pending hardening review.',
  },
  security_invoker: {
    term: 'security_invoker = true',
    shortLabel: 'security_invoker',
    explanation:
      'A PostgreSQL view setting ensuring the view checks the permissions of the person running the query, not the view creator. Without it, a view can accidentally skip RLS rules.',
  },
  'SECURITY DEFINER': {
    term: 'SECURITY DEFINER',
    shortLabel: 'SECURITY DEFINER',
    explanation:
      'A function that runs with its owner’s elevated permissions. Powerful, so EXECUTE must never be left open to PUBLIC.',
  },
  'PL/pgSQL': {
    term: 'PL/pgSQL Function',
    shortLabel: 'PL/pgSQL',
    explanation:
      'Procedural code stored inside PostgreSQL that validates business workflows (like hiring assignments, refunds, and consultant invitations) right next to the data.',
  },
  Trigger: {
    term: 'Trigger',
    shortLabel: 'Trigger',
    explanation:
      'A rule that PostgreSQL automatically runs before or after an INSERT, UPDATE, or DELETE — for example blocking an illegal status jump before the row saves.',
  },
  'GiST EXCLUDE': {
    term: 'GiST EXCLUDE Constraint',
    shortLabel: 'GiST EXCLUDE',
    explanation:
      'Prevents overlapping date or time ranges for the same person or organisation — like stopping two active seats or double-booked gig assignments at the exact same moment.',
  },
  'SQLSTATE 23514': {
    term: 'SQLSTATE 23514',
    shortLabel: '23514',
    explanation:
      'PostgreSQL’s standard error code meaning a check rule or business-rule guard rejected invalid data before it could be saved.',
  },
  Quarantine: {
    term: 'Import Quarantine Table',
    shortLabel: 'Quarantine',
    explanation:
      'A holding table where bad bulk-import rows (invalid email, missing name, duplicates) are safely parked with error reasons instead of corrupting live tables.',
  },
  'OLTP / OLAP': {
    term: 'OLTP vs OLAP',
    shortLabel: 'OLTP / OLAP',
    explanation:
      'OLTP (public schema) runs live app operations like applying to jobs. OLAP (analytics schema) stores summarized reporting data for dashboards.',
  },
  'Idempotent Migration': {
    term: 'Idempotent Migration',
    shortLabel: 'Idempotent',
    explanation:
      'A versioned SQL script (like V001–V006) that can safely run more than once and produces the exact same database state without breaking or duplicating data.',
  },
  'pg_dump / pg_restore': {
    term: 'pg_dump & pg_restore',
    shortLabel: 'pg_dump/restore',
    explanation:
      'PostgreSQL’s official backup and restore tools. We tested restoring a backup into a separate empty database to verify recovery.',
  },
};

export const DATABASE_GAPS: GapDetail[] = [
  {
    id: 'GAP-01',
    priority: 'P0',
    topic: 'Requirements-to-table traceability',
    title: 'Traceability',
    status: 'Completed',
    deploymentScope: 'Read-Only Verified',
    phases: ['Phase A', 'Phase E'],
    phaseIds: ['A', 'E'],
    isolatedPass: true,
    hasLiveChanges: true,
    hasPendingWork: false,
    simpleProblem: 'Requirements, tables, rules, and tests had no shared IDs — and 29 tables were linked to the wrong requirement.',
    simpleAction: 'Built a single REQ-001 to REQ-020 matrix linking every requirement to its tables, rules, and real test IDs.',
    simpleImpact: 'Every change is easy to trace, broken links are zero, and open business decisions are clearly tracked.',
    originalProblem:
      'Requirements, tables, business rules, and tests existed separately without shared IDs, and 29 tables were initially mis-mapped to REQ-019.',
    whyImportant:
      'Without accurate requirement-to-table-to-test links, schema changes break hidden dependencies and unbuilt features (DPDP DSAR, TPO individual access, quarantine) stay obscured.',
    whatChanged:
      'Generated complete REQ-001..REQ-020 → Table/Column → BR-* → Actual Test ID matrix (traceability_matrix.csv/.md), fixed all 29 mis-mapped REQ-019 tables (bad_req019_count=0; only import_batch & import_quarantine_row remain), and explicitly tracked REQ-011, REQ-017, REQ-018, and REQ-019.',
    howFixWorks:
      'refresh_catalogs_and_traceability.mjs validates every linked Test ID against real SQL/JS test files (113 discovered IDs, 0 missing pre-Step-4) and refreshes both phase-a/table_inventory_281.csv and phase-e/table_inventory_current.csv (284 relations).',
    recordsAffected: 'No existing records were modified. Documentation and catalog metadata only.',
    whereToVerify: {
      visibleIn: 'Both',
      pgAdmin: 'Tables referenced in the matrix are browsable across public and analytics schemas; full V008 COMMENT ON metadata is staged.',
      repository: 'database-remediation/phase-e/traceability_matrix.csv, traceability_matrix.md, table_inventory_current.csv (284 rows), and phase-a/table_inventory_281.csv.',
    },
    evidence: [
      'REQ-001..REQ-020 linked to Table/Column, BR-* IDs, and actual Test IDs (0 broken references)',
      '29 mis-mapped REQ-019 tables corrected (bad_req019_count = 0)',
      'Explicitly tracks REQ-011 (Legal/DPO A3), REQ-017 (Product A4), REQ-018 (Data/ETL A8), and REQ-019 (DB Owner A1)',
    ],
    statusSummary: 'Completed: full REQ-001..REQ-020 → Table/Col → BR → Test ID matrix & all 29 REQ-019 fixes verified (0 bad links). Downstream items REQ-011/017/018/019 are explicitly tracked with owners (A1, A3, A4, A8).',
    remainingWork: [
      'A3 (Legal/DPO): Approve DPDP retention & DSAR DDL for REQ-011',
      'A4 (Product Owner): Decide TPO individual vs aggregate access scope (REQ-017) & EMPLOYER/TPO role codes (ISS-021)',
      'A1 (DB Owner): Apply V005 to activate REQ-019 live on Talentra',
    ],
    scorecardIssue: 'No shared IDs linking requirements, tables, rules, and tests; 29 mis-mapped REQ-019 tables.',
    scorecardSolution: 'Automated REQ→Table/Col→BR→Test ID matrix, 29 REQ-019 fixes (0 bad), and explicit tracking of REQ-011/017/019.',
  },
  {
    id: 'GAP-02',
    priority: 'P0',
    topic: 'Privacy, masking, retention and RLS',
    title: 'Privacy & RLS',
    status: 'Partial',
    deploymentScope: 'V001–V004 Live · V005–V008 Staged',
    phases: ['Phase A', 'Phase B', 'Phase C', 'Phase E'],
    phaseIds: ['A', 'B', 'C', 'E'],
    isolatedPass: true,
    hasLiveChanges: true,
    hasPendingWork: true,
    simpleProblem: 'A masked view could skip access rules, blocked employers saw a contact row, audit logs lacked redaction, and an HMAC key was hardcoded.',
    simpleAction: 'Classified all 3,329 columns, removed the hardcoded secret, applied V002 live, and built V005–V007 masking, redaction, and FORCE RLS.',
    simpleImpact: 'Sensitive user data is masked and blocked from unauthorized access across views, logs, and imports in the verified test database.',
    originalProblem:
      'No column-level privacy register; v_candidate_contact_masked lacked security_invoker; talentra_admin held excess append-only grants; blocked org saw 1 contact row (DEF-C01); audit_log/quarantine lacked JSONB PII masking; registration HMAC secret was hardcoded; FORCE RLS was 0/282.',
    whyImportant:
      'Under India’s DPDP Act 2023, PII must be classified, masked across views/audit logs/quarantine payloads, protected by encrypted keys from secret management, and isolated even under table-owner/RLS misconfiguration.',
    whatChanged:
      'Classified all 3,329 staged logical columns (Personal: 60, Confidential: 69, Internal: 2,614, Public: 586; 0 unclassified). Removed hardcoded HMAC secret via talentra-bone/src/config/cryptoKeys.ts (AES-256-GCM + HMAC-SHA256 + env validation; tsc exit 0). V002 live on Talentra. Staged V005 (SHA-256 + PII-redacted quarantine), V006 (DEF-C01 block RLS & HYG-C01), and V007 (fn_redact_pii_jsonb in fn_write_audit_log, RLS on schema_migrations, FORCE RLS on 276/276 logical tables). Drafted DPDP_RETENTION_ERASURE_DESIGN.md.',
    howFixWorks:
      'security_invoker=true enforces caller RLS; fn_is_blocked_by_user(...) hides contacts from blocked orgs; fn_redact_pii_jsonb recursively replaces 23 sensitive JSONB keys with [REDACTED]; V005 hashes emails via PG18 sha256 and strips cleartext PII before writing import_quarantine_row; FORCE RLS enforces policies on 100% of logical tables.',
    recordsAffected: 'Zero personal records read, modified, or deleted on live Talentra. Live DB runs V001–V004 only; V005–V008 verified in isolated PostgreSQL.',
    whereToVerify: {
      visibleIn: 'Both',
      pgAdmin: 'Live: v_candidate_contact_masked (security_invoker=true) & append-only grants. Isolated/Staged: V005–V007 policies, audit redaction, schema_migrations RLS, FORCE RLS.',
      repository: 'talentra-bone/src/config/cryptoKeys.ts, phase-e/privacy_register_current.csv (3,329 rows), V005–V007, DPDP_RETENTION_ERASURE_DESIGN.md, TC-Q07, TC-G07..G09, TC-G12.',
    },
    evidence: [
      'Hardcoded registration HMAC secret removed (0 hits); npx tsc --noEmit exited 0',
      '3,329 columns classified (0 unclassified): 60 Personal, 69 Confidential, 2,614 Internal, 586 Public',
      'Isolated V005–V007 verified: TC-R16 PASS (0 rows), TC-Q07 PASS (0 cleartext PII), TC-G07 PASS ([REDACTED]), TC-G08 PASS (schema_migrations RLS+FORCE), TC-G09 PASS (276/276 FORCE RLS)',
    ],
    statusSummary: 'Isolated engineering verification: Complete (PASS). Live status: Partial pending A1 (V005–V007 deploy), A3 (Legal DPDP), and A6 (prod env keys).',
    remainingWork: [
      'A1 (DB Owner): Approve and deploy V005, V006, and V007 to live Talentra',
      'A3 (Legal/DPO): Approve DPDP retention periods & dpdp_erasure_request DDL (DPDP_RETENTION_ERASURE_DESIGN.md)',
      'A6 (DevOps/Security): Provision TALENTRA_REG_HMAC_KEY & TALENTRA_REG_ENC_KEY (≥32 chars) in staging/prod',
    ],
    scorecardIssue: 'Hardcoded HMAC secret, unclassified cols, view RLS bypass, DEF-C01 leak, unredacted audit/quarantine JSON, 0 FORCE RLS.',
    scorecardSolution: 'cryptoKeys.ts fix, 3,329-col register, V002 live, V005–V007 verified isolated (FORCE RLS 276/276, JSON redaction, DEF-C01 closed).',
  },
  {
    id: 'GAP-03',
    priority: 'P0',
    topic: 'Automated database testing',
    title: 'Automated Testing',
    status: 'Partial',
    deploymentScope: 'Verified in Isolation · CI Ready',
    phases: ['Phase A', 'Phase C', 'Phase D', 'Phase E'],
    phaseIds: ['A', 'C', 'D', 'E'],
    isolatedPass: true,
    hasLiveChanges: false,
    hasPendingWork: true,
    simpleProblem: 'There were zero automated database tests in the repository, and the CI template had broken paths and Windows-only dependencies.',
    simpleAction: 'Created 8 automated test suites (104 tests), a clean cross-platform setup runner, a 71-table lookup seed, and a fixed GitHub Actions workflow.',
    simpleImpact: 'Teammates can verify database rules, RLS, concurrency, backup, and rollback in one command before shipping changes.',
    originalProblem:
      '0 pre-existing DB test files in cloned repos; TC-DQ06 multi-row bug; hardcoded Windows pg path; broken CI dump paths & missing reference lookup seed; no gig transition concurrency or backup RTO tests.',
    whyImportant:
      'Without repeatable CI-ready automated tests across constraints, RLS, transitions, concurrency, data quality, and recovery, regressions can silently break production integrity.',
    whatChanged:
      'Fixed TC-DQ06 subquery bug, removed hardcoded Windows pg path, added TC-P09/TC-P10 (gig transition concurrency), TC-Q07 (quarantine PII masking), and Suite 08 (TC-G01..G12 + TC-PERF01 2.52ms). Created non-PII 71-table reference_lookups_seed.sql (1,002,906 bytes, includes offer_status, 0 PII tables). Fixed & placed GitHub Actions workflow at .github/workflows/db-quality-gates.yml.',
    howFixWorks:
      'run_phase_de_verification.ps1 / verify_clean_setup.mjs build ephemeral template0 databases, apply V001–V008, run strict drift check, execute all 8 suites (104 tests), run timed pg_dump/pg_restore RTO (2.28s backup / 28.02s restore), roll back R008..R001, re-apply V001..V008 twice, check app-role FORCE RLS compatibility, and drop temp DBs cleanly.',
    recordsAffected: 'Zero live Talentra records touched. All 104 write/race/recovery tests executed strictly on ephemeral isolated databases.',
    whereToVerify: {
      visibleIn: 'Repository',
      pgAdmin: 'Ephemeral test DBs auto-drop cleanly after runs (Remaining DBs: Talentra).',
      repository: '.github/workflows/db-quality-gates.yml, ci/reference_lookups_seed.sql (71 tables), phase-e/run_phase_de_verification.ps1, phase-e/results/phase_de_results.json (104/104 PASS).',
    },
    evidence: [
      '8 suites verified in isolation: 104 / 104 PASS, 0 FAILED (TC-PERF01 = 2.52ms < 100ms)',
      'Timed backup/restore RTO drill: backup=1,569ms, restore=29,897ms; exact golden count match (12|4|2|2|1|8)',
      'Full reverse rollback R008..R001 verified (||0|0|0) + idempotent double re-apply V001..V008 PASS',
    ],
    statusSummary: 'Isolated engineering verification: Complete (104/104 PASS). Live status: Partial pending A7 (commit & enable workflow on GitHub remote).',
    remainingWork: [
      'A7 (DevOps/Repo Owner): Commit & enable .github/workflows/db-quality-gates.yml on GitHub remote (plus large dump/artifact strategy)',
    ],
    scorecardIssue: '0 repo DB tests, TC-DQ06 bug, hardcoded Windows path, broken CI paths, missing lookup seed.',
    scorecardSolution: '104/104 PASS across 8 suites, 71-table non-PII lookup seed, RTO/rollback verified, .github/workflows/db-quality-gates.yml ready.',
  },
  {
    id: 'GAP-05',
    priority: 'P1',
    topic: 'Business rules, functions, triggers and state transitions',
    title: 'Business Rules',
    status: 'Partial',
    deploymentScope: 'V001–V004 Live · V006–V007 Staged',
    phases: ['Phase A', 'Phase B', 'Phase C', 'Phase E'],
    phaseIds: ['A', 'B', 'C', 'E'],
    isolatedPass: true,
    hasLiveChanges: true,
    hasPendingWork: true,
    simpleProblem: '11 database functions checked wrong status codes, and applications, gigs, jobs, and offers allowed invalid status jumps.',
    simpleAction: 'Fixed all 11 functions live (V001–V004) and added status-transition triggers plus lock-safe gig checks in V006–V007.',
    simpleImpact: 'Refunds, outreach blocks, and overlap rules work reliably, and illegal status jumps are rejected automatically in tests.',
    originalProblem:
      '11 PL/pgSQL lookup-code bugs, PUBLIC EXECUTE on partition DDL, missing job_application transition guard (DEF-C02), broken gig_assignment transition logic (inverted is_window_blocking & READ COMMITTED stale join race), and missing offer/job transition triggers.',
    whyImportant:
      'Broken lookup checks and missing transition triggers let invalid status jumps bypass business workflow rules, corrupt overlap blocking, or break refunds and outreach suppression.',
    whatChanged:
      'Applied V001–V004 live on Talentra (11 PL/pgSQL fixes + ISS-014 ACL). Staged V006 (trg_job_application_guard_transition) and V007: fixed fn_transition_gig_assignment_status (lock row FOR UPDATE before reading status code to prevent READ COMMITTED stale join), preserved GiST overlap blocking, and added transition triggers on gig_assignment, application_offer, and job_requirement.',
    howFixWorks:
      'Triggers enforce legal directed edges (e.g., ASSIGNED→IN_PROGRESS→COMPLETED; OPEN↔PAUSED→CLOSED/FILLED; DRAFT→EXTENDED→ACCEPTED/DECLINED) and raise SQLSTATE 23514 on illegal jumps. Locking gig_assignment alone first guarantees race-safe reads under concurrent calls.',
    recordsAffected: 'Zero business rows altered on live Talentra. Live pre-flight audit found 22 existing gig_assignment rows with inverted is_window_blocking flags from the pre-V007 bug (documented for optional repair A2, NOT auto-modified).',
    whereToVerify: {
      visibleIn: 'Both',
      pgAdmin: 'Live: V001–V004 functions & ACLs. Isolated/Staged: V006 & V007 transition triggers.',
      repository: 'V001–V004, V006–V007, MIGRATION_PREFLIGHT_SAFETY.md, TC-P09/P10, TC-G01..G06, TC-G11.',
    },
    evidence: [
      '11/11 PL/pgSQL bugs + ISS-014 fixed live on Talentra (V001–V004, 0 row delta)',
      'Isolated V006+V007 verified: TC-G01..G06, TC-G11, TC-S16, TC-P09 & TC-P10 all PASS (100% concurrency race safe)',
      'Live read-only pre-flight verified 0 NULL statuses, compatible offer/job/gig codes, and flagged 22 inverted gig rows',
    ],
    statusSummary: 'Isolated engineering verification: Complete (PASS). Live status: Partial pending A1 (V006/V007 deploy), A2 (22-row optional repair), and A4 (EMPLOYER/TPO codes).',
    remainingWork: [
      'A1 (DB Owner): Approve and deploy V006 & V007 to live Talentra',
      'A2 (DB Owner/Product): Decide whether to run optional 22-row gig_assignment.is_window_blocking normalization',
      'A4 (Product Owner): Decide dedicated EMPLOYER & TPO codes in access_role (ISS-021)',
    ],
    scorecardIssue: '11 PL/pgSQL bugs, PUBLIC DDL, DEF-C02 jump, broken gig transitions/overlap flags, missing offer/job guards.',
    scorecardSolution: 'V001–V004 live; V006+V007 verified isolated with lock-safe gig/app/offer/job guards & concurrency tests.',
  },
  {
    id: 'GAP-06',
    priority: 'P1',
    topic: 'Table inventory and workflow coverage',
    title: 'Table Audit',
    status: 'Completed',
    deploymentScope: 'Read-Only Verified',
    phases: ['Phase A', 'Phase E'],
    phaseIds: ['A', 'E'],
    isolatedPass: true,
    hasLiveChanges: true,
    hasPendingWork: false,
    simpleProblem: 'No up-to-date audit showed which tables were actively used, reference lookups, historical logs, or planned for later.',
    simpleAction: 'Audited all 284 cataloged relations read-only, added owners and dispositions, fixed REQ-019 links, and measured top table sizes.',
    simpleImpact: 'The team has a clear map of what is live vs. planned before making indexing, partitioning, or cleanup decisions.',
    originalProblem:
      'Original 281-table inventory predated schema_migrations and V005 quarantine tables, contained 29 mis-mapped REQ-019 rows, and lacked ownership/disposition decisions and measured pg_stat_user_tables workload evidence.',
    whyImportant:
      'Accurate inventory and measured index/partition evidence prevent premature deletions and ensure storage/indexing investments target the largest active tables.',
    whatChanged:
      'Refreshed table_inventory_current.csv (284 relations: live 282 + staged V005 import_batch/import_quarantine_row), corrected all 29 REQ-019 mappings (0 bad) in both Phase A and Phase E CSVs, added owner_domain and disposition columns, and documented measured live table sizes/scan stats in TABLE_AUDIT_INDEX_PARTITION_PLAN.md.',
    howFixWorks:
      'Catalog queries combine pg_class/pg_stat_user_tables sizes and idx_scan stats (largest: application_status_history 1,355 MB, job_application 1,167 MB, agg_hiring_funnel_daily 654 MB, candidate_profile 506 MB) with API usage cross-references and ownership assignments.',
    recordsAffected: 'No tables or rows modified or deleted. 100% read-only audit against live Talentra.',
    whereToVerify: {
      visibleIn: 'Both',
      pgAdmin: 'pgAdmin → Talentra → Schemas (282 live relations: public + analytics).',
      repository: 'phase-e/table_inventory_current.csv (284 rows), phase-a/table_inventory_281.csv, and phase-e/TABLE_AUDIT_INDEX_PARTITION_PLAN.md.',
    },
    evidence: [
      '284 relations cataloged with owner_domain, disposition, and corrected REQ mappings (bad_req019_count = 0)',
      'Measured live pg_stat_user_tables workload documented for top largest tables (ISS-018/019)',
      'DISC-10 sequence mismatch refuted locally (0 / 272 out of sync)',
    ],
    statusSummary: 'Completed: refreshed 284-relation catalog, owner_domain/disposition tags, 0 bad REQ-019 links & measured pg_stat_user_tables workload plan verified read-only. Future roadmap sign-off (A5) tracked as follow-up.',
    remainingWork: [
      'A5 (Product / Architecture): Sign off disposition of 69 Planned tables and schedule top-FK indexing (ISS-018) & partitioning (ISS-019)',
    ],
    scorecardIssue: 'Inventory missing migration/ingestion tables, 29 bad REQ-019 links, no ownership/workload plan.',
    scorecardSolution: 'Refreshed 284-row inventory (0 bad REQ-019), owner_domain/disposition, and measured TABLE_AUDIT_INDEX_PARTITION_PLAN.md.',
  },
  {
    id: 'GAP-07',
    priority: 'P2',
    topic: 'Data dictionary, golden dataset and import validation',
    title: 'Data Validation',
    status: 'Partial',
    deploymentScope: 'V005 & V008 Staged in Isolation',
    phases: ['Phase A', 'Phase D', 'Phase E'],
    phaseIds: ['A', 'D', 'E'],
    isolatedPass: true,
    hasLiveChanges: false,
    hasPendingWork: true,
    simpleProblem: 'Zero live columns had descriptions, no drift checker or golden dataset existed, and bad bulk imports had no quarantine table.',
    simpleAction: 'Generated 100% column comments (V008), strict zero-drift checking, expanded synthetic data, PII-masked quarantine (V005), and OLAP recon.',
    simpleImpact: 'Bad imports stay isolated from live tables, schema changes are caught early, and warehouse drift is surfaced automatically.',
    originalProblem:
      '0 / 3,312 live columns had COMMENT ON descriptions; 5 schema_migrations columns were unclassified; golden dataset lacked key edge cases; quarantine stored cleartext PII; no automated OLTP↔OLAP reconciliation checker existed.',
    whyImportant:
      'Strict zero-drift validation, complete column comments, PII-masked import quarantine, and automated warehouse reconciliation protect reporting trust and onboarding speed.',
    whatChanged:
      'Generated V008 (+ R008 rollback) adding 100% COMMENT ON coverage (276/276 tables, 3,329/3,329 columns). Updated export/drift scripts with cross-platform PSQL_BIN and strict mode (--require-comments --require-classified) passing ZERO_DRIFT. Expanded golden_dataset.sql (10 roles, depth-3 hierarchy, licence boundary, blocks, gigs + negative adjustment, application_offer, DPDP anon user). Updated V005 to hash+mask PII in quarantine payloads. Built read-only check_oltp_olap_reconciliation.mjs.',
    howFixWorks:
      'check_dictionary_drift.mjs enforces exact structural, comment (100%), and privacy classification (0 unclassified) parity. check_oltp_olap_reconciliation.mjs compares live OLTP vs OLAP counts and ETL watermarks read-only (flagging all 5 current warehouse drifts and 4/4 NULL watermarks without touching data).',
    recordsAffected: 'Zero live Talentra rows modified. V005, V008, and golden_dataset.sql verified strictly in isolation.',
    whereToVerify: {
      visibleIn: 'Both',
      pgAdmin: 'Live Talentra still has 0 COMMENT ON and no V005 tables until A1 is approved. Isolated V001–V008 DB verified 100% commented.',
      repository: 'V008__data_dictionary_comments.sql, data-dictionary.json, check_dictionary_drift.mjs, golden_dataset.sql, check_oltp_olap_reconciliation.mjs, oltp_olap_reconciliation.json.',
    },
    evidence: [
      'Strict drift check (--require-comments --require-classified): ZERO_DRIFT (276 tables, 3,329 cols, 100% comments, 0 unclassified)',
      'Expanded golden dataset + Suites 06 (12/12 PASS), 07 (7/7 PASS incl. TC-Q07 PII mask), and TC-G10 (0 missing comments)',
      'Automated read-only OLTP↔OLAP checker detected 5 real warehouse drifts & 4/4 NULL ETL watermarks (ISS-022)',
    ],
    statusSummary: 'Isolated engineering verification: Complete (PASS). Live status: Partial pending A1 (V005 & V008 deploy) and A8 (ETL/OLAP backfill & DISC-05 archive).',
    remainingWork: [
      'A1 (DB Owner): Approve and deploy V005 & V008 to live Talentra',
      'A8 (Data/ETL Owner): Repair live ETL watermarks & backfill agg_hiring_funnel_daily.jobs_opened_cnt (3 vs 127,089, ISS-022) + locate Phase 5 Master CSV (DISC-05)',
    ],
    scorecardIssue: '0 comments, 5 unclassified cols, incomplete golden seed, cleartext quarantine PII, no OLTP↔OLAP check.',
    scorecardSolution: 'V008 100% comments, strict ZERO_DRIFT, expanded golden seed, PII-masked V005 (7/7), automated OLTP↔OLAP recon checker.',
  },
];

/**
 * Editable list for the 2 non-database gaps owned by other teammates.
 * Update the `owner` fields once you have their names!
 */
export const TEAM_OTHER_GAPS: TeamOtherGap[] = [
  {
    id: 'GAP-04',
    priority: 'P1',
    topic: 'Standard Interactive API Contract (OpenAPI 3.1)',
    owner: 'Teammate — Name TBD',
    status: 'Pending',
    scopeNote: 'Outside database-remediation scope. Being handled by another team member (names to be added shortly).',
  },
  {
    id: 'GAP-08',
    priority: 'P2',
    topic: 'ADRs, KPI Goal Tree, AI Review Log & Live Health Monitoring',
    owner: 'Teammate — Name TBD',
    status: 'Pending',
    scopeNote: 'Outside database-remediation scope. Being handled by another team member (names to be added shortly).',
  },
];

export const REMEDIATION_PHASES: PhaseDetail[] = [
  {
    id: 'A',
    code: 'Phase A',
    title: 'Database Audit',
    subtitle: 'Read-only forensic inspection of live PostgreSQL 18.7',
    status: 'Completed',
    relatedGaps: ['GAP-01', 'GAP-02', 'GAP-05', 'GAP-06', 'GAP-07'],
    objective:
      'Inspect every table, column, function, trigger, view, RLS policy, sequence, and lookup table in live Talentra without changing a single byte — turning assumptions into verified evidence.',
    problem:
      'Teams had unverified assumptions about table counts, PL/pgSQL lookup bugs, privacy classifications, and dictionary drift — with no single baseline report.',
    workPerformed: [
      'Enforced SET default_transaction_read_only = on for every catalog query on Talentra (4,875 MB).',
      'Cataloged 281 relations (273 logical tables + 8 partitions), 3,307 logical columns, 44 custom fn_* functions, 77 triggers, 764 RLS policies, and 272 sequences.',
      'Classified all 3,307 columns into 4 privacy tiers (Personal, Confidential, Internal, Public) without reading personal values.',
      'Verified all 8 previously reported PL/pgSQL lookup mismatches and uncovered 3 additional breaking bugs + 1 minor superset drift (24 total confirmed issues: ISS-001..ISS-024).',
      'Built initial REQ-001..REQ-020 traceability matrix and cross-checked 19 backend API files against the 281-table inventory.',
    ],
    howItWorked:
      'Read-only catalog queries against pg_class, pg_attribute, pg_proc, pg_policy, and information_schema inspected structure and code without reading personal rows.',
    whereToVerify:
      'In the repository under database-remediation/phase-a/ (audit PDF/MD, table inventory CSV, privacy register CSV). Refreshed in Phase E to 284 relations and 3,329 columns.',
    remainingPending:
      'External Phase 5 Master CSV archive (DISC-05) was not in this workspace and remains tracked under A8 (Data / ETL Owner).',
    before: 'Unverified claims about table counts, bug counts, privacy coverage, and missing documentation across the database.',
    after: 'Verified catalog inventory, 3,307-column privacy register, 24-issue register, 281-table classification, and prioritized Phase B plan.',
    result: 'Completed 100% read-only. Disproved DISC-10 (0/272 sequences out of sync). Marked DISC-05 as Unverified locally (missing external CSV).',
    evidence: [
      'database-remediation/phase-a/PHASE-A-DATABASE-AUDIT.md',
      'database-remediation/phase-a/PHASE-A-DATABASE-AUDIT.pdf',
      'database-remediation/phase-a/table_inventory_281.csv',
      'database-remediation/phase-a/privacy_register_columns.csv',
      'database-remediation/phase-a/data_dictionary_drift_baseline.csv',
    ],
    safetyNote: 'Zero writes, zero DDL changes, zero personal values exported. Every query ran inside a read-only transaction.',
  },
  {
    id: 'B',
    code: 'Phase B',
    title: 'Database Fixes',
    subtitle: 'Versioned non-destructive SQL migrations V001–V004',
    status: 'Completed',
    relatedGaps: ['GAP-02', 'GAP-05'],
    objective:
      'Fix confirmed Phase A privacy view defects, excessive grants, and PL/pgSQL lookup-code mismatches using versioned, reversible SQL migrations tested in isolation before touching Talentra.',
    problem:
      'The masked contact view lacked security_invoker (risking RLS bypass), partition DDL was open to PUBLIC, talentra_admin could delete immutable logs, and 11 PL/pgSQL functions mismatched live lookup codes.',
    workPerformed: [
      'V001: Created public.schema_migrations and consolidated pre-Phase-A hotfix functions/grants into version control.',
      'V002: Set security_invoker=true on v_candidate_contact_masked (ISS-013), revoked PUBLIC EXECUTE on fn_ensure_monthly_partitions (ISS-014), and revoked excess DELETE/UPDATE grants on append-only tables from talentra_admin (ISS-016).',
      'V003: Fixed all 8 reported PL/pgSQL lookup-code mismatches (ISS-001..ISS-008) including payment immutability and outreach block suppression.',
      'V004: Fixed 3 additional confirmed PL/pgSQL bugs (ISS-009..ISS-011) preserving full talentra-bone API compatibility.',
      'Tested Forward (13/13 PASS), full Rollback (R004→R001), and Idempotent Re-Apply ×2 (13/13 PASS) on isolated DB talentra_phase_b_test before applying to Talentra.',
    ],
    howItWorked:
      'CREATE OR REPLACE FUNCTION, ALTER VIEW, and REVOKE/GRANT updated only database rules and metadata. No business rows were rewritten, deleted, or truncated.',
    whereToVerify:
      'Live in pgAdmin 4 → public.schema_migrations (V001–V004), Views → v_candidate_contact_masked (reloptions = {security_invoker=true}), and Functions/Grants; scripts in phase-b/migrations/.',
    remainingPending:
      'Nothing pending for V001–V004 (all applied live with 0 row delta). Follow-on hardening moved into staged migrations V005–V008 (pending approval A1).',
    before: 'Masked contact view risked RLS bypass; partition DDL open to PUBLIC; 11 PL/pgSQL functions mismatched live lookup codes; no migration tracking table.',
    after: 'V001–V004 applied live on Talentra with tracked history; 11 functions, 1 view option, and append-only grants hardened; backend TypeScript build exited 0.',
    result: '14 confirmed issues remediated live on Talentra with 13/13 isolated test assertions passing across forward, rollback, and re-apply cycles.',
    evidence: [
      'database-remediation/phase-b/migrations/V001–V004',
      'database-remediation/phase-b/rollback/R001–R004',
      'database-remediation/phase-b/tests/verify_phase_b_isolated.sql',
      'database-remediation/phase-b/PHASE-B-DATABASE-FIXES.md',
    ],
    safetyNote: 'Zero data loss verified: exact COUNT(*) matched identically before and after apply on all 8 audited tables (candidates, jobs, applications, history, orgs, audit_log, wallet_ledger, payment_order).',
  },
  {
    id: 'C',
    code: 'Phase C',
    title: 'Automated Testing',
    subtitle: 'One-command test runner & 5 modular suites (70 tests)',
    status: 'Completed',
    relatedGaps: ['GAP-03', 'GAP-05'],
    objective:
      'Replace unverified manual testing with repeatable, in-repository automated database tests covering constraints, tenant isolation, state transitions, Phase B regressions, and concurrency.',
    problem:
      'External notes claimed 130 DB tests existed, but a full repo scan found 0 automated PostgreSQL test files — leaving rules, RLS, and race conditions unverified.',
    workPerformed: [
      'Scanned all workspace repos and confirmed 0 pre-existing DB test files (external “130 tests” not present in checkout).',
      'Built run_db_tests.ps1 + 5 suites (70 tests): Constraints/GiST EXCLUDE (16), RLS & Tenant Isolation (16), State Transitions (16), Phase B Regressions (14), and Parallel Concurrency Races (8).',
      'Executed against isolated database talentra_phase_c_test using synthetic @example.test records.',
      'Reported every real failure honestly: caught DEF-C01 (TC-R16 blocked-org contact view leak) and DEF-C02 (TC-S16 direct APPLIED → HIRED jump) plus HYG-C01.',
    ],
    howItWorked:
      'Tests spin up a disposable empty database, load synthetic @example.test records, fire real SQL and parallel Node pg connections to test races, record PASS/FAIL results, and auto-drop the temp DB.',
    whereToVerify:
      'In the repository under database-remediation/phase-c/tests/ (01–05) and phase-c/results/phase_c_test_results.json. Expanded to 8 suites / 104 tests in Phase E.',
    remainingPending:
      'GitHub Actions workflow (.github/workflows/db-quality-gates.yml) is ready locally but remote CI has not run yet (A7 — workspace root has no .git remote).',
    before: '0 executable database tests in the repository; no automated proof against cross-tenant leaks or double-booking races.',
    after: '70 repeatable automated tests runnable with one PowerShell command and exporting JSON/CSV reports.',
    result: '68 / 70 PASS (97.1%) on Phase C baseline — 2 genuine defects caught and queued directly into Phase E (V006).',
    evidence: [
      'database-remediation/phase-c/run_db_tests.ps1',
      'database-remediation/phase-c/tests/01–05',
      'database-remediation/phase-c/results/phase_c_test_results.json',
      'database-remediation/phase-c/PHASE-C-DATABASE-TESTING.md',
    ],
    safetyNote: 'Zero writes on Talentra. Ephemeral database talentra_phase_c_test was automatically dropped at the end of the test run.',
  },
  {
    id: 'D',
    code: 'Phase D',
    title: 'Data Validation',
    subtitle: 'Dictionary drift check, golden dataset & import quarantine',
    status: 'Partial',
    relatedGaps: ['GAP-07', 'GAP-03'],
    objective:
      'Prevent schema documentation drift, establish a tiny zero-PII golden dataset, test 6 data-quality dimensions, and build safe quarantine handling for bulk imports.',
    problem:
      '0 / 3,312 live columns had database COMMENT ON descriptions, no automatic drift checker existed, there was no small deterministic golden test dataset, and bad bulk imports had no quarantine table.',
    workPerformed: [
      'Created read-only export_data_dictionary.mjs → data-dictionary.json (274 logical tables, 3,312 logical cols; later expanded to 276 / 3,329 with V008 100% comments).',
      'Built check_dictionary_drift.mjs confirming ZERO_DRIFT in strict mode (--require-comments --require-classified) in isolation.',
      'Authored golden_dataset.sql (expanded synthetic @example.test dataset with built-in abort guardrail if user_account > 500).',
      'Authored V005 (+ R005 rollback): import_batch, import_quarantine_row (SHA-256 + PII-redacted payload), and fn_safe_import_candidates(TEXT, JSONB) with PUBLIC EXECUTE revoked.',
      'Added Suite 6 (12 data-quality tests across 6 dimensions, TC-DQ06 fixed) and Suite 7 (7 quarantine tests including TC-Q07 PII masking).',
    ],
    howItWorked:
      'Strict drift checks compare live PostgreSQL catalogs against data-dictionary.json and fail on missing comments or unclassified columns. V005 masks/hashes PII before parking rejected rows in import_quarantine_row.',
    whereToVerify:
      'In database-remediation/phase-d/ (exporter, drift checker, golden seed, V005, Suites 06–07) and phase-e/results/oltp_olap_reconciliation.json. Not yet deployed to live Talentra.',
    remainingPending:
      'A1 (DB Owner): Approve deploying V005 & V008 live. A8 (Data/ETL Owner): Backfill 5 live OLTP↔OLAP warehouse drifts & 4 NULL ETL watermarks (ISS-022).',
    before: 'No automated dictionary drift detection, no deterministic small test dataset, and 0 bulk-import quarantine tables.',
    after: 'Automated drift check passes (0 drift); golden dataset, 12 DQ checks, and V005 quarantine verified in isolation.',
    result: '12 / 12 DQ tests PASS and 6 / 6 quarantine tests PASS. Kept Partial because V005 awaits approval for Talentra and COMMENT ON metadata is still 0/3,312.',
    evidence: [
      'database-remediation/phase-d/export_data_dictionary.mjs',
      'database-remediation/phase-d/check_dictionary_drift.mjs',
      'database-remediation/phase-d/data-dictionary.json',
      'database-remediation/phase-d/golden_dataset.sql',
      'database-remediation/phase-d/migrations/V005__import_quarantine_and_safe_ingestion.sql',
      'database-remediation/phase-d/tests/06 & 07',
    ],
    safetyNote: 'Read-only export on Talentra only. V005 and golden_dataset.sql ran exclusively inside isolated test databases.',
  },
  {
    id: 'E',
    code: 'Phase E',
    title: 'Final Verification',
    subtitle: 'Full V005–V008 remediation, 104/104 tests, RTO drill & CI ready',
    status: 'Partial',
    relatedGaps: ['GAP-01', 'GAP-02', 'GAP-03', 'GAP-05', 'GAP-06', 'GAP-07'],
    objective:
      'Complete all remaining engineering remediations across the 6 gaps (cryptoKeys.ts, V005–V008, catalogs, strict drift, 104 tests, RTO, reconciliation, CI) on isolated PostgreSQL while keeping live Talentra read-only pending approvals A1–A8.',
    problem:
      'Remaining blockers from earlier verification: hardcoded HMAC secret, 29 mis-mapped REQ-019 tables, broken gig transitions & stale lock join, unredacted audit/quarantine JSON, 0 comments, broken CI paths, and Windows-only scripts.',
    workPerformed: [
      'Removed hardcoded HMAC secret via talentra-bone/src/config/cryptoKeys.ts (AES-256-GCM + HMAC-SHA256; tsc exit 0).',
      'Finalized V005 (SHA-256 + PII-redacted quarantine), V006 (DEF-C01/HYG-C01/DEF-C02), V007 (lock-safe gig/offer/job guards, audit PII redaction, schema_migrations RLS, FORCE RLS 276/276), and V008 (100% COMMENT ON).',
      'Refreshed 284-table inventory (fixed 29 REQ-019 mis-mappings), 3,329-col privacy register, and REQ→Table/Col→BR→Test ID traceability matrix.',
      'Ran verify_clean_setup.mjs (no dumps (1) / no live DB needed): strict ZERO_DRIFT check, 104/104 tests PASS (8 suites; TC-PERF01=2.52ms), talentra_app FORCE RLS check OK, backup=2.28s / restore RTO=28.02s, rollback R008→R001 & double re-apply V001→V008.',
      'Packaged self-contained baseline DDL + 71-table non-PII lookup seed + lockfile + TEAM-SETUP-GUIDE.md + fixed .github/workflows/db-quality-gates.yml.',
    ],
    howItWorked:
      'verify_clean_setup.mjs creates brand-new temporary template0 databases on any OS, stages SQL into ASCII os.tmpdir(), runs every migration/test/recovery drill, checks app-role compatibility under FORCE RLS, and drops the temp DBs cleanly.',
    whereToVerify:
      'In database-remediation/phase-e/ (PHASE-E-FINAL-VERIFICATION.md, APPROVALS_AND_DECISIONS_REQUIRED.md, results/clean_setup_verification.json, results/oltp_olap_reconciliation.json) and TEAM-SETUP-GUIDE.md.',
    remainingPending:
      'Live deployment approvals A1–A8 (DB Owner, Legal/DPO, Product, Architecture, DevOps, Data/ETL), GitHub remote CI run (A7), and Linux/macOS laptop testing (not yet executed locally).',
    before: '0/6 live PASS; hardcoded secret, 29 bad REQ-019 links, 0 comments, broken gig transitions, TC-DQ06 bug, broken CI paths.',
    after: '6/6 isolated engineering remediations verified (104/104 PASS, strict ZERO_DRIFT, RTO & rollback verified); live Talentra preserved untouched (V001–V004).',
    result: '104/104 automated checks PASS in isolation. Scorecard: 2/6 Completed (GAP-01, GAP-06) · 4/6 Partial pending approvals A1–A8 (6/6 engineering PASS in isolation).',
    evidence: [
      'database-remediation/phase-e/migrations/V006–V008 & rollback/R006–R008',
      'database-remediation/phase-e/PHASE-E-FINAL-VERIFICATION.md & APPROVALS_AND_DECISIONS_REQUIRED.md',
      'database-remediation/phase-e/results/phase_de_results.json (104/104 PASS) & oltp_olap_reconciliation.json',
      '.github/workflows/db-quality-gates.yml & ci/reference_lookups_seed.sql (71 tables)',
    ],
    safetyNote: 'Live Talentra verified untouched read-only (V001–V004 only; 0 delta across all 8 core tables). All ephemeral test DBs dropped cleanly.',
  },
];

export const PENDING_APPROVALS: PendingApproval[] = [
  {
    id: 'A1',
    decision: 'Approve applying V005 (quarantine), V006 (block RLS + job_application guard), V007 (gig/offer/job guards, audit PII redaction, FORCE RLS), and V008 (100% comments) to live Talentra after backup.',
    owner: 'DB Owner / Tech Lead',
    gaps: 'GAP-02, GAP-05, GAP-07',
    status: 'Awaiting live approval',
  },
  {
    id: 'A2',
    decision: 'Decide whether to run the optional 22-row gig_assignment.is_window_blocking flag cleanup after V007.',
    owner: 'DB Owner / Product',
    gaps: 'GAP-05',
    status: 'Preview documented (not run)',
  },
  {
    id: 'A3',
    decision: 'Approve DPDP Act 2023 retention periods, lawful basis for DOB/gender, and dpdp_erasure_request DDL (ISS-017).',
    owner: 'Legal / DPO',
    gaps: 'GAP-02, GAP-01 (REQ-011)',
    status: 'Design complete',
  },
  {
    id: 'A4',
    decision: 'Decide dedicated EMPLOYER & TPO codes in public.access_role (ISS-021) and TPO individual vs aggregate access (REQ-017).',
    owner: 'Product Owner',
    gaps: 'GAP-01, GAP-05',
    status: 'Decision pending',
  },
  {
    id: 'A5',
    decision: 'Sign off disposition of 69 Planned tables and schedule top-FK indexing (ISS-018) & partitioning (ISS-019) roadmap.',
    owner: 'Product / Architecture',
    gaps: 'GAP-06',
    status: 'Measured plan ready',
  },
  {
    id: 'A6',
    decision: 'Provision TALENTRA_REG_HMAC_KEY & TALENTRA_REG_ENC_KEY (≥32 chars) in staging/production secret manager.',
    owner: 'DevOps / Security',
    gaps: 'GAP-02',
    status: 'Code fix done; env needed',
  },
  {
    id: 'A7',
    decision: 'Commit & enable .github/workflows/db-quality-gates.yml on a GitHub remote repository (root folder currently has no .git).',
    owner: 'DevOps / Repo Owner',
    gaps: 'GAP-03',
    status: 'Workflow fixed locally',
  },
  {
    id: 'A8',
    decision: 'Repair live ETL watermarks, backfill agg_hiring_funnel_daily.jobs_opened_cnt (3 vs 127,089, ISS-022), and locate Phase 5 Master CSV (DISC-05).',
    owner: 'Data / ETL Owner',
    gaps: 'GAP-07',
    status: 'Drift flagged read-only',
  },
];

export const LATEST_VERIFICATION_SIGNALS: VerificationSignal[] = [
  { label: 'Isolated Engineering Verification', value: '6 / 6 PASS', note: 'All 6 DB gaps verified in isolation', tone: 'emerald' },
  { label: 'Automated Tests', value: '104 / 104 PASS', note: '8 test suites · TC-PERF01 = 2.52ms', tone: 'emerald' },
  { label: 'Strict Dictionary Drift', value: 'ZERO_DRIFT', note: '276 tables · 3,329 cols · 100% commented (isolation)', tone: 'emerald' },
  { label: 'Live Database (Talentra)', value: 'V001–V004 Live', note: '0 delta · V005–V008 staged pending A1', tone: 'amber' },
  { label: 'Backup & Restore (Isolation)', value: 'PASS', note: '2.28s dump · 28.02s restore RTO · exact parity', tone: 'emerald' },
  { label: 'Rollback & Re-Apply ×2', value: 'PASS', note: 'R008→R001 clean · V001→V008 idempotent', tone: 'emerald' },
  { label: 'Windows Clean Install', value: 'PASS', note: 'Windows 11 · PG 18.7 · Node v24.14.1', tone: 'emerald' },
  { label: 'Linux / macOS Testing', value: 'Untested', note: 'No WSL/Docker on verification laptop', tone: 'slate' },
  { label: 'GitHub Actions Remote CI', value: 'Pending', note: 'Fixed locally; no root .git remote (A7)', tone: 'amber' },
  { label: 'Live Analytics Reconciliation', value: 'DRIFT DETECTED', note: '5 OLTP↔OLAP drifts · 4/4 NULL watermarks (A8)', tone: 'rose' },
];

export const PGADMIN_COMPARISON: PgAdminRow[] = [
  {
    gapId: 'GAP-01',
    topic: 'Traceability',
    whatChanges: 'REQ→Table/Col→BR→Test ID matrix & 29 fixed REQ-019 links',
    whereToVerify: 'Documentation & catalog CSVs',
    visibleIn: 'Repository',
    detail: 'Stored in phase-e/traceability_matrix.md/.csv and table_inventory_current.csv (284 rows). Referenced tables are browsable in pgAdmin.',
  },
  {
    gapId: 'GAP-02',
    topic: 'Privacy & RLS',
    whatChanges: 'View security, append-only grants, PII redaction, FORCE RLS & cryptoKeys.ts',
    whereToVerify: 'Views, RLS policies, grants & API config',
    visibleIn: 'Both',
    detail: 'V002 view option (security_invoker=true) & grants are live in pgAdmin. V005–V007 policies, audit redaction & FORCE RLS (276/276) are staged pending A1.',
  },
  {
    gapId: 'GAP-03',
    topic: 'Automated Testing',
    whatChanges: '8 automated suites (104 tests), clean-install runner & CI workflow',
    whereToVerify: 'Repository scripts, lockfile & CI YAML',
    visibleIn: 'Repository',
    detail: 'Portable Node runner (verify_clean_setup.mjs), 71-table lookup seed, TEAM-SETUP-GUIDE.md & .github/workflows/db-quality-gates.yml live in the repo.',
  },
  {
    gapId: 'GAP-05',
    topic: 'Business Rules',
    whatChanges: '11 PL/pgSQL fixes, lock-safe gig transitions & offer/job/app triggers',
    whereToVerify: 'Functions, triggers and constraints',
    visibleIn: 'Both',
    detail: 'V001–V004 functions & ACLs are live in pgAdmin → public → Functions. V006–V007 state-machine triggers are staged pending A1.',
  },
  {
    gapId: 'GAP-06',
    topic: 'Table Inventory',
    whatChanges: '284-row catalog with owner_domain, disposition & measured workload',
    whereToVerify: 'Schema metadata and audit reports',
    visibleIn: 'Both',
    detail: 'Verify 282 live relations in pgAdmin; inspect Live/Reference/Historical/Planned, ownership & index plan in TABLE_AUDIT_INDEX_PARTITION_PLAN.md.',
  },
  {
    gapId: 'GAP-07',
    topic: 'Data Dictionary & Validation',
    whatChanges: 'V008 100% comments, strict ZERO_DRIFT, golden seed, quarantine & recon',
    whereToVerify: 'Scripts, metadata and isolated DB',
    visibleIn: 'Both',
    detail: 'Strict drift checker, golden_dataset.sql & recon JSON live in repo. V005 quarantine & V008 comments are verified in isolation, NOT yet live.',
  },
];

export const VERIFIED_RULE_EXAMPLES: VerifiedRuleExample[] = [
  {
    id: 'EX-01',
    label: 'Verified Project Evidence',
    gapId: 'GAP-05',
    phase: 'Phase C → E (V006–V007)',
    title: 'Blocking Illegal Status Jumps (Applications & Gigs)',
    before: 'job_application allowed direct APPLIED → HIRED (TC-S16), and gig_assignment lacked a transition guard and inverted overlap blocking flags.',
    after: 'V006 & V007 triggers block illegal jumps (SQLSTATE 23514), lock gig_assignment before reading status code, and preserve overlap protection.',
    existingRecords: 'Existing rows remain unchanged — triggers guard future updates only (V006–V007 await approval A1 to deploy live).',
    proofRef: 'clean_setup_verification.json → TC-S16, TC-G01..G06, TC-P09/P10: PASS',
  },
  {
    id: 'EX-02',
    label: 'Verified Project Evidence',
    gapId: 'GAP-02',
    phase: 'Phase A → B (V002)',
    title: 'Closing the Masked Contact View RLS Bypass',
    before: 'public.v_candidate_contact_masked had no security_invoker option, so it could execute with view-owner rights instead of the caller’s RLS rules.',
    after: 'ALTER VIEW ... SET (security_invoker = true) forces PostgreSQL to enforce the caller’s RLS rules on candidate_contact. Live on Talentra today.',
    existingRecords: 'All 1,000,016 active candidate profiles and contact rows stayed untouched (0 delta).',
    proofRef: 'phase-b/PHASE-B-DATABASE-FIXES.md → T-01 / T-01b PASS',
  },
  {
    id: 'EX-03',
    label: 'Verified Project Evidence',
    gapId: 'GAP-02',
    phase: 'Phase C → E (V005–V007)',
    title: 'Hiding Blocked Contacts & Redacting Sensitive JSONB',
    before: 'Blocked employers still saw 1 contact row (DEF-C01 / TC-R16 FAIL), and audit_log / quarantine payloads had no automated PII redaction.',
    after: 'V006 returns 0 rows to blocked orgs (TC-R16/G12), V005 hashes/masks quarantine PII (TC-Q07), and V007 redacts 23 JSONB keys to [REDACTED] (TC-G07).',
    existingRecords: 'Existing rows remain untouched; V005–V007 verified in isolation pending approval A1.',
    proofRef: 'clean_setup_verification.json → TC-R16, TC-Q07, TC-G07, TC-G12: PASS',
  },
];

export const BEFORE_AFTER_CARDS: BeforeAfterCard[] = [
  {
    id: 'BA-PRIVACY',
    area: 'Privacy & Access',
    gapId: 'GAP-02',
    phase: 'Phases A, B & E',
    status: 'Partial',
    deploymentLabel: 'V002 Live · V005–V007 Staged',
    simpleBefore: 'Blocked employers could read a contact row, sensitive logs lacked redaction, and an HMAC key was hardcoded.',
    simpleFix: 'Removed the hardcoded secret, hardened the view live (V002), and added block RLS, redaction, and FORCE RLS (V005–V007).',
    simpleAfter: 'Blocked callers receive 0 rows and sensitive JSON keys become [REDACTED] in the verified test environment.',
    before: 'Hardcoded HMAC secret; unclassified cols; view lacked security_invoker; blocked org leaked 1 row; audit/quarantine JSON unredacted; 0 FORCE RLS.',
    fix: 'cryptoKeys.ts (AES-256-GCM + HMAC); 3,329-col register; V002 live; V005 PII mask; V006 block RLS; V007 audit redaction & FORCE RLS 276/276.',
    after: '100% isolated controls PASS (TC-R16/Q07/G07–G09/G12). Pending live approval A1, Legal DPDP A3, and prod secret keys A6.',
  },
  {
    id: 'BA-RULES',
    area: 'Business Rules',
    gapId: 'GAP-05',
    phase: 'Phases A, B, C & E',
    status: 'Partial',
    deploymentLabel: 'V001–V004 Live · V006–V007 Staged',
    simpleBefore: 'Invalid status transitions (like Applied → Hired) could be allowed, and 11 functions checked wrong status names.',
    simpleFix: 'Fixed all 11 lookup bugs live (V001–V004) and added transition validation triggers in V006–V007.',
    simpleAfter: 'Invalid transitions are rejected with error 23514 in the verified test environment and overlap guards stay safe.',
    before: '11 PL/pgSQL bugs; PUBLIC DDL; direct APPLIED→HIRED allowed; broken gig transitions & stale lock join; missing offer/job guards.',
    fix: 'V001–V004 live; V006 job_application trigger; V007 lock-safe gig fn + gig/offer/job transition triggers.',
    after: 'All 11 bugs fixed live; all transition & race checks PASS isolated (TC-P09/P10, TC-G01..G06, G11). Pending A1, A2, A4.',
  },
  {
    id: 'BA-TESTING',
    area: 'Automated Testing',
    gapId: 'GAP-03',
    phase: 'Phases C, D & E',
    status: 'Partial',
    deploymentLabel: '104/104 Isolation · CI Ready',
    simpleBefore: 'Zero automated database tests existed in the repository to catch broken rules or data leaks.',
    simpleFix: 'Built 8 test suites (104 tests), a portable clean-setup script, a 71-table lookup seed, and a fixed CI workflow.',
    simpleAfter: '104/104 tests pass in isolation on Windows 11 with backup/restore and rollback checks included.',
    before: '0 repo DB tests; TC-DQ06 bug; hardcoded Windows pg path; broken CI paths & missing lookup seed.',
    fix: 'Fixed TC-DQ06 & pg path; added TC-P09/P10, Q07, Suite 08 & TC-PERF01; built 71-table lookup seed & .github/workflows/db-quality-gates.yml.',
    after: '104 / 104 PASS (2.52ms perf); backup=2.28s, restore RTO=28.02s; R008..R001 rollback & re-apply ×2 PASS. Pending remote CI A7.',
  },
  {
    id: 'BA-TRACE',
    area: 'Traceability',
    gapId: 'GAP-01',
    phase: 'Phases A & E',
    status: 'Completed',
    deploymentLabel: 'Read-Only Verified',
    simpleBefore: 'Requirements, tables, rules, and tests had no shared IDs, and 29 tables pointed to the wrong requirement.',
    simpleFix: 'Generated a verified REQ-001 to REQ-020 matrix and corrected every mis-mapped REQ-019 table.',
    simpleAfter: 'Every requirement maps cleanly to real tables, rules, and test IDs with zero broken references.',
    before: 'No shared IDs linking requirements, tables, rules & tests; 29 tables mis-mapped to REQ-019.',
    fix: 'Generated REQ-001..020 → Table/Col → BR → Test ID matrix; fixed all 29 REQ-019 links (bad=0); flagged REQ-011/017/018/019.',
    after: 'Zero broken test IDs (113 discovered); full traceability refreshed. Pending Legal A3 (REQ-011) & Product A4 (REQ-017).',
  },
  {
    id: 'BA-INVENTORY',
    area: 'Table Audit',
    gapId: 'GAP-06',
    phase: 'Phases A & E',
    status: 'Completed',
    deploymentLabel: 'Read-Only Verified',
    simpleBefore: 'The older table list missed new migration and import tables and had no ownership or workload stats.',
    simpleFix: 'Refreshed the 284-relation catalog directly from PostgreSQL with owners, dispositions, and table sizes.',
    simpleAfter: 'The team has one accurate inventory separating live, reference, historical, and planned tables.',
    before: '281-row inventory missed migration/quarantine tables, had 29 bad REQ-019 links, and lacked ownership/workload stats.',
    fix: 'Refreshed 284-row catalog with owner_domain & disposition + measured pg_stat_user_tables plan (TABLE_AUDIT_INDEX_PARTITION_PLAN.md).',
    after: '284 relations verified & mapped cleanly; DISC-10 refuted (0/272). Pending Product/Arch sign-off A5 (69 planned tables & ISS-018/019).',
  },
  {
    id: 'BA-DICT',
    area: 'Data Validation',
    gapId: 'GAP-07',
    phase: 'Phases A, D & E',
    status: 'Partial',
    deploymentLabel: 'V005 & V008 Staged in Isolation',
    simpleBefore: 'Live columns had no descriptions, bad imports had no holding table, and warehouse drift was unchecked.',
    simpleFix: 'Added 100% column comments (V008), strict drift checking, PII-masked quarantine (V005), and OLAP recon.',
    simpleAfter: 'Isolated schema shows ZERO_DRIFT and bad rows stay quarantined; live OLAP recon flagged 5 real drifts for ETL.',
    before: '0 comments, 5 unclassified cols, incomplete golden seed, cleartext quarantine PII, no OLTP↔OLAP checker.',
    fix: 'V008 100% COMMENT ON (3,329 cols); strict ZERO_DRIFT check; expanded golden seed; PII-masked V005; read-only recon script.',
    after: 'Strict ZERO_DRIFT (100% comments, 0 unclassified); 12/12 DQ & 7/7 quarantine PASS; 5 live OLAP drifts flagged. Pending A1 & A8.',
  },
];

export const ROW_COUNT_PROOF: RowCountVerification[] = [
  { table: 'public.candidate_profile', filter: 'deleted_at IS NULL', preCount: '1,000,016', postCount: '1,000,016', delta: '0', checkedIn: 'Phases A, B, C & E' },
  { table: 'public.job_requirement', filter: 'deleted_at IS NULL', preCount: '127,089', postCount: '127,089', delta: '0', checkedIn: 'Phases A, B, C & E' },
  { table: 'public.job_application', filter: 'deleted_at IS NULL', preCount: '5,000,076', postCount: '5,000,076', delta: '0', checkedIn: 'Phases A, B, C & E' },
  { table: 'public.application_status_history', filter: 'all rows', preCount: '9,950,422', postCount: '9,950,422', delta: '0', checkedIn: 'Phases A, B, C & E' },
  { table: 'public.organisation', filter: 'deleted_at IS NULL', preCount: '24,476', postCount: '24,476', delta: '0', checkedIn: 'Phases A, B & E' },
  { table: 'public.audit_log', filter: 'all rows', preCount: '289', postCount: '289', delta: '0', checkedIn: 'Phase B' },
  { table: 'public.wallet_ledger_entry', filter: 'all rows', preCount: '51', postCount: '51', delta: '0', checkedIn: 'Phase B' },
  { table: 'public.payment_order', filter: 'all rows', preCount: '52', postCount: '52', delta: '0', checkedIn: 'Phase B' },
];

export const SAFETY_CATEGORIES: SafetyCategory[] = [
  {
    category: 'Live on Local Talentra (V001–V004 Objects Only)',
    items: [
      'V001: public.schema_migrations metadata table + hotfix consolidation',
      'V002: v_candidate_contact_masked (security_invoker=true) & least-privilege revokes',
      'V003 & V004: 11 PL/pgSQL function definitions (CREATE OR REPLACE FUNCTION)',
    ],
    touchedLiveDb: 'Objects / ACLs only — 0 business rows modified',
    status: 'Verified',
  },
  {
    category: 'Verified in Isolated Test DBs Only (Awaiting Approval A1)',
    items: [
      'V005: import_batch, import_quarantine_row (SHA-256 + PII-redacted payload), fn_safe_import_candidates',
      'V006: pol_candidate_contact_app_active block check, HYG-C01, trg_job_application_guard_transition',
      'V007: lock-safe gig/offer/job guards, fn_redact_pii_jsonb, schema_migrations RLS, FORCE RLS 276/276',
      'V008: 100% COMMENT ON coverage (276 tables, 3,329 columns) + expanded golden_dataset.sql',
    ],
    touchedLiveDb: 'NOT applied to Talentra (staged cleanly pending A1)',
    status: 'Staged',
  },
  {
    category: 'App Code, Catalogs, Recon, CI & Governance Docs',
    items: [
      'talentra-bone/src/config/cryptoKeys.ts (hardcoded HMAC removed; tsc exit 0)',
      'Refreshed 284-row inventory, 3,329-col privacy register & REQ→Table→BR→Test matrix',
      '71-table non-PII lookup seed, .github/workflows/db-quality-gates.yml & read-only OLTP↔OLAP checker',
      'DPDP_RETENTION_ERASURE_DESIGN.md, TABLE_AUDIT_INDEX_PARTITION_PLAN.md, MIGRATION_PREFLIGHT_SAFETY.md',
    ],
    touchedLiveDb: 'Zero live DB writes (read-only metadata & reconciliation only)',
    status: 'Verified',
  },
];

export const UNVERIFIED_AND_OPEN_ITEMS = [
  {
    id: 'A1–A8',
    badge: 'Pending' as GapStatus,
    title: 'Approvals Required for Live 6/6 Closure',
    note: 'A1: Deploy V005–V008 (DB Owner) · A2: 22-row gig blocking flag repair (DB/Product) · A3: DPDP retention/DSAR DDL (Legal/DPO) · A4: TPO/EMPLOYER role codes (Product) · A5: 69 Planned tables & ISS-018/019 (Product/Arch) · A6: Prod HMAC/ENC keys (DevOps) · A7: Enable CI on GitHub remote (DevOps) · A8: ETL/OLAP backfill (Data/ETL).',
  },
  {
    id: 'ISS-022',
    badge: 'Pending' as GapStatus,
    title: 'Live OLTP ↔ OLAP Drift (5 Checks DRIFT, 4/4 NULL Watermarks)',
    note: 'Automated read-only checker flagged: orgs (24,476 vs 24,474), job_lifecycle (127,089 vs 127,098), agg_jobs_opened_cnt (127,089 vs 3), fact_application_event (5,000,076 vs 1,000,020), agg_apps_submitted_cnt (5,000,076 vs 5,000,074).',
  },
  {
    id: 'DISC-05',
    badge: 'Unverified' as GapStatus,
    title: 'External Phase 5 Master CSV Drift (112 / 119 cited)',
    note: 'Source CSV archive is not present inside this workspace, so this claim could not be independently verified locally (tracked under A8).',
  },
  {
    id: 'EXT-130',
    badge: 'Unverified' as GapStatus,
    title: 'Externally Cited “130 Pre-Existing DB Tests”',
    note: 'Workspace scan confirmed 0 pre-existing automated DB test files in cloned repos. Our Phase E suite now provides 104 verified automated tests.',
  },
];

export const TEST_SUITE_RESULTS = [
  { suite: '01_constraints_integrity.sql', label: 'PK, FK, UNIQUE, CHECK & GiST EXCLUDE', phaseC: '16 / 16', phaseE: '16 / 16', status: 'PASS' },
  { suite: '02_rls_and_tenant_isolation.sql', label: 'RLS, Role Scopes, Blocks & Views', phaseC: '15 / 16 (DEF-C01)', phaseE: '16 / 16 (V006 fix)', status: 'PASS' },
  { suite: '03_state_transitions_and_rules.sql', label: 'Transitions, Hierarchy & Append-Only', phaseC: '15 / 16 (DEF-C02)', phaseE: '16 / 16 (V006 fix)', status: 'PASS' },
  { suite: '04_phase_b_regressions.sql', label: 'Phase B Fixes (V001–V004)', phaseC: '14 / 14', phaseE: '14 / 14', status: 'PASS' },
  { suite: '05_concurrency_and_duplicates.mjs', label: 'Parallel Races, SKIP LOCKED & Gig Races', phaseC: '8 / 8', phaseE: '10 / 10 (TC-P09/P10)', status: 'PASS' },
  { suite: '06_data_quality_6_dimensions.sql', label: 'Completeness, Accuracy, Consistency, etc.', phaseC: '—', phaseE: '12 / 12 (DQ06 fixed)', status: 'PASS' },
  { suite: '07_import_quarantine.sql', label: 'Safe Ingestion & PII Masking (V005)', phaseC: '—', phaseE: '7 / 7 (TC-Q07 added)', status: 'PASS' },
  { suite: '08_v007_v008_hardening_and_perf.sql', label: 'V007/V008 Guards, Redaction, FORCE RLS & Perf', phaseC: '—', phaseE: '13 / 13 (2.52ms)', status: 'PASS' },
];

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 1,
    tag: '01 · Goal & Scope',
    title: 'Talentra Database Progress',
    durationSec: 20,
    highlightMetric: { label: 'Gaps Reviewed', value: '6 DB', note: 'Across Phases A–E' },
    bullets: [
      'Reviewed PostgreSQL 18.7 against Talencia’s DDD playbook.',
      'Focused on 6 database gaps: traceability, privacy, testing, rules, audit, and validation.',
      'Teammates own the 2 non-database gaps (GAP-04 and GAP-08).',
    ],
    speakerNotes:
      'Hi everyone. Over five phases, I reviewed and strengthened Talentra’s PostgreSQL database across six key gaps, while teammates handled the two non-database gaps.',
  },
  {
    id: 2,
    tag: '02 · Data Safety',
    title: 'Zero Existing Rows Were Modified',
    durationSec: 20,
    highlightMetric: { label: 'Row Delta (Live)', value: '0', note: '~22.06M rows preserved' },
    bullets: [
      'Database rules (views, functions, triggers) update separately from stored rows.',
      'Every risky test ran inside disposable isolated copies of the database.',
      'Only V001–V004 are live; V005–V008 wait for approval before running live.',
    ],
    speakerNotes:
      'A common question is whether existing records were changed. No — PostgreSQL keeps rules separate from rows, and all write tests ran strictly in temporary test databases.',
  },
  {
    id: 3,
    tag: '03 · Phases A & B',
    title: 'Audit & Safe Live Fixes (V001–V004)',
    durationSec: 25,
    highlightMetric: { label: 'Live Fixes', value: '14', note: '11 functions + 3 security' },
    bullets: [
      'Phase A audited 284 cataloged relations and classified 3,329 columns read-only.',
      'Phase B fixed 11 broken status-lookup functions and hardened views and grants.',
      'Applied V001–V004 live with exact matching row counts before and after.',
    ],
    speakerNotes:
      'In Phase A, I audited the schema read-only. In Phase B, I fixed eleven broken functions and three security gaps, tested rollbacks in isolation, and applied V001 through V004 safely.',
  },
  {
    id: 4,
    tag: '04 · Phases C & D',
    title: 'Automated Testing & Data Validation',
    durationSec: 20,
    highlightMetric: { label: 'Catalog Drift', value: '0', note: 'ZERO_DRIFT in isolation' },
    bullets: [
      'Phase C replaced zero repo tests with repeatable suites that caught 2 real bugs.',
      'Phase D added strict drift checks, synthetic golden data, and import quarantine (V005).',
      'Read-only reconciliation flagged 5 real warehouse drifts for the ETL team.',
    ],
    speakerNotes:
      'We had zero database tests in the repository before Phase C. Building those tests caught real defects, and Phase D added drift checking, fake golden data, and safe import quarantine.',
  },
  {
    id: 5,
    tag: '05 · Phase E',
    title: 'Full Verification & Team Portability',
    durationSec: 25,
    highlightMetric: { label: 'Isolated Tests', value: '104/104', note: '8 suites passing' },
    bullets: [
      'V005–V008 verified in isolation: privacy masking, state guards, redaction, and comments.',
      'Backup/restore (2.28s / 28.02s), rollback R008→R001, and double re-apply all passed.',
      'Removed hardcoded secrets & paths; Windows clean install passed with TEAM-SETUP-GUIDE.md.',
    ],
    speakerNotes:
      'In Phase E, all 104 tests passed on a clean Windows install without needing any production dump. We also verified full rollback and re-apply, and documented team setup.',
  },
  {
    id: 6,
    tag: '06 · Before & After',
    title: 'Key Improvements That Matter',
    durationSec: 20,
    bullets: [
      'Invalid status jumps (like Applied → Hired) are now blocked in tests.',
      'Blocked employers see 0 contact rows; sensitive JSON logs are redacted.',
      'Every requirement now links cleanly to real tables, rules, and tests.',
    ],
    speakerNotes:
      'In plain terms: invalid status jumps are blocked, blocked employers can no longer view contacts, sensitive logs are redacted, and every requirement traces to real tests.',
  },
  {
    id: 7,
    tag: '07 · Honest Scorecard',
    title: '6/6 Isolated PASS · 2 Live Complete · 4 Partial',
    durationSec: 20,
    highlightMetric: { label: 'Isolated Score', value: '6 / 6', note: '2 Live Complete · 4 Partial' },
    bullets: [
      'Complete: GAP-01 (Traceability) and GAP-06 (Table Audit) — read-only verified.',
      'Partial: GAP-02, GAP-03, GAP-05, and GAP-07 — pass in isolation, pending rollout/CI.',
      'Linux/macOS testing and remote GitHub Actions CI are honestly marked pending.',
    ],
    speakerNotes:
      'On our honest scorecard, all six gaps pass engineering checks in isolation. Two are fully complete today, and four stay Partial until V005 to V008 deploy live and CI runs remotely.',
  },
  {
    id: 8,
    tag: '08 · Next Steps',
    title: 'Pending Approvals (A1–A8)',
    durationSec: 15,
    bullets: [
      'DB Owner (A1, A2): Approve V005–V008 rollout & optional 22-row gig flag cleanup.',
      'Legal & Product (A3–A5): DPDP retention, role codes, and 69 planned tables.',
      'DevOps & Data (A6–A8): Prod keys, remote GitHub CI, and OLAP backfill.',
    ],
    speakerNotes:
      'Everything is tested and ready for review. Once stakeholders sign off on A1 through A8, we can deploy safely and finish the remaining live items. Happy to answer questions!',
  },
];
