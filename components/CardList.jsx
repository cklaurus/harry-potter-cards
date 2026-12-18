"use client";

import { useEffect, useState, useRef } from "react";
import axios from "axios";
import Card from "./Card";

export default function CardList() {
  const [characters, setCharacters] = useState([]);
  const [house, setHouse] = useState("");
  const [gender, setGender] = useState("");
  const [search, setSearch] = useState("");
  const [imagesOnly, setImagesOnly] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const listRef = useRef(null);
  const charactersPerPage = 12;

  useEffect(() => {
    const controller = new AbortController();

    async function getCharacters() {
      try {
        const response = await axios.get(
          "https://hp-api.onrender.com/api/characters",
          { signal: controller.signal }
        );

        setCharacters(response.data);
      } catch (error) {
        if (!axios.isCancel(error)) {
          setError("Unable to load characters. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getCharacters();

    return () => controller.abort();
  }, []);

  // Filter characters based on user selections
  const filteredCharacters = characters.filter((character) => {
    return (
      (!house || character.house === house) &&
      (!gender || character.gender === gender) &&
      (!imagesOnly || character.image?.trim()) &&
      character.name.toLowerCase().includes(search.trim().toLowerCase())
    );
  });

  // Calculate pagination
  const totalPages = Math.ceil(
    filteredCharacters.length / charactersPerPage
  );

  const startIndex = (currentPage - 1) * charactersPerPage;
  const endIndex = startIndex + charactersPerPage;

  const currentCharacters = filteredCharacters.slice(
    startIndex,
    endIndex
  );

  function changePage(page) {
    setCurrentPage(page);

    listRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function resetFilters() {
    setHouse("");
    setGender("");
    setSearch("");
    setImagesOnly(true);
    setCurrentPage(1);
  }

  const inputStyles =
    "bg-[#1E293B] border border-[#334155] rounded-lg px-4 py-3 text-[#F8FAFC] focus:outline-none focus:border-[#D4AF37]";

  const buttonStyles =
    "bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg px-5 py-3 hover:bg-[#E5C158] transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

  if (loading) {
    return (
      <p className="text-center text-[#D4AF37] py-12">
        Loading characters...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-400 py-12">
        {error}
      </p>
    );
  }

  return (
    <div ref={listRef} className="scroll-mt-6">
      {/* Search and filters */}
      <div className="flex flex-col lg:flex-row gap-4 mb-5">

        <input
          type="search"
          aria-label="Search characters"
          placeholder="Search characters..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setCurrentPage(1);
          }}
          className={`${inputStyles} flex-1 min-w-0`}
        />

        <select
          aria-label="Filter by house"
          value={house}
          onChange={(event) => {
            setHouse(event.target.value);
            setCurrentPage(1);
          }}
          className={inputStyles}
        >
          <option value="">All Houses</option>
          <option value="Gryffindor">Gryffindor</option>
          <option value="Slytherin">Slytherin</option>
          <option value="Ravenclaw">Ravenclaw</option>
          <option value="Hufflepuff">Hufflepuff</option>
        </select>

        <select
          aria-label="Filter by gender"
          value={gender}
          onChange={(event) => {
            setGender(event.target.value);
            setCurrentPage(1);
          }}
          className={inputStyles}
        >
          <option value="">All Genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <button
          onClick={resetFilters}
          className={buttonStyles}
        >
          Reset Filters
        </button>
      </div>

      {/* Character count and image filter */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4 mb-6">
        <p className="text-[#94A3B8]" aria-live="polite">
          {filteredCharacters.length > 0
            ? `Showing ${startIndex + 1}–${Math.min(
                endIndex,
                filteredCharacters.length
              )} of ${filteredCharacters.length} characters`
            : "0 characters found"}
        </p>

        <label className="flex items-center gap-2 text-[#E2E8F0] cursor-pointer">
          <input
            type="checkbox"
            checked={imagesOnly}
            onChange={(event) => {
              setImagesOnly(event.target.checked);
              setCurrentPage(1);
            }}
            className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
          />
          Show only characters with images
        </label>
      </div>

      {/* Character grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentCharacters.map((character) => (
          <Card key={character.id} character={character} />
        ))}
      </div>

      {/* Empty search results */}
      {filteredCharacters.length === 0 && (
        <div className="text-center py-16">
          <h2 className="font-cinzel text-2xl text-[#D4AF37] mb-3">
            No Characters Found
          </h2>

          <p className="text-[#94A3B8]">
            Try adjusting your search or filters.
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Character pagination"
          className="flex flex-wrap justify-center items-center gap-4 mt-12"
        >
          <button
            onClick={() => changePage(currentPage - 1)}
            disabled={currentPage === 1}
            className={buttonStyles}
          >
            Previous
          </button>

          <span className="text-[#E2E8F0] font-semibold">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => changePage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={buttonStyles}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}