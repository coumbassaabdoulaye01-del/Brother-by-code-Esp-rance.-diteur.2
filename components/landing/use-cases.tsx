"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, MessageSquare, Image, Database, Workflow } from "lucide-react";

const useCases = [
  {
    id: "llm-training",
    icon: Brain,
    title: "LLM Fine-tuning",
    description: "Fine-tune large language models on your custom datasets with distributed training across multiple GPUs.",
    features: [
      "Support for LLaMA, Mistral, GPT architectures",
      "LoRA, QLoRA, and full fine-tuning",
      "Automatic checkpointing and resumption",
      "Weights & Biases integration",
    ],
    code: `from codeforge import FineTuner

trainer = FineTuner(
    model="meta-llama/Llama-3.1-8B",
    dataset="my-org/chat-data",
    method="qlora",
    gpu_count=4
)

trainer.train(epochs=3)
trainer.push_to_hub("my-org/llama-ft")`,
  },
  {
    id: "inference",
    icon: MessageSquare,
    title: "Model Inference",
    description: "Deploy models as scalable API endpoints with automatic batching and load balancing.",
    features: [
      "Sub-100ms latency inference",
      "Automatic request batching",
      "Dynamic scaling based on load",
      "OpenAI-compatible API",
    ],
    code: `from codeforge import Endpoint

endpoint = Endpoint.deploy(
    model="my-org/llama-ft",
    instance_type="A100",
    min_replicas=1,
    max_replicas=10
)

# OpenAI-compatible API
response = endpoint.chat.completions.create(
    messages=[{"role": "user", "content": "Hello!"}]
)`,
  },
  {
    id: "image-gen",
    icon: Image,
    title: "Image Generation",
    description: "Train and deploy diffusion models for custom image generation workflows.",
    features: [
      "Stable Diffusion, SDXL, Flux support",
      "DreamBooth and textual inversion",
      "ControlNet and IP-Adapter",
      "Real-time preview generation",
    ],
    code: `from codeforge.diffusion import SDXLTrainer

trainer = SDXLTrainer(
    base_model="stabilityai/sdxl-base",
    training_images="./my-images",
    caption_model="blip2"
)

trainer.dreambooth_train(
    instance_prompt="photo of sks dog",
    steps=1000
)`,
  },
  {
    id: "rag",
    icon: Database,
    title: "RAG Pipelines",
    description: "Build retrieval-augmented generation systems with vector databases and document processing.",
    features: [
      "Built-in vector database",
      "Automatic document chunking",
      "Hybrid search (semantic + keyword)",
      "Multi-modal embeddings",
    ],
    code: `from codeforge.rag import RAGPipeline

rag = RAGPipeline(
    llm="my-org/llama-ft",
    embedding_model="BAAI/bge-large"
)

rag.ingest_documents("./docs")

response = rag.query(
    "What is our refund policy?"
)`,
  },
  {
    id: "agents",
    icon: Workflow,
    title: "AI Agents",
    description: "Build autonomous AI agents with tool use, planning, and multi-step reasoning.",
    features: [
      "ReAct and Chain-of-Thought",
      "Custom tool definitions",
      "Memory and conversation history",
      "Human-in-the-loop workflows",
    ],
    code: `from codeforge.agents import Agent, Tool

@Tool
def search_web(query: str) -> str:
    """Search the web for information."""
    ...

agent = Agent(
    model="my-org/llama-ft",
    tools=[search_web],
    system_prompt="You are a helpful assistant."
)

agent.run("Research the latest AI news")`,
  },
];

export function UseCases() {
  const [activeTab, setActiveTab] = useState("llm-training");

  return (
    <section className="border-t border-border py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for every AI workflow
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From training to deployment, CodeForge supports your entire AI development lifecycle.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mx-auto mb-8 flex h-auto w-full max-w-3xl flex-wrap justify-center gap-2 bg-transparent p-0">
              {useCases.map((useCase) => (
                <TabsTrigger
                  key={useCase.id}
                  value={useCase.id}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 data-[state=active]:border-accent data-[state=active]:bg-accent/10"
                >
                  <useCase.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{useCase.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {useCases.map((useCase) => (
              <TabsContent key={useCase.id} value={useCase.id} className="mt-0">
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Left: Description */}
                  <div className="flex flex-col justify-center">
                    <h3 className="text-2xl font-bold text-foreground">{useCase.title}</h3>
                    <p className="mt-4 text-muted-foreground">{useCase.description}</p>
                    <ul className="mt-6 space-y-3">
                      {useCase.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-foreground">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-accent">
                            <svg
                              className="h-3.5 w-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={3}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Code */}
                  <div className="overflow-hidden rounded-xl border border-border bg-card">
                    <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-3">
                      <div className="h-3 w-3 rounded-full bg-red-500/80" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                      <div className="h-3 w-3 rounded-full bg-green-500/80" />
                      <span className="ml-2 text-sm text-muted-foreground">example.py</span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-sm">
                      <code className="text-foreground">{useCase.code}</code>
                    </pre>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
