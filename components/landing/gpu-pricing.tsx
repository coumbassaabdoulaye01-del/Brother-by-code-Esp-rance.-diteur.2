import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const gpuOptions = [
  {
    name: "RTX 4090",
    memory: "24 GB",
    price: "$0.39",
    unit: "/hour",
    specs: ["24 GB GDDR6X", "16,384 CUDA Cores", "Up to 82.6 TFLOPS"],
    popular: false,
  },
  {
    name: "A100 40GB",
    memory: "40 GB",
    price: "$1.29",
    unit: "/hour",
    specs: ["40 GB HBM2e", "6,912 CUDA Cores", "Up to 312 TFLOPS"],
    popular: true,
  },
  {
    name: "A100 80GB",
    memory: "80 GB",
    price: "$1.89",
    unit: "/hour",
    specs: ["80 GB HBM2e", "6,912 CUDA Cores", "Up to 312 TFLOPS"],
    popular: false,
  },
  {
    name: "H100 80GB",
    memory: "80 GB",
    price: "$3.49",
    unit: "/hour",
    specs: ["80 GB HBM3", "16,896 CUDA Cores", "Up to 1,979 TFLOPS"],
    popular: false,
  },
];

export function GPUPricing() {
  return (
    <section id="pricing" className="border-t border-border py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            GPU Cloud Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Pay only for what you use. No minimum commitment. Scale up or down instantly.
          </p>
        </div>

        {/* GPU options grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gpuOptions.map((gpu) => (
            <div
              key={gpu.name}
              className={`relative rounded-xl border p-6 ${
                gpu.popular
                  ? "border-accent bg-accent/5"
                  : "border-border bg-card"
              }`}
            >
              {gpu.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                    <Zap className="h-3 w-3" /> Most Popular
                  </span>
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-xl font-bold text-foreground">{gpu.name}</h3>
                <p className="text-sm text-muted-foreground">{gpu.memory} VRAM</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-foreground">{gpu.price}</span>
                <span className="text-muted-foreground">{gpu.unit}</span>
              </div>

              <ul className="mb-6 space-y-3">
                {gpu.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-accent" />
                    {spec}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  gpu.popular
                    ? "bg-accent text-accent-foreground hover:bg-accent/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                Launch Instance
              </Button>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6 md:p-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Multi-GPU Clusters</h4>
              <p className="text-sm text-muted-foreground">
                Need more power? Scale to 8-GPU or 8-node clusters for distributed training.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Spot Instances</h4>
              <p className="text-sm text-muted-foreground">
                Save up to 70% with interruptible spot instances for fault-tolerant workloads.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Reserved Capacity</h4>
              <p className="text-sm text-muted-foreground">
                Commit to monthly or yearly plans for guaranteed capacity and additional savings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
