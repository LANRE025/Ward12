import { useState } from "react";
import { DollarSign, Leaf, PackageCheck, RotateCcw } from "lucide-react";

import { calculateStockImpact, exampleStockInputs } from "../lib/stock-impact";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Slider } from "./ui/slider";

const exampleFields = {
  packsAtRisk: String(exampleStockInputs.packsAtRisk),
  pricePerPackUsd: String(exampleStockInputs.pricePerPackUsd),
  disposalKgCo2ePerPack: String(exampleStockInputs.disposalKgCo2ePerPack),
};
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const dollarFormat = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export function StockImpactEstimator() {
  const [fields, setFields] = useState(exampleFields);
  const [rescuedPercent, setRescuedPercent] = useState(exampleStockInputs.rescuedPercent);
  const [discountPercent, setDiscountPercent] = useState(exampleStockInputs.discountPercent);
  let impact: ReturnType<typeof calculateStockImpact> | null = null;
  try {
    impact = calculateStockImpact({
      packsAtRisk: Number.parseFloat(fields.packsAtRisk),
      pricePerPackUsd: Number.parseFloat(fields.pricePerPackUsd),
      disposalKgCo2ePerPack: Number.parseFloat(fields.disposalKgCo2ePerPack),
      rescuedPercent,
      discountPercent,
    });
  } catch {
    // Incomplete or invalid inputs never produce a misleading estimate.
  }

  return (
    <section
      aria-labelledby="stock-impact-heading"
      className="space-y-5 border-y border-border py-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase text-warning-foreground">
            Fictional scenario
          </p>
          <h2 id="stock-impact-heading" className="text-xl font-semibold">
            Near-expiry impact estimator
          </h2>
          <p className="text-sm text-muted-foreground">
            One batch of stock, used safely before expiry.
          </p>
        </div>
        <Button
          variant="outline"
          type="button"
          onClick={() => {
            setFields(exampleFields);
            setRescuedPercent(exampleStockInputs.rescuedPercent);
            setDiscountPercent(exampleStockInputs.discountPercent);
          }}
        >
          <RotateCcw aria-hidden="true" /> Reset
        </Button>
      </div>

      <dl aria-live="polite" aria-atomic="true" className="grid gap-3 sm:grid-cols-3">
        <div className="min-w-0 rounded-md bg-muted p-4">
          <PackageCheck className="mb-3 size-5 text-primary" aria-hidden="true" />
          <dt className="text-sm text-muted-foreground">Medication saved</dt>
          <dd className="mt-1 break-words text-2xl font-semibold tabular-nums">
            {impact ? numberFormat.format(impact.packsSaved) : "—"}
          </dd>
          <p className="mt-1 text-xs text-muted-foreground">Packs kept from expiry waste</p>
        </div>
        <div className="min-w-0 rounded-md bg-muted p-4">
          <Leaf className="mb-3 size-5 text-chart-2" aria-hidden="true" />
          <dt className="text-sm text-muted-foreground">Disposal emissions avoided</dt>
          <dd className="mt-1 break-words text-2xl font-semibold tabular-nums">
            {impact ? numberFormat.format(impact.disposalEmissionsAvoidedKg) : "—"}
          </dd>
          <p className="mt-1 text-xs text-muted-foreground">
            kg CO₂e · hypothetical, disposal only
          </p>
        </div>
        <div className="min-w-0 rounded-md bg-muted p-4">
          <DollarSign className="mb-3 size-5 text-chart-3" aria-hidden="true" />
          <dt className="text-sm text-muted-foreground">Buyer savings (USD)</dt>
          <dd className="mt-1 break-words text-2xl font-semibold tabular-nums">
            {impact ? dollarFormat.format(impact.buyerSavingsUsd) : "—"}
          </dd>
          <p className="mt-1 text-xs text-muted-foreground">Compared with the assumed full price</p>
        </div>
      </dl>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="stock-packs" className="text-sm font-medium">
            Packs at risk of expiry
          </label>
          <Input
            id="stock-packs"
            type="number"
            min="0"
            step="1"
            value={fields.packsAtRisk}
            onChange={(event) => setFields({ ...fields, packsAtRisk: event.target.value })}
          />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span id="stock-rescue-label" className="text-sm font-medium">
              Used safely before expiry
            </span>
            <span className="text-sm tabular-nums">{rescuedPercent}%</span>
          </div>
          <Slider
            aria-labelledby="stock-rescue-label"
            min={0}
            max={100}
            step={1}
            value={[rescuedPercent]}
            onValueChange={(values) => setRescuedPercent(values[0] ?? 0)}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="stock-price" className="text-sm font-medium">
            Assumed full price per pack (USD)
          </label>
          <Input
            id="stock-price"
            type="number"
            min="0"
            step="0.01"
            value={fields.pricePerPackUsd}
            onChange={(event) => setFields({ ...fields, pricePerPackUsd: event.target.value })}
          />
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span id="stock-discount-label" className="text-sm font-medium">
              Assumed buyer discount
            </span>
            <span className="text-sm tabular-nums">{discountPercent}%</span>
          </div>
          <Slider
            aria-labelledby="stock-discount-label"
            min={0}
            max={100}
            step={1}
            value={[discountPercent]}
            onValueChange={(values) => setDiscountPercent(values[0] ?? 0)}
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="stock-emissions" className="text-sm font-medium">
            Placeholder disposal factor (kg CO₂e per pack)
          </label>
          <Input
            id="stock-emissions"
            type="number"
            min="0"
            step="0.01"
            className="sm:max-w-xs"
            value={fields.disposalKgCo2ePerPack}
            onChange={(event) =>
              setFields({ ...fields, disposalKgCo2ePerPack: event.target.value })
            }
          />
        </div>
      </div>
      {!impact && (
        <p role="alert" className="text-sm text-destructive">
          Enter non-negative values and a whole number of packs to see the scenario.
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        Scenario on fictional stock using placeholder assumptions, not the country dataset. These
        are not measured savings or real-world environmental evidence.
      </p>
      <details className="text-sm">
        <summary className="cursor-pointer font-medium">Assumptions and calculation</summary>
        <div className="mt-3 space-y-2 text-muted-foreground">
          <p>
            The example assumes 10,000 packs, 60% used before expiry, a $10 full price, a 40%
            discount, and 0.1 kg CO₂e of disposal emissions per pack. All five values are fictional.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Packs saved = packs at risk × percentage used before expiry, rounded down to whole
              packs.
            </li>
            <li>Disposal emissions avoided = packs saved × the placeholder disposal factor.</li>
            <li>Buyer savings in USD = packs saved × full price per pack × discount percentage.</li>
          </ul>
          <p>
            This assumes each saved pack would otherwise have expired and been disposed of, and
            replaces a full-price purchase. It excludes production, transport, storage, packaging
            changes, and operating costs; it is not a net environmental benefit or pharmacy profit
            estimate.
          </p>
          <p>
            Only in-date stock verified by a pharmacist and permitted under local rules could be
            considered. The listings below are unrelated fictional examples; no stock can be
            ordered.
          </p>
        </div>
      </details>
    </section>
  );
}
