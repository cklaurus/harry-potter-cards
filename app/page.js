import CardList from "@/components/CardList";

export default function Home() {
  return (
    <div className="max-w-[1176px] mx-auto px-6 py-16">
      <h1
        className="font-cinzel text-3xl md:text-[40px]
        font-bold text-[#D4AF37] mb-8"
      >
        Harry Potter Characters
      </h1>

      <CardList />
    </div>
  );
}