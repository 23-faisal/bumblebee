import Image from "next/image";
import { Textarea } from "../ui/textarea";
import {
  CalendarDateRangeIcon,
  ChartBarIcon,
  FaceSmileIcon,
  MapPinIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";
import { Button } from "../ui/button";

const PostInput = () => {
  return (
    <div className="space-x-5 w-full p-3 flex ">
      <Image
        src={"/assets/image.jpg"}
        alt="logo"
        height={50}
        width={50}
        className="object-cover h-[50px] rounded-2xl"
      />
      <div className="flex-1 ">
        <Textarea
          className="resize-none outline-none w-full min-h-[50px]  "
          placeholder="Whats happening?"
        />
        <div className="w-full flex gap-4 justify-between mt-4 ">
          <div className="flex gap-2 items-center">
            <PhotoIcon className="w-[22px] h-[22px] text-[#f4af01]" />
            <ChartBarIcon className="w-[22px] h-[22px] text-[#f4af01]" />
            <FaceSmileIcon className="w-[22px] h-[22px] text-[#f4af01]" />
            <CalendarDateRangeIcon className="w-[22px] h-[22px] text-[#f4af01]" />
            <MapPinIcon className="w-[22px] h-[22px] text-[#f4af01]" />
          </div>
          <Button className="  px-4 ">Bumble</Button>
        </div>
      </div>
    </div>
  );
};

export default PostInput;
