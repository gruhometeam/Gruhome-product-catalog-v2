import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="flex items-center w-full px-4 bg-[#F4ECD8]">
      <Search className="h-5 w-5 text-[#2B2B2B]/30 mr-3 flex-shrink-0" />
      <input
        type="text"
        className="flex-1 py-4 bg-transparent text-[#2B2B2B] placeholder-[#2B2B2B]/30 focus:outline-none text-[16px] font-medium"
        placeholder={placeholder || "Search..."}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
