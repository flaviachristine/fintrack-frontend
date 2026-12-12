import { ChevronLeft, ChevronRight } from "lucide-react";
import { addMonths, formatMonthLabel } from "../utils/month";

type MonthPickerProps = {
  value: string
  onChange: (month: string) =>void
};

export function MonthPicker({ value, onChange }: MonthPickerProps) {
  return (
    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-4">

      <button
        onClick={() => onChange(addMonths(value, -1))}
        className="p-1 rounded-md text-gray-500 hover:bg-gray-100"
      >
        <ChevronLeft size={20}/>
      </button>

      <span className="font-semibold min-w-46 text-center">
        {formatMonthLabel(value)}
      </span>

      <button onClick={() => onChange(addMonths(value, + 1))} className="p-1 rounded-md text-gray-500 hover:bg-gray-100">
        <ChevronRight size={20}/>
      </button>

    </div>
  );
}