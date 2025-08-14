import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, File, Loader2 } from "lucide-react";
import Navbar from "../ui/shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant.js";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { useTranslation } from "react-i18next";

const Signup = () => {
    const { t } = useTranslation();
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: "",
    });

    const { loading, user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!input.role) {
            toast.error(t("signup.roleError"));
            return;
        }

        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);

        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
            });

            if (res.data.success) {
                navigate("/login");
                toast.success(t("signup.success"));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || t("signup.error"));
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
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-blue-200 p-4">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md bg-white shadow-lg border border-gray-300 rounded-xl p-6 sm:p-8 lg:p-10"
                >
                    <h1 className="font-bold text-2xl text-center mb-5 text-gray-700">{t("signup.title")}</h1>
                    <form onSubmit={submitHandler}>
                        {[
                            { name: "fullname", label: t("signup.fullname"), icon: <User className="text-gray-500" /> },
                            { name: "email", label: t("signup.email"), icon: <Mail className="text-gray-500" /> },
                            { name: "phoneNumber", label: t("signup.phoneNumber"), icon: <Phone className="text-gray-500" /> },
                            { name: "password", label: t("signup.password"), icon: <Lock className="text-gray-500" /> },
                        ].map((field, index) => (
                            <motion.div
                                key={field.name}
                                className="mb-4 flex items-center gap-2 border p-2 rounded-lg"
                                initial={{ x: -100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {field.icon}
                                <Input
                                    type={field.name === "password" ? "password" : "text"}
                                    placeholder={field.label}
                                    name={field.name}
                                    value={input[field.name]}
                                    onChange={changeEventHandler}
                                    required
                                />
                            </motion.div>
                        ))}
                        
                        <motion.div className="mb-4" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                            <Label>{t("signup.role")}</Label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <Input type="radio" name="role" value="Student" checked={input.role === "Student"} onChange={changeEventHandler} />
                                    {t("signup.student")}
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <Input type="radio" name="role" value="Recruiter" checked={input.role === "Recruiter"} onChange={changeEventHandler} />
                                    {t("signup.recruiter")}
                                </label>
                            </div>
                        </motion.div>

                        <motion.div className="mb-4 flex items-center gap-2 border p-2 rounded-lg" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
                            <File className="text-gray-500" />
                            <Input type="file" accept="image/*" className="cursor-pointer" onChange={changeFileHandler} />
                        </motion.div>

                        {loading ? (
                            <Button className="w-full my-4 bg-gray-400 text-white flex justify-center items-center">
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("signup.loading")}
                            </Button>
                        ) : (
                            <Button type="submit" className="w-full my-4 bg-blue-500 text-white hover:bg-blue-600 hover:shadow-md transition duration-300">
                                {t("signup.button")}
                            </Button>
                        )}

                        <p className="text-sm text-gray-600 text-center">
                            {t("signup.alreadyAccount")}{" "}
                            <Link to="/login" className="text-blue-500 hover:underline">
                                {t("signup.login")}
                            </Link>
                        </p>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;
