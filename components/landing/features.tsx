import {
  GitBranch,
  Cpu,
  Layers,
  Zap,
  Shield,
  Users,
  Globe,
  Code2,
} from "lucide-react";

const features = [
  {
    icon: GitBranch,
    title: "Git-native Repositories",
    description:
      "Host unlimited public and private repositories with built-in CI/CD, code review, and collaboration tools.",
  },
  {
    icon: Cpu,
    title: "GPU Cloud Computing",
    description:
      "Access NVIDIA A100, H100, and RTX GPUs on-demand. Scale from a single GPU to multi-node clusters.",
  },
  {
    icon: Layers,
    title: "Model Hub",
    description:
      "Discover, share, and deploy thousands of pre-trained models. Versioning and model cards included.",
  },
  {
    icon: Zap,
    title: "Instant Deployment",
    description:
      "Deploy models and applications with one click. Automatic scaling and load balancing included.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified. SSO, audit logs, and advanced access controls for your organization.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Real-time collaboration on notebooks, code reviews, and project management built-in.",
  },
  {
    icon: Globe,
    title: "Global Edge Network",
    description:
      "Deploy to 30+ regions worldwide. Low latency inference endpoints for your AI applications.",
  },
  {
    icon: Code2,
    title: "Spaces & Notebooks",
    description:
      "Interactive development environments with pre-configured ML frameworks and tools.",
  },
];

export function Features() {
  return (
    <section className="border-t border-border bg-card py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to build AI
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From code to production. The complete platform for modern AI development.
          </p>
        </div>

        {/* Features grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-background p-6 transition-all hover:border-accent/50 hover:bg-secondary/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
