"use client";

import React, { useEffect, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { UserDetailContext } from "@/context/UserDetailContext";
import { useUser } from "@clerk/nextjs";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import AppSidebar from "./_components/AppSidebar";

const WorkspaceProvider = ({ children }) => {
  const newUserMutation = useMutation(api.users.CreateNewUser);
  const { user } = useUser();
  const [userDetail, setUserDetail] = useState(null);

  // Run when user logs in
  useEffect(() => {
    if (user) {
      CreateNewUser();
    }
  }, [user]);

  // Create or update user in Convex DB
  const CreateNewUser = async () => {
    const result = await newUserMutation({
      name: user?.fullName,
      email: user?.primaryEmailAddress?.emailAddress,
      picture: user?.imageUrl,
    });

    console.log("User saved in Convex:", result);
    setUserDetail(result);
  };

return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <SidebarProvider>
        <AppSidebar />
        <div className="w-full p-10">
          <SidebarTrigger />
          {children}
        </div>
      </SidebarProvider>
    </UserDetailContext.Provider>
  );
};
export default WorkspaceProvider;













