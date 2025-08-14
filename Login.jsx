import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2, Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { USER_API_END_POINT } from "@/utils/constant";
import Navbar from "../ui/shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next"; // ✅ Import i18next hook

const Login = () => {
    const [input, setInput] = useState({ email: "", password: "", role: "" });
    const [showPassword, setShowPassword] = useState(false);
    const { loading, user } = useSelector((store) => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { t } = useTranslation(); // ✅ Get translation function

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        dispatch(setLoading(true));
        try {
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: { "Content-Type": "application/json" },
                withCredentials: true,
            });

            if (res.data.success && res.data.token) {
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("user", JSON.stringify(res.data.user));
                dispatch(setUser(res.data.user));
                navigate("/");
                toast.success(t("login.success"));
            } else {
                toast.error(t("login.error"));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || t("login.genericError"));
        } finally {
            dispatch(setLoading(false));
        }
    };

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    return (
        <div>
            <Navbar />
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-blue-200">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md bg-white shadow-lg border border-gray-300 rounded-xl p-6 sm:p-8 lg:p-10"
                >
                    <h1 className="font-bold text-2xl text-center mb-5 text-gray-700">{t("login.welcome")}</h1>
                    <form onSubmit={submitHandler}>
                        <motion.div className="mb-4" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
                            <Label className="text-gray-600">{t("login.email")}</Label>
                            <div className="flex items-center border-2 border-gray-400 rounded-lg overflow-hidden bg-white">
                                <div className="p-2 bg-gray-100 border-r border-gray-400">
                                    <Mail className="text-gray-600" size={18} />
                                </div>
                                <Input
                                    type="email"
                                    placeholder={t("login.emailPlaceholder")}
                                    value={input.email}
                                    name="email"
                                    onChange={changeEventHandler}
                                    required
                                    className="w-full p-2 bg-gray-50 text-gray-800 focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                        </motion.div>
                        
                        <motion.div className="mb-4" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
                            <Label className="text-gray-600">{t("login.password")}</Label>
                            <div className="flex items-center border-2 border-gray-400 rounded-lg overflow-hidden bg-white">
                                <div className="p-2 bg-gray-100 border-r border-gray-400">
                                    <Lock className="text-gray-600" size={18} />
                                </div>
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    placeholder={t("login.passwordPlaceholder")}
                                    value={input.password}
                                    name="password"
                                    onChange={changeEventHandler}
                                    required
                                    className="w-full p-2 bg-gray-50 text-gray-800 focus:ring-2 focus:ring-blue-400"
                                />
                                <button
                                    type="button"
                                    className="p-2 bg-gray-100 border-l border-gray-400"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </motion.div>
                        
                        <motion.div className="mb-4" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
                            <Label className="text-gray-600">{t("login.role")}</Label>
                            <div className="flex items-center border-2 border-gray-400 rounded-lg overflow-hidden bg-white">
                                <div className="p-2 bg-gray-100 border-r border-gray-400">
                                    <User className="text-gray-600" size={18} />
                                </div>
                                <select name="role" value={input.role} onChange={changeEventHandler} required className="w-full p-2 bg-gray-50 text-gray-800 border-none focus:ring-2 focus:ring-blue-400">
                                    <option value="">{t("login.selectRole")}</option>
                                    <option value="Student">{t("login.student")}</option>
                                    <option value="Recruiter">{t("login.recruiter")}</option>
                                </select>
                            </div>
                        </motion.div>
                        
                        <Button type="submit" className="w-full my-4 bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md transition duration-300">
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : t("login.button")}
                        </Button>
                        
                        <p className="text-center text-sm text-gray-600">
                            {t("login.noAccount")}{" "}
                            <Link to="/signup" className="text-blue-500 hover:underline">
                                {t("login.signup")}
                            </Link>
                        </p>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
