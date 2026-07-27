// Sample posts so the blog isn't empty out of the box — replace/add real
// posts here whenever you publish. Each post is plain paragraphs for now
// (no MDX pipeline yet, keeps things simple until that's actually needed).
export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2026-06-01"
  readTime: string;
  tags: string[];
  summary: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "microservices-distributed-spaghetti",
    title: "Microservices: Distributed Spaghetti, Organized",
    date: "2026-06-01",
    readTime: "4 min read",
    tags: ["Microservices", "System Design"],
    summary:
      "Splitting a monolith into services doesn't remove complexity, it just moves it into the network — here's what actually made ours manageable.",
    content: [
      "Every microservices talk starts the same way: \"the monolith got too big, so we split it up.\" What nobody puts on the slide is that you haven't removed complexity, you've relocated it — from function calls to network calls, from a single deploy to a dozen, from one log file to a scavenger hunt.",
      "The thing that actually made our system manageable wasn't a clever framework, it was three boring decisions: every service owns its data and nothing else touches it directly, every request gets a correlation ID that follows it end to end, and every service has a health check that means something (not just \"process is running\", but \"process can actually do its job\").",
      "If you're about to split a monolith, do the boring plumbing first — logging, tracing, health checks — before you touch the architecture diagram. The diagram is the fun part. The plumbing is the part that saves you at 2am.",
    ],
  },
  {
    slug: "elk-stack-war-stories",
    title: "ELK Stack: War Stories From Actually Using It",
    date: "2026-05-10",
    readTime: "5 min read",
    tags: ["ELK", "Observability"],
    summary:
      "Setting up Elasticsearch, Logstash, and Kibana is the easy part. Making the logs actually useful during an incident is the real project.",
    content: [
      "Everyone sets up an ELK stack the same way: install it, ship some logs, feel very sophisticated, then forget about it until something breaks at 2am and you realize the logs are unstructured strings that are basically un-searchable.",
      "The single highest-leverage change we made was enforcing structured logging (JSON, consistent field names) at the application layer before anything reached Logstash. Free-text logs are for humans reading a terminal in real time; structured logs are for Kibana dashboards and Elasticsearch queries during an actual incident, which is the only time anyone opens Kibana anyway.",
      "Second lesson: index lifecycle management is not optional. We let indices grow unmanaged for months and then wondered why Elasticsearch started throwing disk-watermark errors during, of course, an incident. Set retention policies on day one, not after your cluster turns red.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
