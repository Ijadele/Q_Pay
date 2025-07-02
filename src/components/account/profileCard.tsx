// "use client";

// import { Copy, Link, PlusCircle, Share2 } from "lucide-react";
// import Image from "next/image";
// import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
// import { Button } from "@/components/ui/button";
// import { toast } from "sonner";
// import { FcGoogle } from "react-icons/fc";

// export default function ProfileCard() {
//   const email = "Josh.warren@example.com";

//   const handleCopyEmail = () => {
//     navigator.clipboard.writeText(email);
//     toast.success("Email copied to clipboard");
//   };

//   return (
//     <div className="max-w-xs mx-auto rounded-xl border p-6 shadow-md bg-white text-center space-y-4">
//       {/* Share Icon */}
//       <div className="flex items-center justify-between">
//       <h2 className="font-bold">Profile</h2>
//       <button className="text-gray-700 hover:text-gray-800">
//         <Share2 size={16} />
//       </button>
//     </div>
//       {/* Profile Image */}
//       <Image
//         src="/image/smart-home-control.png" // Replace with actual path
//         alt="Josh Warren"
//         width={80}
//         height={80}
//         className="rounded-full border mx-auto object-cover"
//       />

//       {/* Name & Email */}
//       <div>
//         <h3 className="text-lg font-bold text-gray-900">Josh Warren</h3>
//         <div className="flex items-center justify-center text-sm text-gray-500">
//           {email}
//           <button onClick={handleCopyEmail} className="ml-2 text-blue-500">
//             <Copy size={14} />
//           </button>
//         </div>
//       </div>

//       {/* Social Media Links */}
//       <div>
//         <p className="text-sm text-gray-500">Linked with Social media</p>
//         <div className="mt-2 flex flex-wrap justify-center gap-4">
//           <div className="flex items-center gap-2">
//             <FcGoogle className="text-xl" />
//             <span className="flex items-center text-xs gap-1 text-blue-500"><Link size={8}/> Linked</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <FaFacebookF className="bg-blue-500 text-white rounded-full text-xl" />
//             <span className="text-xs flex items-center gap-1 text-blue-500"><Link size={8}/> Linked</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <FaXTwitter className="text-black text-xl" />
//             <span className="flex items-center gap-1 text-xs text-blue-500"><Link size={8}/> Linked</span>
//           </div>
//         </div>
//       </div>

//       {/* Add More Social */}
//       <Button variant="outline" className="mt-2 rounded-lg border-dashed border-gray-300">
//         <PlusCircle/>
//         Social media
//       </Button>
//     </div>
//   );
// }


"use client";

import { Copy, Link, PlusCircle, Share2 } from "lucide-react";
import Image from "next/image";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc";

export default function ProfileCard() {
  const email = "Josh.warren@example.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    toast.success("Email copied to clipboard");
  };

  return (
    <div className="w-full max-w-sm mx-auto rounded-xl border p-6 shadow-md bg-white text-center space-y-4 sm:max-w-full md:max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Profile</h2>
        <button className="text-gray-700 hover:text-gray-900">
          <Share2 size={16} />
        </button>
      </div>

      {/* Profile Image */}
      <div className="flex justify-center">
        <Image
          src="/image/smart-home-control.png"
          alt="Josh Warren"
          width={80}
          height={80}
          className="rounded-full border object-cover"
        />
      </div>

      {/* Name & Email */}
      <div>
        <h3 className="text-lg font-bold text-gray-900">Josh Warren</h3>
        <div className="flex items-center justify-center text-sm text-gray-500 break-all">
          {email}
          <button onClick={handleCopyEmail} className="ml-2 text-blue-500">
            <Copy size={14} />
          </button>
        </div>
      </div>

      {/* Social Media Links */}
      <div>
        <p className="text-sm text-gray-500">Linked with Social media</p>
        <div className="mt-2 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-1">
            <FcGoogle className="text-xl" />
            <span className="flex items-center text-xs gap-1 text-blue-500">
              <Link size={8} /> Linked
            </span>
          </div>
          <div className="flex items-center gap-1">
            <FaFacebookF className="bg-blue-500 text-white rounded-full p-1 text-xl" />
            <span className="text-xs flex items-center gap-1 text-blue-500">
              <Link size={8} /> Linked
            </span>
          </div>
          <div className="flex items-center gap-1">
            <FaXTwitter className="text-black text-xl" />
            <span className="text-xs flex items-center gap-1 text-blue-500">
              <Link size={8} /> Linked
            </span>
          </div>
        </div>
      </div>

      {/* Add More Social Media */}
      <Button
        variant="outline"
        className="mt-2 rounded-lg border-dashed border-gray-300 text-sm"
      >
        <PlusCircle size={16} />
        Social media
      </Button>
    </div>
  );
}
