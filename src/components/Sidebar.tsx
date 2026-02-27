import { useEffect, useState } from 'react';

// Mock data for initial render or fallback
const INITIAL_HATES = [
  "Smart Fridges",
  "Voice Assistants",
  "QR Codes on Menus",
  "Subscription Services for heated seats",
  "Web3",
  "Touchscreens in cars",
  "The 'Cloud'",
  "Algorithms"
];

export function Sidebar() {
  const [hates, setHates] = useState<string[]>(INITIAL_HATES);

  // In a real implementation, we would fetch this from D1 via /api/sidebar
  // useEffect(() => {
  //   fetch('/api/sidebar')
  //     .then(res => res.json())
  //     .then(data => setHates(data.map((i: any) => i.item)))
  //     .catch(err => console.error("Failed to load hates", err));
  // }, []);

  return (
    <aside className="w-full md:w-64 bg-[#C0C0C0] border-4 border-outset p-2 h-fit shrink-0">
      <div className="bg-blue-800 text-white font-bold px-2 py-1 mb-2 text-center border-2 border-inset">
        THINGS I HATE
      </div>
      <div className="bg-white border-2 border-inset p-2 h-64 overflow-y-scroll font-mono text-sm">
        <ul className="list-disc pl-4 space-y-1">
          {hates.map((hate, index) => (
            <li key={index} className="text-red-700">
              <span className="text-black">{hate}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 text-center">
        <img 
          src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=pixelated%20construction%20worker%20digging%20under%20construction%20gif%20style%20icon%20retro%20web&image_size=square" 
          alt="Under Construction" 
          className="mx-auto w-24 h-24 object-contain border-2 border-outset"
        />
        <p className="text-xs font-mono mt-2 blink">ALWAYS UNDER CONSTRUCTION</p>
      </div>
      
      <div className="mt-4 border-t-2 border-gray-500 pt-2">
         <p className="font-bold text-center text-sm mb-1">VISITOR COUNT</p>
         <div className="bg-black text-red-500 font-mono text-xl text-center border-2 border-inset tracking-widest">
           003482
         </div>
      </div>
    </aside>
  );
}