import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar";

const CreateBook = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [category, setCategory] = useState("fiction");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      title,
      author,
      shortCode,
      category,
    };

    try {
      await axios({
        url: "http://localhost:8000/book",
        method: "post",
        data: data,
      });

      toast.success("Book Created Successfully");
      navigate("/book");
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
            Add Book
          </h1>

          <p className="text-black/70 text-sm mb-8">
            Add a new book to the library.
          </p>

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-sky-100 rounded-xl p-6 w-full shadow-sm shadow-sky-100/50"
          >
            <div className="grid grid-cols-2 gap-6 mb-5">
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Title
                </label>

                <input
                  type="text"
                  placeholder="The Alchemist"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors placeholder:text-black/30 focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Author
                </label>

                <input
                  type="text"
                  placeholder="Paulo Coelho"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors placeholder:text-black/30 focus:border-sky-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Short Code
                </label>

                <input
                  type="text"
                  placeholder="ALC"
                  value={shortCode}
                  onChange={(e) => setShortCode(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors placeholder:text-black/30 focus:border-sky-400 uppercase"
                />
              </div>

              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Category
                </label>

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors focus:border-sky-400 capitalize"
                >
                  <option value="fiction">Fiction</option>
                  <option value="non-fiction">Non-fiction</option>
                  <option value="science">Science</option>
                  <option value="history">History</option>
                  <option value="biography">Biography</option>
                  <option value="fantasy">Fantasy</option>
                  <option value="technology">Technology</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate("/book")}
                className="bg-white border border-sky-200 text-black rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-sky-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-sky-500 text-white rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-sky-600"
              >
                Create Book
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateBook;