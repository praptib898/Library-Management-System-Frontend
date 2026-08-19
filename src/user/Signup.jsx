import axios from "axios";
import { X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();

    let handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        let data = {
            name: name,
            email: email,
            phone: phone,
            password: password,
        };

        try {
            await axios({
                url: "http://localhost:8000/user/sign-up",
                method: "POST",
                data: data,
            });

            setName("");
            setEmail("");
            setPhone("");
            setPassword("");
            setConfirmPassword("");

            toast.success("Account created successfully");
            navigate("/user/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div
            className="relative min-h-screen w-full flex items-center justify-center p-6 bg-cover bg-center bg-no-repeat overflow-hidden"
            style={{ backgroundImage: "url('/login.jpg')" }}
        >
            {/* Same glow as Login page */}
            <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 opacity-30 blur-[90px] -top-28 -left-24" />

            <div className="absolute w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 opacity-25 blur-[90px] -bottom-24 -right-20" />

                    <img
  src="/logo.png"
  alt="NiniBooks Logo"
  className="absolute top-6 left-6 z-20 h-30 w-40 object-contain"
/>

            <form
                onSubmit={handleSubmit}
                className="relative z-10 bg-white/40 backdrop-blur-xl border border-gray-200 rounded-xl w-full max-w-[400px] px-8 pt-3 pb-9 shadow-2xl shadow-gray-200/50"
            >


                {/* Heading */}
                <h2 className="text-gray-900 text-2xl font-bold text-center mt-4 mb-7 tracking-tight">
                    Create your account
                </h2>

                {/* Name */}
                <div className="mb-[18px]">
                    <label className="block text-gray-900 text-[13px] font-medium mb-1.5">
                        Name
                    </label>

                    <input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-[7px] px-3.5 py-2.5 text-gray-900 text-sm outline-none transition-colors placeholder:text-gray-300 focus:border-blue-500 focus:bg-white"
                    />
                </div>

                {/* Email */}
                <div className="mb-[18px]">
                    <label className="block text-gray-900 text-[13px] font-medium mb-1.5">
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-[7px] px-3.5 py-2.5 text-gray-900 text-sm outline-none transition-colors placeholder:text-gray-300 focus:border-blue-500 focus:bg-white"
                    />
                </div>

                {/* Phone */}
                <div className="mb-[18px]">
                    <label className="block text-gray-900 text-[13px] font-medium mb-1.5">
                        Phone
                    </label>

                    <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-[7px] px-3.5 py-2.5 text-gray-900 text-sm outline-none transition-colors placeholder:text-gray-300 focus:border-blue-500 focus:bg-white"
                    />
                </div>

                {/* Password */}
                <div className="mb-[18px]">
                    <label className="block text-gray-900 text-[13px] font-medium mb-1.5">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-[7px] px-3.5 py-2.5 text-gray-900 text-sm outline-none transition-colors placeholder:text-gray-300 focus:border-blue-500 focus:bg-white"
                    />
                </div>

                {/* Confirm Password */}
                <div className="mb-[18px]">
                    <label className="block text-gray-900 text-[13px] font-medium mb-1.5">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-[7px] px-3.5 py-2.5 text-gray-900 text-sm outline-none transition-colors placeholder:text-gray-300 focus:border-blue-500 focus:bg-white"
                    />
                </div>

                {/* Signup Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white rounded-[7px] py-3 text-sm font-semibold cursor-pointer mt-2.5 transition-transform hover:bg-blue-600 active:scale-[0.98]"
                >
                    Sign up
                </button>

                {/* Login Link */}
                <p className="text-center text-gray-600 text-[13px] mt-5">
                    Already have an account?{" "}
                    <Link
                        to="/user/login"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Signup;