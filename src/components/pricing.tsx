"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { CircleCheck, CircleHelp } from "lucide-react";
import { useState } from "react";

const tooltipContent = {
  styles: "Termasuk jumlah kueri HLR per paket.",
  filters: "Batas kecepatan dan prioritas antrian proses.",
  credits: "Kredit tambahan untuk kueri massal.",
};

const YEARLY_DISCOUNT = 20;
const plans = [
  {
    name: "Starter",
    price: 0,
    description:
      "Cek dasar untuk kebutuhan pribadi. Termasuk 50 kueri/bulan.",
    features: [
      { title: "50 kueri HLR/bulan" },
      { title: "Deteksi provider otomatis" },
      { title: "Dukungan format nomor umum", tooltip: tooltipContent.styles },
      { title: "Kebijakan rate-limit standar", tooltip: tooltipContent.filters },
      { title: "Dasbor ringkas" },
    ],
    buttonText: "Mulai Gratis",
  },
  {
    name: "Bisnis",
    price: 19,
    isRecommended: true,
    description:
      "Untuk tim dan UKM. 5.000 kueri/bulan + prioritas dukungan.",
    features: [
      { title: "5.000 kueri HLR/bulan" },
      { title: "API akses untuk integrasi" },
      { title: "Analitik & ringkasan laporan" },
      { title: "Prioritas antrian proses", tooltip: tooltipContent.filters },
      { title: "Kredit kueri tambahan", tooltip: tooltipContent.credits },
    ],
    buttonText: "Coba Paket Bisnis",
    isPopular: true,
  },
  {
    name: "Enterprise",
    price: 99,
    description:
      "Volume tinggi dan SLA. Kuota fleksibel & dukungan khusus.",
    features: [
      { title: "Kuota kustom sesuai kebutuhan" },
      { title: "SLA & dukungan prioritas" },
      { title: "Fitur keamanan tingkat lanjut" },
      { title: "Integrasi khusus & onboarding" },
      { title: "Akses laporan mendalam" },
    ],
    buttonText: "Hubungi Penjualan",
  },
];

const Pricing = () => {
  const [selectedBillingPeriod, setSelectedBillingPeriod] = useState("monthly");

  return (
    <div
      id="pricing"
      className="flex flex-col items-center justify-center py-12 xs:py-20 px-6"
    >
      <h1 className="text-3xl xs:text-4xl md:text-5xl font-bold text-center tracking-tight">
        Paket Harga
      </h1>
      <Tabs
        value={selectedBillingPeriod}
        onValueChange={setSelectedBillingPeriod}
        className="mt-8"
      >
        <TabsList className="h-11 px-1.5 rounded-full bg-primary/5">
          <TabsTrigger value="monthly" className="py-1.5 rounded-full">
            Bulanan
          </TabsTrigger>
          <TabsTrigger value="yearly" className="py-1.5 rounded-full">
            Tahunan (Hemat {YEARLY_DISCOUNT}%)
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="mt-12 max-w-(--breakpoint-lg) mx-auto grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn("relative border rounded-xl p-6 bg-background/50", {
              "border-[2px] border-primary bg-background py-10": plan.isPopular,
            })}
          >
            {plan.isPopular && (
              <Badge className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2">
                Paling Populer
              </Badge>
            )}
            <h3 className="text-lg font-medium">{plan.name}</h3>
            <p className="mt-2 text-4xl font-bold">
              Rp
              {selectedBillingPeriod === "monthly"
                ? plan.price
                : plan.price * ((100 - YEARLY_DISCOUNT) / 100)}
              <span className="ml-1.5 text-sm text-muted-foreground font-normal">
                /bulan
              </span>
            </p>
            <p className="mt-4 font-medium text-muted-foreground">
              {plan.description}
            </p>

            <Button
              variant={plan.isPopular ? "default" : "outline"}
              size="lg"
              className="w-full mt-6 text-base"
            >
              {plan.buttonText}
            </Button>
            <Separator className="my-8" />
            <ul className="space-y-2">
              {plan.features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-1.5">
                  <CircleCheck className="h-4 w-4 mt-1 text-green-600" />
                  {feature.title}
                  {feature.tooltip && (
                    <Tooltip>
                      <TooltipTrigger className="cursor-help">
                        <CircleHelp className="h-4 w-4 mt-1 text-gray-500" />
                      </TooltipTrigger>
                      <TooltipContent>{feature.tooltip}</TooltipContent>
                    </Tooltip>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
