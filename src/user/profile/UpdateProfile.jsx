import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../../Navbar";

const UpdateProfile = () => {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");

  const getProfile = async () => {
    try {
      const result = await axios({
        url: `http://localhost:8000/user/profile/${userId}`,
        method: "get",
      });

      const data = result.data.result;

      setName(data.name);
      setEmail(data.email);
      setPhone(data.phone);
      setRole(data.role);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name,
      email,
      phone,
    };

    try {
      await axios({
        url: `http://localhost:8000/user/profile/${userId}`,
        method: "patch",
        data: data,
      });

      toast.success("Profile Updated Successfully");
      navigate("/user/profile");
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
          {/* Header */}
          <h1 className="text-black text-2xl font-bold mb-1.5">
            Edit Profile
          </h1>

          <p className="text-black/70 text-sm mb-8">
            Update your account details.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-sky-100 rounded-xl p-6 w-full shadow-sm shadow-sky-100/50"
          >
            <div className="grid grid-cols-2 gap-6 mb-5">
              {/* Name */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors focus:border-sky-400"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Role
                </label>

                <p className="text-black text-sm px-3.5 py-2.5 capitalize">
                  {role}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Email */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors focus:border-sky-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Phone
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-sky-200 rounded-[7px] px-3.5 py-2.5 text-black text-sm outline-none transition-colors focus:border-sky-400"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate("/user/profile")}
                className="bg-white border border-sky-200 text-black rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-sky-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-sky-500 text-white rounded-[7px] px-5 py-2.5 text-sm font-semibold transition-transform hover:bg-sky-600 active:scale-[0.98]"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;