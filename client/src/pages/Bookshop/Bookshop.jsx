
import { useState } from "react";

import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

import BookshopHero from "../../components/bookshop/BookshopHero";
import BookFilters from "../../components/bookshop/BookFilters";
import BookGrid from "../../components/bookshop/BookGrid";

function Bookshop() {
  const [category, setCategory] = useState("All Books");
  const [search, setSearch] = useState("");

  return (
    <div className="app">
      <Navbar />

      <main>
        <BookshopHero />

        <BookFilters
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
        />

        <BookGrid
          category={category}
          search={search}
        />
      </main>

      <Footer />
    </div>
  );
}

export default Bookshop;
