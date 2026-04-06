import React, { Suspense, useEffect, useState } from "react";
import { treatments, Treatment } from "@/data/treatments";
import TreatmentCard from "@/components/TreatmentCard";
import BookingSheet from "@/components/BookingSheet";
import { treatmentApi, useGetAllTreatmentsQuery } from "@/services/treatment";
import { useGetTreatmentsCategoryQuery } from "@/services/treatment";
import CircularDeterminate from "@/components/common/Loader";
import ErrorState from "@/components/common/Error";



const BlogSection =React.lazy (() => import("@/components/BlogSection"));


const Index = () => {


  const { data: categoryResponse, isError: categoryError, isLoading: categoryLoading } = useGetTreatmentsCategoryQuery();
  const { data: treatmentsData, isError: treatmentsError, isLoading: treatmentsLoading } = useGetAllTreatmentsQuery();

  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  // scrolling state 
  const [isScrolling , setIsScrolling] = useState(false);



  const filtered = activeCategory === "All" ? treatmentsData : treatmentsData?.data?.filter((t) => t.categoryName === activeCategory);

  const treatmentCategories = ["All", ...(categoryResponse?.map((cat) => cat.name) || [])];
  const categories = treatmentCategories?.map((name, index) => ({
    id: index,
    name
  })) || [];

  console.log("Categories:", categories);

  console.log("Filtered Treatments:", filtered);


  // Handle  Scrolling to load blog section
 
  useEffect(() => { 
  const handleScroll = () => {
    if (window.scrollY > 600) {
      setIsScrolling(true);
      window.removeEventListener("scroll", handleScroll); // ✅ stop listening
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll); // ✅ cleanup
}, []);

console.log("Is Scrolling:", isScrolling);


  if (categoryLoading || treatmentsLoading) {
    return <CircularDeterminate />;
  }

  if (categoryError || treatmentsError) {
    return <ErrorState message="Failed to load treatment " onRetry={() => useGetTreatmentsCategoryQuery()} />;
  }
  

  


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-base font-medium tracking-tight text-foreground">Claro Clinic</h1>
          </div>
          <span className="text-[11px] font-medium uppercase tracking-wider text-accent">Treatments</span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12">
        <h2 className="text-4xl font-medium tracking-tighter text-foreground text-balance">
          Clinical excellence,<br />scheduled at your convenience.
        </h2>
        <p className="text-[15px] text-muted-foreground leading-relaxed mt-4 max-w-lg">
          Browse our treatments and book your session in under a minute. Same-day availability for select services.
        </p>
      </section>

      {/* Filters */}
      <section className="max-w-5xl mx-auto px-6 pb-8">
        <div className="flex gap-2">
          {categories?.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-3.5 py-1.5 rounded-[8px] text-[13px] font-medium transition-all duration-150 active:scale-95 ${activeCategory === cat.name
                ? "bg-primary text-primary-foreground shadow-base"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {( activeCategory === "All" ? filtered?.data : filtered )?.map((t) => (
            <TreatmentCard key={t.id} treatment={t} onSelect={setSelectedTreatment} />
          ))}
        </div>

         {/* Blog Section */}

         <Suspense fallback= {<div className="text-center py-10"><CircularDeterminate /></div>}>
             { isScrolling && <BlogSection /> }
         </Suspense>
      </section>
     

      {/* Booking Sheet */}
      <BookingSheet treatment={selectedTreatment} onClose={() => setSelectedTreatment(null)} />
    </div>
  );
};

export default Index;
