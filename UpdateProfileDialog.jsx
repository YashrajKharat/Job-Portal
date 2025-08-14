import React, { useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";
import { useTranslation } from "react-i18next";

const UpdateProfileDialog = ({ open, setOpen }) => {
    const dispatch = useDispatch();
    const { user } = useSelector((store) => store.auth);
    const { t } = useTranslation();

    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState({
        fullname: user?.fullname || "",
        email: user?.email || "",
        phoneNumber: user?.phoneNumber || "",
        bio: user?.profile?.bio || "",
        skills: user?.profile?.skills?.join(", ") || "",
        file: user?.profile?.resume || null,
        fileName: user?.profile?.resumeOriginalName || t("profile.noFileSelected"),
    });

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInput({ ...input, file, fileName: file.name });
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("bio", input.bio);
        formData.append("skills", input.skills.split(",").map((skill) => skill.trim()));

        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            const res = await axios.post(`${USER_API_END_POINT}/profile/update`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
            });

            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(t("profile.updateSuccess"));
            } else {
                toast.error(t("profile.updateFailed"));
            }
        } catch (error) {
            console.error(error);
            toast.error(t("profile.error"));
        } finally {
            setLoading(false);
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-425px bg-gradient-to-br from-[#ECEAFF] to-[#F8F3FF] p-6 rounded-lg shadow-lg">
                <DialogHeader className="flex justify-between items-center">
                    <DialogTitle className="text-gray-900">{t("profile.updateProfile")}</DialogTitle>
                </DialogHeader>

                <form onSubmit={submitHandler}>
                    <div className="grid gap-4 py-5">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="fullname" className="text-gray-900">{t("profile.name")}</Label>
                            <Input id="fullname" name="fullname" value={input.fullname} onChange={changeEventHandler} className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="email" className="text-gray-900">{t("profile.email")}</Label>
                            <Input id="email" name="email" value={input.email} onChange={changeEventHandler} className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="phoneNumber" className="text-gray-900">{t("profile.phone")}</Label>
                            <Input id="phoneNumber" name="phoneNumber" value={input.phoneNumber} onChange={changeEventHandler} className="col-span-3" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="bio" className="text-gray-900">{t("profile.bio")}</Label>
                            <Input id="bio" name="bio" value={input.bio} onChange={changeEventHandler} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="skills" className="text-gray-900">{t("profile.skills")}</Label>
                            <Input id="skills" name="skills" value={input.skills} onChange={changeEventHandler} className="col-span-3" placeholder={t("profile.skillsPlaceholder")} />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="file" className="text-gray-900">{t("profile.resume")}</Label>
                            <div className="col-span-3">
                                <Input id="file" name="file" type="file" accept="application/pdf" onChange={fileChangeHandler} />
                                <p className="text-xs text-gray-700 mt-1">{input.fileName}</p>
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        {loading ? (
                            <Button className="w-full my-4 bg-blue-600 text-white" disabled>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t("profile.updating")}
                            </Button>
                        ) : (
                            <Button type="submit" className="w-full my-4 bg-blue-600 text-white hover:bg-blue-700">
                                {t("profile.update")}
                            </Button>
                        )}
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default UpdateProfileDialog;