import type { Programme } from "../types";

export function ProgrammeCard({ programme }: { programme: Programme }) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="overflow-hidden h-48">
        <img src={programme.imageUrl} alt={programme.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-6">
        <p className="text-xs font-bold tracking-widest uppercase text-[#D63384] mb-2">{programme.tag}</p>
        <h3 className="font-semibold text-lg text-gray-900 mb-2">{programme.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{programme.description}</p>
        <div className="flex flex-wrap gap-2">
          {programme.chips.map((chip, i) => (
            <span key={chip} className={`text-xs font-semibold px-3 py-1 rounded-full ${i % 2 === 0 ? "bg-[#4A6FA5]/10 text-[#4A6FA5]" : "bg-[#D63384]/10 text-[#D63384]"}`}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}