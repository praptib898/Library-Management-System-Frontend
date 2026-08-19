import axios from "axios";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar";

const statusColor = {
  available: "text-emerald-600",
  borrowed: "text-amber-600",
};

const ReadAllBook = () => {
  const [book, setBook] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const getData = async () => {
    try {
      const result = await axios({
        url: "http://localhost:8000/book",
        method: "get",
      });

      setBook(result.data.result);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load books");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredBooks = book.filter((item) => {
    if (search === "") return true;

    return item.category
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  const handleDelete = async (id) => {
    try {
      await axios({
        url: `http://localhost:8000/book/${id}`,
        method: "delete",
      });

      toast.success("Book Deleted Successfully");
      getData();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete book"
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
        <div className="px-8 py-10 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-black text-2xl font-bold mb-1.5">
                Books
              </h1>

              <p className="text-black/70 text-sm">
                Manage your library collection.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <select
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-72 bg-white border border-sky-200 rounded-[7px] px-4 py-2.5 text-black text-sm outline-none focus:border-sky-400 capitalize"
              >
                <option value="">All Categories</option>
                <option value="fiction">Fiction</option>
                <option value="non-fiction">Non-fiction</option>
                <option value="science">Science</option>
                <option value="history">History</option>
                <option value="biography">Biography</option>
                <option value="fantasy">Fantasy</option>
                <option value="technology">Technology</option>
              </select>

              <button
                onClick={() => navigate("/book/create")}
                className="flex items-center gap-2 bg-sky-500 text-white rounded-[7px] px-4 py-2.5 text-sm font-semibold hover:bg-sky-600 transition-colors"
              >
                <Plus size={16} />
                Add Book
              </button>
            </div>
          </div>

          <div className="bg-white border border-sky-100 rounded-xl overflow-hidden shadow-sm shadow-sky-100/50">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-sky-100">
                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Title
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Author
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Code
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Category
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Status
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredBooks.map((value) => (
                  <tr
                    key={value._id}
                    className="border-b border-sky-100 last:border-0"
                  >
                    <td className="text-black text-sm px-5 py-3.5 font-medium">
                      {value.title}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5">
                      {value.author}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5 uppercase">
                      {value.shortCode}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5 capitalize">
                      {value.category}
                    </td>

                    <td
                      className={`text-sm px-5 py-3.5 capitalize font-medium ${
                        statusColor[value.status] ||
                        "text-black/70"
                      }`}
                    >
                      {value.status}
                    </td>

                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() =>
                            navigate(
                              `/book/update/${value._id}`
                            )
                          }
                          aria-label="Edit"
                          className="w-7 h-7 flex items-center justify-center rounded-md text-black/40 transition-colors hover:bg-sky-100 hover:text-black"
                        >
                          <Pencil
                            size={13}
                            strokeWidth={2}
                          />
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(value._id)
                          }
                          aria-label="Delete"
                          className="w-7 h-7 flex items-center justify-center rounded-md text-black/40 transition-colors hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2
                            size={13}
                            strokeWidth={2}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredBooks.length === 0 && (
              <div className="text-center py-10 text-black/50 text-sm">
                No books found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadAllBook;