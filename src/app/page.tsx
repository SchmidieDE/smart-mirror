import { Clock, Cloud, Sun, Thermometer } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold mb-4">Smart Mirror</h1>
      <p className="text-xl text-gray-400 mb-12">Dein intelligenter Spiegel</p>

      <div className="grid grid-cols-2 gap-8 max-w-2xl w-full">
        <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center gap-3">
          <Clock className="w-10 h-10 text-blue-400" />
          <span className="text-3xl font-mono">--:--</span>
          <span className="text-sm text-gray-500">Uhrzeit</span>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center gap-3">
          <Thermometer className="w-10 h-10 text-red-400" />
          <span className="text-3xl font-mono">--°C</span>
          <span className="text-sm text-gray-500">Temperatur</span>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center gap-3">
          <Sun className="w-10 h-10 text-yellow-400" />
          <span className="text-3xl font-mono">--</span>
          <span className="text-sm text-gray-500">Wetter</span>
        </div>

        <div className="bg-white/5 rounded-2xl p-6 flex flex-col items-center gap-3">
          <Cloud className="w-10 h-10 text-gray-400" />
          <span className="text-3xl font-mono">--%</span>
          <span className="text-sm text-gray-500">Luftfeuchtigkeit</span>
        </div>
      </div>

      <p className="mt-12 text-sm text-gray-600">Smart Mirror v0.1.0</p>
    </main>
  );
}
