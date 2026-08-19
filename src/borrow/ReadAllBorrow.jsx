import axios from "axios";
import { Plus, Undo2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../Navbar";

const statusColor = {
  borrowed: "text-amber-600",
  returned: "text-emerald-600",
};

const ReadAllBorrow = () => {
  const [borrow, setBorrow] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const getData = async () => {
    try {
      const result = await axios({
        url: "http://localhost:8000/borrow",
        method: "get",
      });

      setBorrow(result.data.result);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load borrow records");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const filteredBorrows = borrow.filter((item) => {
    if (search === "") return true;

    return item.status
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  const handleReturn = async (item) => {
    try {
      await axios({
        url: `http://localhost:8000/borrow/${item._id}`,
        method: "patch",
        data: {
          status: "returned",
          returnedDate: new Date(),
        },
      });

      await axios({
        url: `http://localhost:8000/book/${item.bookId}`,
        method: "patch",
        data: {
          status: "available",
        },
      });

      toast.success("Book Returned Successfully");

      getData();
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
        <div className="px-8 py-10 max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-black text-2xl font-bold mb-1.5">
                Borrowed Books
              </h1>

              <p className="text-black/70 text-sm">
                Track current and past borrows.
              </p>
            </div>

            <div className="flex items-center gap-5">
              {/* Filter */}
              <select
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-72 bg-white border border-sky-200 rounded-[7px] px-4 py-2.5 text-black text-sm outline-none focus:border-sky-400 capitalize"
              >
                <option value="">All Statuses</option>
                <option value="borrowed">Borrowed</option>
                <option value="returned">Returned</option>
              </select>

              {/* Borrow button */}
              <button
                onClick={() => navigate("/borrow/create")}
                className="flex items-center gap-2 bg-sky-500 text-white rounded-[7px] px-4 py-2.5 text-sm font-semibold hover:bg-sky-600 transition-colors"
              >
                <Plus size={16} />
                Borrow Book
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white border border-sky-100 rounded-xl overflow-hidden shadow-sm shadow-sky-100/50">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-sky-100">
                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Book
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Borrower
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Phone
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Due Date
                  </th>

                  <th className="text-black/70 text-xs font-medium uppercase tracking-wide px-5 py-3">
                    Return Date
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
                {filteredBorrows.map((value) => (
                  <tr
                    key={value._id}
                    className="border-b border-sky-100 last:border-0"
                  >
                    <td className="text-black text-sm px-5 py-3.5 font-medium">
                      {value.bookTitle}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5">
                      {value.borrowerName}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5">
                      {value.borrowerPhone}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5">
                      {new Date(
                        value.dueDate
                      ).toLocaleDateString()}
                    </td>

                    <td className="text-black/70 text-sm px-5 py-3.5">
                      {value.returnedDate
                        ? new Date(
                            value.returnedDate
                          ).toLocaleDateString()
                        : "—"}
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
                        {value.status === "borrowed" && (
                          <button
                            onClick={() => handleReturn(value)}
                            aria-label="Return"
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-sky-600 border border-sky-200 transition-colors hover:bg-sky-50"
                          >
                            <Undo2
                              size={13}
                              strokeWidth={2}
                            />
                            Return
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredBorrows.length === 0 && (
              <div className="text-center py-10 text-black/50 text-sm">
                No borrow records found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadAllBorrow;