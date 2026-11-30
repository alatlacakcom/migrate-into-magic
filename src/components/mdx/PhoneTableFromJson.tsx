"use client";

import PhoneTable from "@/components/PhoneTable";
import samsung from "@/data/samsung.json";

type DatasetKey = "samsung";

const datasets: Record<DatasetKey, typeof samsung> = {
  samsung,
};

export default function PhoneTableFromJson({ src }: { src: DatasetKey }) {
  const data = datasets[src];
  return <PhoneTable data={data} />;
}


