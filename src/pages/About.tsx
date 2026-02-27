export function About() {
  return (
    <div className="font-mono">
      <h2 className="text-4xl font-serif mb-6 border-b-2 border-black inline-block">WHO IS THE MISER?</h2>
      
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="shrink-0">
          <img 
            src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=grumpy%20old%20man%20staring%20at%20computer%20screen%20confused%20pixelated%2090s%20style&image_size=square" 
            alt="The Miser" 
            className="w-48 h-48 border-4 border-outset object-cover bg-gray-300"
          />
          <p className="text-xs text-center mt-1">Me, judging you.</p>
        </div>
        
        <div className="space-y-4 text-lg">
          <p>
            <span className="font-bold text-xl text-red-600">I AM 58 YEARS OLD.</span>
          </p>
          <p>
            I remember when phones were attached to the wall. I remember when you had to know things instead of asking a robot.
          </p>
          <p>
            I write this blog on a Pentium II running Windows 98. It has no Wi-Fi. I transfer the HTML files to a library computer via floppy disk. (Okay, that's a lie, but I wish it wasn't).
          </p>
          <p className="bg-black text-green-400 p-2 font-mono text-sm border-2 border-inset">
            &gt; SYSTEM_STATUS: ANGRY<br/>
            &gt; TOLERANCE_LEVEL: 0%<br/>
            &gt; APPS_INSTALLED: 0
          </p>
        </div>
      </div>

      <div className="border-t-4 border-double border-gray-400 pt-6">
        <h3 className="text-2xl font-bold mb-4">FAQ (FREQUENTLY ANNOYING QUESTIONS)</h3>
        
        <div className="space-y-6">
          <div>
            <p className="font-bold text-blue-800">Q: Can I follow you on Twitter/X?</p>
            <p>A: No. Get off my lawn.</p>
          </div>
          
          <div>
            <p className="font-bold text-blue-800">Q: Do you have an RSS feed?</p>
            <p>A: Yes. It is the only good technology ever invented.</p>
          </div>
          
          <div>
            <p className="font-bold text-blue-800">Q: Will you review my app?</p>
            <p>A: Yes. I hate it. Review over.</p>
          </div>
        </div>
      </div>
    </div>
  );
}