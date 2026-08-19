import axios from "axios";
import {
  BookCheck,
  BookOpen,
  Clock,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";

const Dashboard = () => {
  const [totalBooks, setTotalBooks] = useState(0);
  const [availableBooks, setAvailableBooks] = useState(0);
  const [borrowedBooks, setBorrowedBooks] = useState(0);
  const [topBookName, setTopBookName] = useState("—");
  const [topBookCount, setTopBookCount] = useState(0);

  const getStats = async () => {
    try {
      const bookRes = await axios({
        url: "http://localhost:8000/book",
        method: "get",
      });

      const books = bookRes.data.result;

      const borrowRes = await axios({
        url: "http://localhost:8000/borrow",
        method: "get",
      });

      const borrows = borrowRes.data.result;

      setTotalBooks(books.length);

      setAvailableBooks(
        books.filter((b) => b.status === "available").length
      );

      setBorrowedBooks(
        books.filter((b) => b.status === "borrowed").length
      );

      const borrowCounts = {};

      borrows.forEach((record) => {
        borrowCounts[record.bookTitle] =
          (borrowCounts[record.bookTitle] || 0) + 1;
      });

      const borrowEntries = Object.entries(borrowCounts);

      if (borrowEntries.length > 0) {
        const [bestTitle, bestCount] = borrowEntries.reduce(
          (best, current) =>
            current[1] > best[1] ? current : best
        );

        setTopBookName(bestTitle);
        setTopBookCount(bestCount);
      } else {
        setTopBookName("—");
        setTopBookCount(0);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getStats();
  }, []);

  const availabilityRate =
    totalBooks > 0
      ? Math.round((availableBooks / totalBooks) * 100)
      : 0;

  const STATS = [
    {
      label: "Total Books",
      value: String(totalBooks),
      sub: "titles in the collection",
      icon: BookOpen,
      accent: "pink",
    },
    {
      label: "Available Books",
      value: String(availableBooks),
      sub: "ready to borrow now",
      icon: BookCheck,
      accent: "emerald",
    },
    {
      label: "Currently Borrowed",
      value: String(borrowedBooks),
      sub: "checked out on loan",
      icon: Clock,
      accent: "amber",
    },
  ];

  const ACCENTS = {
    pink: {
      badge:
        "bg-pink-100 text-pink-600 group-hover:bg-sky-500 group-hover:text-white",
      code: "text-pink-400",
      bar: "bg-pink-400",
    },
    emerald: {
      badge:
        "bg-emerald-100 text-emerald-600 group-hover:bg-sky-500 group-hover:text-white",
      code: "text-emerald-400",
      bar: "bg-emerald-400",
    },
    amber: {
      badge:
        "bg-amber-100 text-amber-600 group-hover:bg-sky-500 group-hover:text-white",
      code: "text-amber-400",
      bar: "bg-amber-400",
    },
  };

  return (
    <div className="min-h-screen relative">
      {/* Fixed background */}
      <div
        className="fixed inset-0 -z-10 bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/inside.jpg')",
          backgroundSize: "100% 100%",
        }}
      />

      <Navbar />

      <div className="pt-[76px]">
        <div className="px-8 py-10 max-w-6xl mx-auto">
          {/* Hero */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase text-black-600 bg-white rounded-full px-3 py-1 mb-4">
              <Sparkles size={12} strokeWidth={2.5} />
              Quiet minds, loud dreams
            </span>

            <h1 className="text-black-900 text-[32px] font-bold leading-tight mb-2 tracking-tight">
              Welcome back to your library.
            </h1>

            <p className="text-black-700/70 text-sm">
              See what's being borrowed, what readers are discovering,
              and what's trending across the NiniBooks catalog — all at
              a glance.
            </p>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {STATS.map(
              ({ label, value, sub, icon: Icon, accent }) => {
                const a = ACCENTS[accent];

                return (
                  <div
                    key={label}
                    className="group relative bg-white border border-sky-100 rounded-2xl p-7 flex flex-col gap-5 shadow-sm shadow-sky-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-200/60"
                  >
                    <div
                      className={`absolute top-0 left-7 h-1 w-10 rounded-b-full ${a.bar}`}
                    />

                    <div className="flex items-start justify-between">
                      <div>
                        <span
                          className={`block text-[11px] font-mono tracking-wider ${a.code} mb-1.5`}
                        >
                          STAT
                        </span>

                        <span className="text-black/70 text-[13px] font-medium">
                          {label}
                        </span>
                      </div>

                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center transition-colors duration-300 ${a.badge}`}
                      >
                        <Icon size={24} strokeWidth={2} />
                      </div>
                    </div>

                    <div>
                      <div className="text-black text-4xl font-serif font-bold leading-tight">
                        {value}
                      </div>

                      <div className="text-black/60 text-[13px] mt-1.5">
                        {sub}
                      </div>
                    </div>
                  </div>
                );
              }
            )}
          </div>

          {/* Most popular book */}
          <div className="relative overflow-hidden bg-white border border-sky-100 rounded-2xl p-9 mt-6 shadow-sm shadow-pink-100/50">
            <Star
              size={200}
              strokeWidth={0.75}
              className="absolute -right-8 -bottom-10 text-black/5 rotate-12"
            />

            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="text-black/70 text-[13px] font-medium mb-1.5">
                  Most Popular Book
                </div>

                <div className="text-black font-serif text-3xl font-bold leading-snug max-w-md">
                  {topBookName}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="w-14 h-14 rounded-xl bg-pink-100 border border-pink-100 flex items-center justify-center text-pink-600">
                  <Star
                    size={24}
                    strokeWidth={2}
                    fill="currentColor"
                  />
                </div>

                <div>
                  <div className="text-black text-3xl font-serif font-bold leading-tight">
                    {topBookCount}
                  </div>

                  <div className="text-black/60 text-xs">
                    times borrowed
                  </div>
                </div>
              </div>
            </div>

            {totalBooks > 0 && (
              <div className="relative mt-7 pt-6 border-t border-sky-100">
                <div className="flex items-center justify-between text-[13px] text-black/70 mb-2">
                  <span>Collection availability</span>

                  <span className="font-semibold text-black">
                    {availabilityRate}%
                  </span>
                </div>

                <div className="h-2 rounded-full bg-sky-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300 transition-all duration-700"
                    style={{
                      width: `${availabilityRate}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;