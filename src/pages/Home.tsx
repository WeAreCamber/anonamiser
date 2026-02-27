import { useEffect, useState } from 'react';
import { Rant } from '../components/Rant';

// Mock data
const MOCK_RANTS = [
  {
    id: 1,
    title: "Why I Will Never Buy a Toaster with Wi-Fi",
    date: "2023-10-24",
    content: "It is a toaster. It makes bread hot. Why does it need an IP address? Why does it need a firmware update? I just want toast, not a DDoS attack vector in my kitchen. \nYesterday, my neighbor's fridge started mining crypto. My toaster asked for my email address. This is the end of civilization. \nIf I wanted a computer that makes toast, I would have bought a MacBook Pro in 2018."
  },
  {
    id: 2,
    title: "The Cloud is Just Someone Else's Computer",
    date: "2023-10-17",
    content: "Stop telling me to put my photos in the cloud. I have a hard drive. It makes a whirring noise. I trust the whirring noise. I do not trust a server farm in Virginia. \nWhen the internet goes down, I still have my photos. You have a loading spinner. Who is the real winner here? \nAlso, why do I need a subscription to access files I already own? It's a racket."
  },
  {
    id: 3,
    title: "Touchscreens in Cars are a Death Trap",
    date: "2023-10-10",
    content: "I want a button. A physical button that clicks. I want to turn on the AC without looking away from the road for 5 seconds to navigate a submenu. \nWho designed this? Someone who hates driving? Someone who hates living? \nGive me knobs. Give me dials. Keep your greasy fingerprints off my dashboard."
  }
];

export function Home() {
  const [rants, setRants] = useState(MOCK_RANTS);

  // In a real implementation, fetch from API
  // useEffect(() => {
  //   fetch('/api/rants')
  //     .then(res => res.json())
  //     .then(data => setRants(data))
  //     .catch(err => console.error(err));
  // }, []);

  return (
    <div>
      <div className="bg-yellow-100 border border-black p-2 mb-6 text-center font-bold text-red-600 animate-pulse">
        WARNING: CONTAINS STRONG OPINIONS AND ZERO ALGORITHMS
      </div>
      
      {rants.map(rant => (
        <Rant 
          key={rant.id}
          title={rant.title}
          date={rant.date}
          content={rant.content}
        />
      ))}
      
      <div className="text-center mt-8">
        <button className="bg-[#C0C0C0] border-2 border-outset px-4 py-2 font-bold active:border-inset disabled:opacity-50" disabled>
          LOAD MORE RANTS (DIAL-UP SPEED)
        </button>
      </div>
    </div>
  );
}