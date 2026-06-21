interface Props {
  name?: string;
  defaultValue?: string;
  placeholder?: string;
}

export default function SearchBar({
  name = "search",
  defaultValue = "",
  placeholder = "Search",
}: Props) {
  return (
    <input
      name={name}
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="
        w-full
        rounded-lg
        border
        border-white/10
        bg-white/5
        px-4
        py-3
        text-sm
        text-white
        outline-none
        placeholder:text-gray-500
        focus:border-red-500
        focus:ring-2
        focus:ring-red-500/30
      "
    />
  );
}
