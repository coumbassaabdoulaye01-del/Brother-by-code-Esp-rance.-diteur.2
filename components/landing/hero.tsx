"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Terminal, Copy, Check } from "lucide-react";
import { useState } from "react";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("npm i @codeforge/cli");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Announcement badge */}
        <div className="mb-8 flex justify-center">
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm transition-colors hover:border-accent/50"
          >
            <span className="flex h-5 items-center rounded-full bg-accent/20 px-2 text-xs font-medium text-accent">
              New
            </span>
            <span className="text-muted-foreground">GPU A100 instances now available</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Main heading */}
        <h1 className="mx-auto max-w-4xl text-center text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          <span className="text-balance">
            The complete platform for{" "}
            <span className="text-accent">code</span> and{" "}
            <span className="text-accent">compute</span>
          </span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground sm:text-xl">
          Host your repositories, train your models, and deploy your applications.
          All in one place with integrated GPU cloud computing.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="gap-2 bg-foreground text-background hover:bg-foreground/90">
            Start Building <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2">
            <Play className="h-4 w-4" /> Watch Demo
          </Button>
        </div>

        {/* CLI install command */}
        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-2">
            <Terminal className="h-4 w-4 text-muted-foreground" />
            <code className="font-mono text-sm text-foreground">npm i @codeforge/cli</code>
            <button
              onClick={handleCopy}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Trusted by section */}
        <div className="mt-16">
          <p className="text-center text-sm text-muted-foreground">Trusted by developers at</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-60">
            {["OpenAI", "Anthropic", "Meta", "Google", "Microsoft", "NVIDIA"].map((company) => (
              <span key={company} className="text-lg font-semibold text-foreground">
                {company}
              </span>
            ))}
          </div>
        </div>

        {/* Code preview */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl">
            {/* Terminal header */}
            <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-sm text-muted-foreground">model-training.py</span>
            </div>
            {/* Code content */}
            <div className="p-4">
              <pre className="overflow-x-auto font-mono text-sm">
                <code>
                  <span className="text-accent">import</span>{" "}
                  <span className="text-foreground">codeforge</span>{" "}
                  <span className="text-accent">as</span>{" "}
                  <span className="text-foreground">cf</span>
                  {"\n\n"}
                  <span className="text-muted-foreground"># Initialize GPU cluster</span>
                  {"\n"}
                  <span className="text-foreground">cluster</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-foreground">cf</span>
                  <span className="text-muted-foreground">.</span>
                  <span className="text-accent">GPUCluster</span>
                  <span className="text-muted-foreground">(</span>
                  {"\n"}
                  {"    "}
                  <span className="text-foreground">gpu_type</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-green-400">&quot;A100&quot;</span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-foreground">num_gpus</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-orange-400">4</span>
                  {"\n"}
                  <span className="text-muted-foreground">)</span>
                  {"\n\n"}
                  <span className="text-muted-foreground"># Train model with distributed computing</span>
                  {"\n"}
                  <span className="text-foreground">model</span>{" "}
                  <span className="text-muted-foreground">=</span>{" "}
                  <span className="text-foreground">cluster</span>
                  <span className="text-muted-foreground">.</span>
                  <span className="text-accent">train</span>
                  <span className="text-muted-foreground">(</span>
                  {"\n"}
                  {"    "}
                  <span className="text-foreground">model</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-green-400">&quot;llama-3.1-70b&quot;</span>
                  <span className="text-muted-foreground">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-foreground">dataset</span>
                  <span className="text-muted-foreground">=</span>
                  <span className="text-green-400">&quot;my-dataset&quot;</span>
                  {"\n"}
                  <span className="text-muted-foreground">)</span>
                  {"\n\n"}
                  <span className="text-muted-foreground"># Push to CodeForge Hub</span>
                  {"\n"}
                  <span className="text-foreground">model</span>
                  <span className="text-muted-foreground">.</span>
                  <span className="text-accent">push_to_hub</span>
                  <span className="text-muted-foreground">(</span>
                  <span className="text-green-400">&quot;my-org/fine-tuned-llama&quot;</span>
                  <span className="text-muted-foreground">)</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
