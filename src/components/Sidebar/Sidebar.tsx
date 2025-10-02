import React from "react";
import {
  HomeIcon,
  HashtagIcon,
  BellIcon,
  InboxIcon,
  BookmarkIcon,
  UserIcon,
  EllipsisHorizontalCircleIcon,
} from "@heroicons/react/24/outline";
import { Button } from "../ui/button";

const Sidebar = () => {
  return (
    <nav className="h-screen  sm:flex sm:flex-col sticky top-0 xl:ml-20  ">
      <div className="relative h-full">
        <div className="py-3  ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="yellow"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-bee-icon lucide-bee"
          >
            <path d="m8 2 1.88 1.88" />
            <path d="M14.12 3.88 16 2" />
            <path d="M9 7V6a3 3 0 1 1 6 0v1" />
            <path d="M5 7a3 3 0 1 0 2.2 5.1C9.1 10 12 7 12 7s2.9 3 4.8 5.1A3 3 0 1 0 19 7Z" />
            <path d="M7.56 12h8.87" />
            <path d="M7.5 17h9" />
            <path d="M15.5 10.7c.9.9 1.4 2.1 1.5 3.3 0 5.8-5 8-5 8s-5-2.2-5-8c.1-1.2.6-2.4 1.5-3.3" />
          </svg>
        </div>

        <ul>
          <SidebarLink Icon={HomeIcon} text="Home" />
          <SidebarLink Icon={HashtagIcon} text="Explore" />
          <SidebarLink Icon={BellIcon} text="Notification" />
          <SidebarLink Icon={InboxIcon} text="Message" />
          <SidebarLink Icon={BookmarkIcon} text="Bookmark" />
          <SidebarLink Icon={UserIcon} text="Profile" />
          <SidebarLink Icon={EllipsisHorizontalCircleIcon} text="More" />

          <Button className="hidden xl:block px-10 py-2 ">BumbleBee</Button>
        </ul>

        <div className="absolute bottom-10">
          <span>User Info</span>
        </div>
      </div>
    </nav>
  );
};

interface SidebarLinkProps {
  text: string;
  Icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, "ref"> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
}

function SidebarLink({ text, Icon }: SidebarLinkProps) {
  return (
    <li className="flex  items-center text-xl space-x-4 mb-4 ml-2">
      <Icon className="h-7" /> <span className="hidden lg:block">{text}</span>
    </li>
  );
}

export default Sidebar;
