/**
 * Maturity taxonomy for the arsenal filter (Stitch Redesign §3).
 *
 * Presentation-only: the filter dims chips outside the selected level so a
 * hiring manager can read "where this person is senior" without the page
 * claiming a level per chip in the resume. Keys are normalized by
 * `normalizeSkill`, so parenthetical qualifiers (`K8s (Helm, HPA)`) and the
 * accented Portuguese spellings collapse onto the same token.
 */
const LEVELS: Record<string, readonly string[]> = {
  // Frontend & UI
  "REACT": ["junior", "pleno", "senior"],
  "NEXT.JS": ["pleno", "senior"],
  "ANGULAR": ["senior"],
  "FLUTTER": ["junior", "pleno"],
  "REACT NATIVE": ["junior", "pleno"],
  "MICRO-FRONTENDS": ["staff"],
  "TAILWIND CSS": ["junior", "pleno"],
  "DESIGN SYSTEM": ["pleno", "staff"],
  "STORYBOOK": ["pleno"],
  // Backend core
  "GO": ["senior"],
  "JAVA": ["pleno", "senior"],
  "C#": ["pleno", "senior"],
  "NODE.JS": ["pleno", "senior"],
  "PYTHON": ["junior", "pleno"],
  "MICROSSERVICOS": ["staff", "principal"],
  "MICROSERVICES": ["staff", "principal"],
  "CLEAN ARCH": ["staff", "principal"],
  "DDD": ["staff", "principal"],
  // Architecture, APIs & messaging
  "API GATEWAY": ["pleno", "senior"],
  "BFF": ["senior", "staff"],
  "CQRS": ["staff"],
  "CIRCUIT BREAKER": ["staff", "principal"],
  "APACHE KAFKA": ["senior", "staff", "principal"],
  "RABBITMQ": ["pleno", "senior"],
  "OAUTH 2.0": ["pleno", "senior"],
  "OIDC": ["pleno", "senior"],
  // Data
  "POSTGRESQL": ["junior", "pleno", "senior"],
  "SQL SERVER": ["pleno"],
  "CLICKHOUSE": ["staff", "principal"],
  "REDIS": ["pleno", "senior"],
  "PGVECTOR": ["senior", "staff", "principal"],
  "QDRANT": ["staff"],
  // Platform
  "DOCKER": ["junior", "pleno", "senior"],
  "K8S": ["senior", "staff"],
  "IAC": ["senior", "staff"],
  "AWS": ["pleno", "senior", "staff"],
  "AZURE": ["senior", "staff"],
  "GCP": ["senior"],
  "OPENTELEMETRY": ["staff", "principal"],
  "GRAFANA": ["senior", "staff"],
  "CI/CD": ["pleno", "senior", "staff"],
  // AI & GenAI
  "INTEGRACAO LLMS": ["pleno", "senior"],
  "LLM INTEGRATION": ["pleno", "senior"],
  "RAG": ["senior", "staff"],
  "TENSORRT": ["staff", "principal"],
  "LANGCHAIN": ["senior", "staff"],
  "AGENTES AUTONOMOS": ["staff", "principal"],
  "AUTONOMOUS AGENTS": ["staff", "principal"],
  "CODE REVIEW COM IA": ["pleno", "senior"],
  "AI CODE REVIEW": ["pleno", "senior"],
};

/** Uppercase, accent-free, parenthetical-free token for a chip label. */
export function normalizeSkill(label: string): string {
  return label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase();
}

/** Levels a chip belongs to; empty array means "not classified yet". */
export function skillLevels(label: string): readonly string[] {
  return LEVELS[normalizeSkill(label)] ?? [];
}

/** True when the chip stays lit for the selected level (`all` lights everything). */
export function isSkillInLevel(label: string, levelId: string): boolean {
  if (levelId === "all") return true;
  return skillLevels(label).includes(levelId);
}
