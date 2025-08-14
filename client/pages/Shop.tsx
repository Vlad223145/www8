import { Link } from "react-router-dom";
import { getAllProducts } from "@shared/products";
import { useEffect, useRef, useCallback, useMemo } from "react";
import Navigation from "../components/Navigation";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Shop() {
  const products = getAllProducts();
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry, index) => {
        if (
          entry.isIntersecting &&
          entry.target instanceof HTMLElement &&
          !entry.target.getAttribute("data-animated")
        ) {
          setTimeout(() => {
            if (entry.target instanceof HTMLElement) {
              entry.target.classList.add("animate-in");
              entry.target.setAttribute("data-animated", "true");
            }
          }, index * 100);
        }
      });
    },
    [],
  );

  const observerOptions = useMemo(
    () => ({
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px",
    }),
    [],
  );

  useEffect(() => {
    // Prevent auto-scroll
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.warn("Scroll error:", error);
    }

    let observer: IntersectionObserver | null = null;
    const elementsToObserve: Element[] = [];

    try {
      observer = new IntersectionObserver(handleIntersection, observerOptions);

      // Observe hero section
      if (
        heroRef.current &&
        heroRef.current instanceof HTMLElement &&
        !heroRef.current.getAttribute("data-animated")
      ) {
        observer.observe(heroRef.current);
        elementsToObserve.push(heroRef.current);
      }

      // Observe product cards
      const productCards = gridRef.current?.querySelectorAll(".product-card");
      productCards?.forEach((card) => {
        if (
          card instanceof HTMLElement &&
          !card.getAttribute("data-animated")
        ) {
          observer!.observe(card);
          elementsToObserve.push(card);
        }
      });
    } catch (error) {
      console.warn("IntersectionObserver failed to initialize:", error);
    }

    return () => {
      if (observer) {
        try {
          elementsToObserve.forEach((el) => {
            if (el && observer) {
              observer.unobserve(el);
            }
          });
          observer.disconnect();
        } catch (error) {
          console.warn("Error cleaning up IntersectionObserver:", error);
        }
      }
    };
  }, [handleIntersection, observerOptions]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="max-w-[2560px] mx-auto p-2 md:p-4 pt-20 md:pt-32 space-y-4">
        {/* Hero Header */}
        <section
          ref={heroRef}
          className="bg-koffee-purple rounded-3xl py-16 md:py-28 px-8 md:px-28 text-center opacity-0 translate-y-4 transition-all duration-700 ease-out"
        >
          <div className="pt-4 md:pt-10">
            <h1 className="text-white font-archivo text-[80px] md:text-[175px] font-semibold leading-[85px] md:leading-[190px] tracking-[-3px] md:tracking-[-7px] mb-2">
              SHOP
            </h1>
            <p className="text-white font-inter text-[18px] md:text-[34px] font-bold leading-[22px] md:leading-[40px] tracking-[-0.5px] md:tracking-[-1.02px]">
              Goodness to your doorstep.
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="bg-koffee-gray rounded-3xl p-2 md:p-4">
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 p-2 md:p-4"
          >
            {products.map((product, index) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="product-card opacity-0 translate-y-4 transition-all duration-500 ease-out group"
              >
                <div className="bg-white rounded-2xl overflow-hidden transform group-hover:scale-[1.02] group-hover:shadow-xl transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 md:p-6">
                    <div className="mb-2">
                      <h3 className="text-koffee-dark-blue font-inter text-sm md:text-base font-bold leading-5 md:leading-6 mb-1">
                        {product.name}
                      </h3>
                      <p className="text-koffee-text-gray text-xs md:text-sm font-normal leading-5 md:leading-6 mb-3">
                        {product.description}
                      </p>
                      <div className="bg-koffee-green/20 text-koffee-dark-blue px-2 md:px-3 py-1 rounded-full inline-block">
                        <span className="text-xs md:text-sm font-semibold">
                          Free Sample
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {product.tastingNotes
                        .slice(0, 2)
                        .map((note, noteIndex) => (
                          <span
                            key={noteIndex}
                            className="text-[10px] md:text-xs bg-koffee-green/20 text-koffee-dark-blue px-2 py-1 rounded-full"
                          >
                            {note}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Newsletter />
        <Footer />
      </main>
    </div>
  );
}
