"use client";
import { useQuiz } from "@/app/context/QuizContext";
import Link from "next/link";
import { useEffect, useState } from "react";

const page = () => {
  const { clearAnswers, answers } = useQuiz();
  const [wishList, setWishList] = useState<Set<number>>(new Set());
  const [products, setProducts] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(0);

  const getItemWidth = () => {
    if (typeof window === "undefined") return 374;
    const isMobile = window.innerWidth < 640;
    return isMobile ? 280 + 16 : 350 + 24;
  };

  const getItemsPerPage = () => {
    if (typeof window === "undefined") return 3;
    const width = window.innerWidth;
    if (width < 640) return 1;
    if (width < 1024) return 2;
    return 3;
  };

  useEffect(() => {
    async function getProducts() {
      const res = await fetch(
        "https://jeval.com.au/collections/hair-care/products.json?page=1",
        { cache: "no-store" }
      );
      const data = await res.json();
      setProducts(data.products);
    }
    const saveWishList = localStorage.getItem("proudctsWishList");
    if (saveWishList) {
      setWishList(new Set(JSON.parse(saveWishList)));
    }
    getProducts();
  }, []);

  const handleWishList = (productId: number) => {
    const newWishList = new Set(wishList);
    if (wishList.has(productId)) {
      newWishList.delete(productId);
    } else {
      newWishList.add(productId);
    }
    setWishList(newWishList);
    localStorage.setItem("proudctsWishList", JSON.stringify([...newWishList]));
  };

  const userAnswers = Object.values(answers).map((item) => item.toLowerCase());
  const matchedProducts = products.filter((product) => {
    const searchable = (
      product.title +
      " " +
      product.body_html +
      " " +
      product.tags.join(" ")
    ).toLowerCase();
    return userAnswers.some((ans) => searchable.includes(ans));
  });
  const finalProducts = matchedProducts.length > 0 ? matchedProducts : products;
  const sortedProducts = [...finalProducts].sort((a, b) => {
    const aWishListed = wishList.has(a.id);
    const bWishListed = wishList.has(b.id);
    if (aWishListed && !bWishListed) return -1;
    if (!aWishListed && bWishListed) return 1;
    return 0;
  });

  const handleScroll = (direction: "left" | "right") => {
    const container = document.querySelector(
      ".results .content > div"
    ) as HTMLElement;

    const itemWidth = getItemWidth();
    const itemsPerPage = getItemsPerPage();
    const scrollAmount = itemWidth * itemsPerPage;

    if (direction === "left") {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const container = document.querySelector(
      ".results .content > div"
    ) as HTMLElement;

    const handleScrollUpdate = () => {
      if (container) {
        const scrollLeft = container.scrollLeft;
        const itemWidth = getItemWidth();
        const itemsPerPage = getItemsPerPage();
        const page = Math.round(scrollLeft / (itemWidth * itemsPerPage));
        const totalPages = Math.ceil(
          (sortedProducts.length + 1) / itemsPerPage
        );
        setCurrentPage(Math.min(page, totalPages - 1));
      }
    };

    const handleResize = () => {
      handleScrollUpdate();
    };

    if (container) {
      container.addEventListener("scroll", handleScrollUpdate);
      window.addEventListener("resize", handleResize);
      handleScrollUpdate();
    }

    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScrollUpdate);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [sortedProducts.length]);

  const totalPages = Math.ceil((sortedProducts.length + 1) / getItemsPerPage());

  return (
    <div className="results">
      <div className="results-text ">
        <div className="results-text-mask">
          <div className="flex text-white items-center justify-center flex-col max-w-[583px] text-center gap-8">
            <h1>Build you everyday self care routine.</h1>
            <p>
              Perfect for if you're looking for soft, nourished skin, our
              moisturizing body washes are made with skin-natural nutrients that
              work with your skin to replenish moisture. With a light formula,
              the bubbly lather leaves your skin feeling cleansed and cared for.
              And by choosing relaxing fragrances you can add a moment of calm
              to the end of your day.
            </p>
            <Link
              className="border border-white p-[10px_60px] rounded-lg"
              onClick={() => clearAnswers()}
              href={"/quiz/1"}
            >
              Retake the quiz
            </Link>
          </div>
        </div>
      </div>
      <div className="relative content -mt-20 w-full md:max-w-[740px] xl:max-w-[1122px] mx-auto px-4 sm:px-8 lg:px-0">
        <button
          className="absolute -left-2 sm:left-0 lg:-left-2 top-1/2 -translate-y-1/2 sm:-translate-x-full lg:-translate-x-1/2 bg-[rgba(238,247,251,1)] p-3 sm:p-5 rounded-full z-10 shadow-lg hover:bg-[rgba(228,237,241,1)] transition-colors"
          aria-label="Previous"
          onClick={() => handleScroll("left")}
        >
          <svg
            width="20"
            height="20"
            className="sm:w-6 sm:h-6"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div className="flex relative gap-4 sm:gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth">
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg p-6 sm:p-8 min-w-[280px] sm:min-w-[350px] w-[280px] sm:w-[350px] h-[380px] sm:h-[420px] bg-[rgba(238,247,251,1)] shrink-0">
            <h2 className="text-lg sm:text-xl font-semibold mb-2">
              Daily routine
            </h2>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              Perfect for if you're looking for soft, nourished skin, our
              moisturizing body washes are made with skin-natural nutrients that
              work with your skin to replenish moisture. With a light formula,
              the bubbly lather leaves your skin feeling cleansed and cared for.
              And by choosing relaxing fragrances you can add a moment of calm
              to the end of your day.
            </p>
          </div>

          {sortedProducts.map((product, index) => (
            <div
              className="min-w-[280px] sm:min-w-[350px] w-[280px] sm:w-[350px] h-[380px] sm:h-[420px] flex flex-col items-center justify-between text-center bg-white rounded-lg shrink-0 p-4 sm:p-6"
              key={index}
            >
              <div className="relative w-full flex-1 flex items-center justify-center">
                <img
                  src={product.images[0].src}
                  alt={product.title}
                  className="max-w-full max-h-[240px] sm:max-h-[280px] object-contain select-none"
                />
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill={wishList.has(product.id) ? "#FF6B6B" : "none"}
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute top-0 right-0 cursor-pointer hover:scale-110 transition-transform sm:w-6 sm:h-6"
                  onClick={() => handleWishList(product.id)}
                >
                  <path
                    d="M12 21L10.55 19.7C8.86667 18.1833 7.475 16.875 6.375 15.775C5.275 14.675 4.4 13.6875 3.75 12.8125C3.1 11.9375 2.64583 11.1333 2.3875 10.4C2.12917 9.66666 2 8.91666 2 8.14999C2 6.58333 2.525 5.27499 3.575 4.22499C4.625 3.17499 5.93333 2.64999 7.5 2.64999C8.36667 2.64999 9.19167 2.83333 9.975 3.19999C10.7583 3.56666 11.4333 4.08333 12 4.74999C12.5667 4.08333 13.2417 3.56666 14.025 3.19999C14.8083 2.83333 15.6333 2.64999 16.5 2.64999C18.0667 2.64999 19.375 3.17499 20.425 4.22499C21.475 5.27499 22 6.58333 22 8.14999C22 8.91666 21.8708 9.66666 21.6125 10.4C21.3542 11.1333 20.9 11.9375 20.25 12.8125C19.6 13.6875 18.725 14.675 17.625 15.775C16.525 16.875 15.1333 18.1833 13.45 19.7L12 21Z"
                    strokeWidth="1.5"
                    stroke={wishList.has(product.id) ? "#FF6B6B" : "#1C2635"}
                  />
                </svg>
              </div>

              <div className="mt-4">
                <h2 className="text-sm sm:text-base font-normal mb-1">
                  {product.title}
                </h2>
                <h3 className="text-base sm:text-lg font-normal">
                  ${product.variants[0].price}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <button
          className="absolute -right-2 sm:right-0 lg:-right-2 top-1/2 -translate-y-1/2 sm:translate-x-full lg:translate-x-1/2 bg-[rgba(238,247,251,1)] p-3 sm:p-5 rounded-full z-10 shadow-lg hover:bg-[rgba(228,237,241,1)] transition-colors"
          aria-label="Next"
          onClick={() => handleScroll("right")}
        >
          <svg
            width="20"
            height="20"
            className="sm:w-6 sm:h-6"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentPage === index
                ? "bg-blue-500"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to page ${index + 1}`}
            onClick={() => {
              const container = document.querySelector(
                ".results .content > div"
              ) as HTMLElement;
              const itemWidth = getItemWidth();
              const itemsPerPage = getItemsPerPage();
              const scrollAmount = itemWidth * itemsPerPage * index;
              container.scrollTo({ left: scrollAmount, behavior: "smooth" });
              setCurrentPage(index);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default page;
