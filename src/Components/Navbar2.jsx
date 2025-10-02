// import React, { useState } from "react";
// import ComputerIcon from "@mui/icons-material/Computer";
// import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
// import TabletMacIcon from "@mui/icons-material/TabletMac";
// import TvIcon from "@mui/icons-material/Tv";
// import LaptopChromebookIcon from "@mui/icons-material/LaptopChromebook";
// import WatchIcon from "@mui/icons-material/Watch";

// const devices = [
//     { id: 1, name: "Windows", icon: <ComputerIcon /> },
//     { id: 2, name: "Phone", icon: <PhoneIphoneIcon /> },
//     { id: 3, name: "Tablet", icon: <TabletMacIcon /> },
//     { id: 4, name: "TV", icon: <TvIcon /> },
//     { id: 5, name: "Chromebook", icon: <LaptopChromebookIcon /> },
//     { id: 6, name: "Watch", icon: <WatchIcon /> },
// ];

// export default function Navbar2() {
//     const [active, setActive] = useState("Phone");

//     return (
//         <div className="max-w-[1400px] m-auto flex gap-3 mt-5 px-3">
//             {devices.map((device) => (
//                 <button
//                     key={device.id}
//                     onClick={() => setActive(device.name)}
//                     className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm sm:text-base transition 
//             ${active === device.name
//                             ? "bg-green-100 text-green-700 border-green-500"
//                             : "text-gray-600 border-gray-300"}
//           `}
//                 >
//                     {device.icon}
//                     {device.name}
//                 </button>
//             ))}
//         </div>
//     );
// }
