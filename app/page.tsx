import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-white to-green-100 p-6">
      
      {/* Central Card */}
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-12 border border-pink-200 transform transition-all duration-500 hover:scale-105">
        
        {/* Header */}
        <h1 className="text-6xl font-extrabold text-center mb-6 text-green-700 tracking-tight drop-shadow-md">
          Hospital Appointment Scheduler
        </h1>

        {/* Subtitle */}
        <p className="text-center text-gray-700 mb-10 text-lg md:text-xl leading-relaxed">
          Welcome to our advanced appointment scheduling system. Effortlessly manage doctor schedules,
          appointments, and patient flow with ease and efficiency.
        </p>

        {/* CTA Button */}
        <div className="flex justify-center mb-12">
          <Link
            href="/schedule"
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-4 px-10 rounded-full shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            Go to Schedule
          </Link>
        </div>

        {/* Doctors Section */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 shadow-inner">
          <h2 className="text-2xl font-semibold text-green-700 mb-4 text-center">
            Available Doctors
          </h2>
          <ul className="text-gray-700 text-center space-y-3 text-lg md:text-base">
            <li>• Dr. Sarah Chen – Cardiology</li>
            <li>• Dr. Michael Rodriguez – Pediatrics</li>
            <li>• Dr. Emily Johnson – General Practice</li>
          </ul>
        </div>

      </div>

      {/* Footer */}
      <footer className="mt-12 text-sm text-gray-500 text-center">
        © 2025 <span className="font-semibold text-green-700">HealthConnect</span> — All rights reserved.
      </footer>
    </main>
  );
}
