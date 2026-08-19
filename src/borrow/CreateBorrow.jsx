import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar";

const CreateBorrow = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [bookId, setBookId] = useState("");
  const [borrowerName, setBorrowerName] = useState("");
  const [borrowerPhone, setBorrowerPhone] = useState("");
  const [dueDate, setDueDate] = useState("");

  const getBooks = async () => {
    try {
      const result = await axios({
        url: "http://localhost:8000/book",
        method: "get",
      });

      const availableOnly = result.data.result.filter(
        (b) => b.status === "available"
      );

      setBooks(availableOnly);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load books");
    }
  };

  useEffect(() => {
    getBooks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selected = books.find((b) => b._id === bookId);

    if (!selected) {
      toast.error("Please select a book");
      return;
    }

    const data = {
      bookId: selected._id,
      bookTitle: selected.title,
      borrowerName,
      borrowerPhone,
      dueDate,
    };

    try {
      await axios({
        url: "http://localhost:8000/borrow",
        method: "post",
        data: data,
      });

      await axios({
        url: `http://localhost:8000/book/${selected._id}`,
        method: "patch",
        data: {
          status: "borrowed",
        },
      });

      toast.success("Book Borrowed Successfully");
      navigate("/borrow");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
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
        <div className="px-8 py-10 max-w-3xl mx-auto">
          <h1 className="text-black text-2xl font-bold mb-1.5">
            Borrow a Book
          </h1>

          <p className="text-black/70 text-sm mb-8">
            Record a new book borrow.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-sky-100 rounded-xl p-6 w-full shadow-sm shadow-sky-100/50"
          >
            {/* Book */}
            <div className="mb-5">
              <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                Book
              </label>

              <select
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
                className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors focus:border-sky-400"
              >
                <option value="">Select a book</option>

                {books.map((b) => (
                  <option key={b._id} value={b._id}>
                    {b.title} — {b.author}
                  </option>
                ))}
              </select>
            </div>

            {/* Borrower information */}
            <div className="grid grid-cols-2 gap-6 mb-5">
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Borrower Name
                </label>

                <input
                  type="text"
                  placeholder="Jane Doe"
                  value={borrowerName}
                  onChange={(e) =>
                    setBorrowerName(e.target.value)
                  }
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors placeholder:text-black/30 focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Borrower Phone
                </label>

                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={borrowerPhone}
                  onChange={(e) =>
                    setBorrowerPhone(e.target.value)
                  }
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors placeholder:text-black/30 focus:border-sky-400"
                />
              </div>
            </div>

            {/* Due date */}
            <div className="mb-8">
              <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                Due Date
              </label>

              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors focus:border-sky-400"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate("/borrow")}
                className="bg-white border border-sky-200 text-black rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-sky-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-sky-500 text-white rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-sky-600"
              >
                Borrow Book
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateBorrow;