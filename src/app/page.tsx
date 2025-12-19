import React from 'react';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* 1. Background Division (Half and Half) */}
      <div className="relative flex-1 flex flex-col">
        
        {/* Background Colors */}
        <div className="absolute inset-0 flex flex-col -z-10">
          <div className="h-1/2 bg-blue-200"></div> {/* Top half color */}
          <div className="h-1/2 bg-gray-800"></div> {/* Bottom half color */}
        </div>

        {/* 2. Top Section: Left Pic, Center Text, Right Pic */}
        <div className="flex justify-between items-center p-10 h-1/2">
        {/* Left Image - 25% width */}
          <div className="w-1/4 flex justify-center">
            <img src="/marh3.jpg" alt="Left" className="w-40 h-40 object-cover rounded-lg shadow-md" />
          </div>
          {/* Center Text - 50% width */}
          <div className="w-2/4 text-center px-4 mx-auto">
  {/* Title color changed to Blue */}
  <h1 className="text-2xl font-bold mb-4 text-blue-700">Marhaba Properties</h1>
  
  {/* Description color changed to Black */}
  <p className="text-black text-1xl max-w-2xl mx-auto leading-relaxed">
      "Real estate market mein sahi faisla karna aksar mushkil hota hai, lekin hum 
      yahan aapki madad ke liye maujood hain. Chahe aap apna zati ghar banana chahte hon,
       commercial shop khareedna chahte hon ya plots mein investment ka irada rakhte hon,
        hamari team aapko mukammal rehnumai faraham karegi. Property se mutaliq kisi bhi maslay ya
       mashwaray ke liye
       hamare paas zaroor ayein. Aapka faida hamari pehli tarjeeh hai."
  </p>
</div>
{/* 3. Bottom Section: 3 Images Side by Side with Text */}
{/* Right Image - 25% width */}
          <div className="w-1/10 flex justify-center"/>
            <img src="/marh2.jpg" alt="Right" className="w-40 h-40 object-cover rounded-lg shadow-md" />
          </div>
          <div className="flex justify-around items-center h-1/2 p-10 bg-black/50">
          <div className="flex gap-4 w-full justify-center">
            <img src="/image5.jpg" alt="Img 1" className="w-64 h-48 object-cover rounded-xl shadow-lg" />
            <img src="/mahr1.jpg" alt="Img 2" className="w-64 h-48 object-cover rounded-xl shadow-lg" />
            <img src="/zaibe6.jpg" alt="Img 3" className="w-64 h-48 object-cover rounded-xl shadow-lg" />
          </div>
        {/* 4. Footer Section: Name and Contact */}
<div className="w-full py-6 bg-gray-600 text-blue-1200 text-center">
  <h2 className="text-2xl font-semibold">Aurang zaib jappa</h2>
  <p className="text-lg mt-2">WhatsApp / Contact: +92 300 2012466</p>
</div>
        </div>
      </div>
    </main>
  );
};