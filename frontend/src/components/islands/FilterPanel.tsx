interface Option {
  label: string;
  value: string;
}

interface Props {
  name: string;
  label: string;
  value?: string;
  options: Option[];
}

export default function FilterPanel({
  name,
  label,
  value = "",
  options,
}: Props) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-gray-300">
        {label}
      </span>
      <select
        name={name}
        defaultValue={value}
        className="
          w-full
          rounded-lg
          border
          border-white/10
          bg-[#0B0B0B]
          px-4
          py-3
          text-sm
          text-white
          outline-none
          focus:border-red-500
          focus:ring-2
          focus:ring-red-500/30
        "
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
