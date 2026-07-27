export type CheatsheetSection = {
  title: string;
  items: { term: string; note: string }[];
};

export const cheatsheetSections: CheatsheetSection[] = [
  {
    title: "Go",
    items: [
      { term: "nil slice vs empty slice", note: "both len()==0, but nil slice serializes to `null` in JSON while [] serializes to an empty array — matters for API contracts." },
      { term: "defer in a loop", note: "defers run at function return, not loop-iteration end — wrap the loop body in its own function if you're deferring per-iteration cleanup." },
      { term: "goroutine leaks", note: "a goroutine blocked on an unbuffered channel with no reader/writer on the other end never gets garbage collected — always give goroutines a cancellation path via context." },
      { term: "error wrapping", note: "use fmt.Errorf(\"...: %w\", err) instead of %v so errors.Is / errors.As can still unwrap the chain." },
      { term: "context cancellation", note: "propagate context.Context as the first argument through call chains and check ctx.Err() in long-running loops, don't just pass it through decoratively." },
    ],
  },
  {
    title: "Python",
    items: [
      { term: "mutable default args", note: "def f(x=[]) reuses the same list across calls — default to None and initialize inside the function body instead." },
      { term: "GIL", note: "the GIL means threading doesn't help CPU-bound work — use multiprocessing or a language extension for CPU-bound parallelism, threading is fine for I/O-bound work." },
      { term: "generators vs lists", note: "prefer a generator when you only iterate once over a large sequence — trades a bit of speed for constant memory instead of O(n)." },
      { term: "virtual environments", note: "always isolate project dependencies (venv, uv, poetry) — global installs are how 'works on my machine' is born." },
    ],
  },
  {
    title: "Java",
    items: [
      { term: "equals() and hashCode()", note: "override both together, never just one — breaking the contract silently corrupts HashMap/HashSet behavior." },
      { term: "checked exceptions", note: "reserve them for recoverable conditions the caller should handle; everything else should be an unchecked RuntimeException, or you end up with throws clauses infecting every signature." },
      { term: "streams vs loops", note: "streams read well for transformations/filtering, but a plain for-loop is often faster and clearer for simple iteration — don't stream just to look modern." },
      { term: "JVM heap flags", note: "-Xms and -Xmx set equal avoids heap resize pauses in production; -XX:+HeapDumpOnOutOfMemoryError earns its keep the first time you need it." },
    ],
  },
  {
    title: "System Design",
    items: [
      { term: "CAP theorem", note: "during a network partition you pick consistency or availability — most systems actually want 'eventual consistency, mostly available' rather than a hard CP/AP label." },
      { term: "idempotency keys", note: "any endpoint that can be retried (payments, order creation) needs a client-supplied idempotency key, or retries create duplicates." },
      { term: "caching layers", note: "cache invalidation is the hard part, not the caching — decide your invalidation strategy (TTL, write-through, event-based) before you decide your cache technology." },
      { term: "back-pressure", note: "a fast producer and a slow consumer without back-pressure just moves the queue into your process's memory until it OOMs — bound your queues." },
      { term: "read vs write scaling", note: "most systems are read-heavy — reach for read replicas and caching before you reach for sharding, sharding is the expensive last resort." },
    ],
  },
  {
    title: "Microservices",
    items: [
      { term: "service boundaries", note: "split by business domain/data ownership, not by technical layer — 'user service' not 'database service'." },
      { term: "distributed transactions", note: "avoid two-phase commit across services — use the saga pattern (a sequence of local transactions with compensating actions) instead." },
      { term: "circuit breakers", note: "wrap calls to downstream services so a struggling dependency fails fast instead of piling up threads/connections and taking you down with it." },
      { term: "API versioning", note: "version from day one (even if it's just /v1/) — retrofitting versioning onto a live API is far more painful than starting with it." },
      { term: "correlation IDs", note: "generate one at the edge and pass it through every downstream call and log line — it's the only way to reconstruct a request's path during an incident." },
    ],
  },
  {
    title: "ELK Stack",
    items: [
      { term: "structured logging", note: "log JSON with consistent field names from day one — free-text logs are unsearchable at any real scale." },
      { term: "index lifecycle management", note: "set retention/rollover policies before you need them — an unmanaged index growing forever is how Elasticsearch clusters go red during an incident." },
      { term: "high-cardinality fields", note: "avoid indexing fields like raw user IDs or timestamps as `keyword` at high cardinality — it bloats the index and slows aggregations." },
      { term: "Kibana saved searches", note: "save your incident-response queries in advance — writing a KQL query from scratch during an outage is the wrong time to learn syntax." },
    ],
  },
  {
    title: "Data Structures & Algorithms",
    items: [
      { term: "hash map vs tree map", note: "hash map gives O(1) average lookup with no ordering; tree map (red-black tree) gives O(log n) lookup but keeps sorted order — pick based on whether you need range queries." },
      { term: "two-pointer / sliding window", note: "reach for these on sorted-array or substring problems before reaching for nested loops — turns many O(n²) brute forces into O(n)." },
      { term: "recursion vs iteration", note: "recursion reads cleaner for tree/graph traversal, but watch stack depth on deep/unbalanced structures — convert to iterative with an explicit stack if that's a risk." },
      { term: "Big-O gut check", note: "if input size is ~10^5 or more, anything above O(n log n) is probably going to time out — that constraint alone rules out a lot of brute-force options fast." },
    ],
  },
  {
    title: "Options Trading",
    items: [
      { term: "Delta", note: "your directional exposure, and a rough proxy for probability of finishing in-the-money — a 0.30 delta option is roughly a 30% chance of expiring ITM." },
      { term: "Theta", note: "time decay, and it's not linear — it accelerates hard in the final 30-45 days to expiration. Sellers want that; buyers are fighting it every single day." },
      { term: "Vega / IV crush", note: "options are priced on implied volatility, not just the stock price. Even a correct directional call can lose value if IV collapses after an event like earnings — 'right on direction, wrong on IV' is a very expensive lesson." },
      { term: "Covered call vs cash-secured put", note: "both are the same risk profile with different entry points — pick based on whether you'd rather already own the stock or be waiting to." },
      { term: "Iron condor", note: "a defined-risk, range-bound premium-selling strategy — sell a call spread and a put spread around the current price. Works when the stock goes nowhere, which is most of the time." },
      { term: "Position sizing", note: "risk a fixed, small percentage of account equity per trade, not a fixed number of contracts — position size should shrink as volatility (and therefore risk per contract) rises." },
      { term: "Assignment risk", note: "short ITM options can be assigned early, especially calls right before an ex-dividend date — know your assignment risk before you're surprised by it Monday morning." },
    ],
  },
];
