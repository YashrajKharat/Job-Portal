import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import React from "react";
import Navbar from "./ui/shared/Navbar";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Contact, Mail, Pen, FileText, Briefcase, Award } from "lucide-react";
import { Label } from "./ui/label";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import useGetAllAppliedJobs from "@/hooks/useGetAllAppliedJobs";
import { useTranslation } from "react-i18next";

const Profile = () => {
    useGetAllAppliedJobs();
    const { t } = useTranslation();
    const reduxUser = useSelector((store) => store.auth.user);
    const [user, setUser] = useState(reduxUser);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setUser(reduxUser);
    }, [reduxUser]);

    const hasResume = user?.profile?.resume;
    const avatarSrc = user?.profile?.profilePhoto;

    return (
        <div className="bg-gradient-to-br from-[#F9FAFB] to-[#EAF4FF] min-h-screen">
            <Navbar />
            <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-lg border border-gray-300 rounded-2xl my-8 p-6 md:p-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
                {/* Profile Section */}
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-24 w-24 md:h-28 md:w-28 shadow-lg border-4 border-gray-200 hover:border-blue-400 transition-all duration-300">
                            <AvatarImage src={avatarSrc} />
                        </Avatar>
                        <div>
                            <h1 className="font-bold text-xl md:text-2xl text-gray-800">
                                {user?.fullname || t("profile.noName")}
                            </h1>
                            <p className="text-gray-600 text-sm md:text-base italic">
                                {user?.profile?.bio || t("profile.noBio")}
                            </p>
                        </div>
                    </div>
                    <Button
                        className="mt-4 md:mt-0 flex gap-2 items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md transition-all duration-300"
                        onClick={() => setOpen(true)}
                    >
                        <Pen className="w-4 h-4" /> {t("profile.editProfile")}
                    </Button>
                </div>

                {/* Contact Details */}
                <div className="my-6 bg-white p-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300">
                    <h1 className="text-lg font-semibold mb-3 text-gray-800 flex items-center gap-2">
                        <Mail className="w-5 h-5 text-blue-500" /> {t("profile.contactDetails")}
                    </h1>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-blue-500" />
                            <span className="text-gray-700 text-sm md:text-base">
                                {user?.email || t("profile.noEmail")}
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Contact className="w-5 h-5 text-green-500" />
                            <span className="text-gray-700 text-sm md:text-base">
                                {user?.phoneNumber || t("profile.noPhoneNumber")}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="my-4">
                    <h1 className="text-lg font-semibold mb-2 text-gray-800 flex items-center gap-2">
                        <Award className="w-5 h-5 text-yellow-500" /> {t("profile.skills")}
                    </h1>
                    <div className="flex flex-wrap gap-2">
                        {Array.isArray(user?.profile?.skills) && user.profile.skills.length > 0 ? (
                            user.profile.skills.map((skill, index) => (
                                <Badge key={index} className="text-md bg-gray-200 text-gray-800 px-3 py-1 rounded-full shadow-sm">
                                    {skill}
                                </Badge>
                            ))
                        ) : (
                            <span className="text-gray-500">{t("profile.na")}</span>
                        )}
                    </div>
                </div>

                {/* Resume Section */}
                <div className="grid w-full max-w-sm items-center gap-2 mt-4">
                    <Label className="text-md font-bold text-gray-800 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-500" /> {t("profile.resume")}
                    </Label>
                    {hasResume ? (
                        <a
                            target="_blank"
                            rel="noopener noreferrer"
                            href={user?.profile?.resume}
                            className="text-blue-500 hover:underline cursor-pointer text-sm md:text-base hover:text-blue-600 transition-all duration-300"
                        >
                            {user?.profile?.resumeOriginalName || t("profile.downloadResume")}
                        </a>
                    ) : (
                        <span className="text-gray-500">{t("profile.na")}</span>
                    )}
                </div>

                {/* Applied Jobs Section */}
                <div className="bg-white rounded-2xl mt-6 p-4 md:p-6 shadow-lg border border-gray-300 hover:shadow-xl transition-all duration-300">
                    <h1 className="font-bold text-lg mb-4 text-gray-800 flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-purple-500" /> {t("profile.appliedJobs")}
                    </h1>
                    <AppliedJobTable />
                </div>
            </div>

            {/* Update Profile Dialog */}
            <UpdateProfileDialog open={open} setOpen={setOpen} />
        </div>
    );
};

export default Profile;