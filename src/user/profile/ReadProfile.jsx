import axios from "axios";
import { Pencil } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../Navbar";

const ReadProfile = () => {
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
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-black text-2xl font-bold mb-1.5">
                Profile
              </h1>

              <p className="text-black/70 text-sm">
                Your account details.
              </p>
            </div>

            <button
              onClick={() =>
                navigate(`/user/profile/update/${userId}`)
              }
              className="flex items-center gap-2 bg-white border border-sky-200 text-black rounded-[7px] px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-sky-50"
            >
              <Pencil size={14} strokeWidth={2} />
              Edit Profile
            </button>
          </div>

          {/* Profile card */}
          <div className="bg-white border border-sky-100 rounded-xl p-6 w-full shadow-sm shadow-sky-100/50">
            <div className="grid grid-cols-2 gap-6 mb-5">
              {/* Name */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Name
                </label>

                <p className="text-black text-sm px-3.5 py-2.5">
                  {name}
                </p>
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

            <div className="grid grid-cols-2 gap-6">
              {/* Email */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Email
                </label>

                <p className="text-black text-sm px-3.5 py-2.5">
                  {email}
                </p>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-black/70 text-[13px] font-medium mb-1.5">
                  Phone
                </label>

                <p className="text-black text-sm px-3.5 py-2.5">
                  {phone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadProfile;