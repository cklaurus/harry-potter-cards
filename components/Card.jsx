import Image from "next/image";

const houseColors = {
  Gryffindor: "text-[#F87171]",
  Slytherin: "text-[#4ADE80]",
  Ravenclaw: "text-[#60A5FA]",
  Hufflepuff: "text-[#FACC15]",
};

export default function Card({ character }) {
  return (
    <article
      className="bg-[#1E293B] border border-[#334155]
      rounded-2xl p-5 shadow-lg flex flex-col gap-4
      hover:bg-[#263449] hover:border-[#D4AF37]
      hover:ring-1 hover:ring-[#D4AF37]
      transition-all duration-200 ease-out"
    >
      <div className="relative w-full h-60 rounded-lg overflow-hidden bg-[#334155]">
        {character.image ? (
          <Image
            src={character.image}
            alt={character.name}
            fill
            unoptimized
            className="object-cover object-[center_25%]"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="font-cinzel text-[#D4AF37] text-xl">
              Image Unavailable
            </span>
          </div>
        )}
      </div>

      <h2 className="font-cinzel font-bold text-[22px] text-[#F8FAFC]">
        {character.name}
      </h2>

      <div className="flex flex-col gap-4 text-[#E2E8F0]">
        <p>
          <span className="font-semibold">House: </span>
          <span
            className={`font-semibold ${
              houseColors[character.house] || "text-[#94A3B8]"
            }`}
          >
            {character.house || "Unknown"}
          </span>
        </p>

        <p className="capitalize">
          <span className="font-semibold">Gender: </span>
          {character.gender || "Unknown"}
        </p>

        <p className="capitalize">
          <span className="font-semibold">Species: </span>
          {character.species || "Unknown"}
        </p>
      </div>
    </article>
  );
}