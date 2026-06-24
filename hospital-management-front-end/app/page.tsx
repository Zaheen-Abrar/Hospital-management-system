import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-white">
      <section className="container mx-auto px-6 py-16 lg:flex lg:items-center">
        <div className="lg:w-1/2">
         {/* <h2 className="text-blue-600 font-semibold tracking-wide uppercase">Select A Service</h2>*/}
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 sm:text-6xl">
            Best Caring, <br /> 
            <span className="text-blue-700">Better Doctors</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
            Experience world-class healthcare with our expert medical team. We provide 24/7 
            emergency services and skilled professionals for your family's needs.
          </p>
          
          <div className="mt-10 flex gap-4">
            <Link href="/registration" 
              className="px-8 py-3 bg-blue-700 text-white rounded-full font-medium hover:bg-blue-800 transition-all shadow-lg hover:shadow-blue-200">
              Get Started
            </Link>
            <Link href="/about" 
              className="px-8 py-3 border-2 border-blue-700 text-blue-700 rounded-full font-medium hover:bg-blue-50 transition-all">
              Learn More
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="hidden lg:block lg:w-1/2 relative">
          <div className="absolute -z-10 top-10 right-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
          <Image 
            src="/images/doctorpic.png" 
            alt="Medical Professional" 
            width={400} 
            height={400} 
            className="drop-shadow-2xl"
            
          />
        </div>
      </section>

      {/* Specialty Cards Section */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <SpecialtyCard title="Orthopedic" icon="🦴" color="blue" />
            <SpecialtyCard title="Dentistry" icon="🦷" color="sky" />
            <SpecialtyCard title="Neurology" icon="🧠" color="indigo" />
            <SpecialtyCard title="Cardiology" icon="❤️" color="blue" />
          </div>
        </div>
      </section>
    </div>
  );
}

function SpecialtyCard({ title, icon, color }: { title: string, icon: string, color: string }) {
  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border-b-4 border-blue-500 group cursor-pointer">
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold text-slate-800">{title} Department</h3>
      <p className="text-blue-600 mt-2 font-medium">Learn More →</p>
    </div>
  );
}