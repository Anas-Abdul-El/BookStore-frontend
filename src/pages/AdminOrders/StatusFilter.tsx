import { ORDER_STATUSES, type OrderStatus } from "../../types/index.ts";

interface Props {
  value: OrderStatus | undefined;
  onChange: (status: OrderStatus | undefined) => void;
}

export default function StatusFilter({ value, onChange }: Props) {
  const options: (OrderStatus | undefined)[] = [undefined, ...ORDER_STATUSES];
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {options.map((status) => {
        const active = value === status;
        return (
          <button
            key={status ?? "all"}
            onClick={() => onChange(status)}
            className={`rounded-full border px-3 py-1 text-sm capitalize transition-colors ${
              active ? "border-ink bg-ink text-white" : "border-stone-300 bg-white text-stone-600 hover:border-stone-400"
            }`}
          >
            {status ?? "All"}
          </button>
        );
      })}
    </div>
  );
}
