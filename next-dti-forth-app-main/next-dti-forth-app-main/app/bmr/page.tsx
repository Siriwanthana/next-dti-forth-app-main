"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [bmrResult, setBmrResult] = useState("0.00");

  const handleCalculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    if (isNaN(w) || isNaN(h) || isNaN(a) || w <= 0 || h <= 0 || a <= 0) {
      setBmrResult("Invalid Input");
      return;
    }

    let bmr = 0;
    if (gender === "male") {
      bmr = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmr = 10 * w + 6.25 * h - 5 * a - 161;
    }

    setBmrResult(bmr.toFixed(2));
  };

  const handleReset = () => {
    setWeight("");
    setHeight("");
    setAge("");
    setGender("male");
    setBmrResult("0.00");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-100 via-emerald-100 to-white flex items-center justify-center p-6">
      <div className="backdrop-blur-xl bg-white/70 border border-lime-200 rounded-3xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <Image
            src="/bmr_img.png"
            alt="BMR Icon"
            width={100}
            height={100}
            className="mb-3 drop-shadow-md"
          />
          <h1 className="text-2xl font-bold text-lime-700">BMR Calculator</h1>
          <p className="text-gray-500 text-sm mt-1">
            คำนวณอัตราการเผาผลาญพลังงานพื้นฐาน
          </p>
        </div>

        {/* Inputs */}
        <div className="space-y-5">
          {/* Weight */}
          <div className="relative">
            <input
              id="weight"
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder=" "
              className="peer w-full border border-gray-300 bg-transparent rounded-lg px-4 pt-4 pb-2 focus:ring-2 focus:ring-lime-400 outline-none transition"
            />
            <label
              htmlFor="weight"
              className="absolute text-gray-500 text-sm left-4 top-2.5 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
            >
              น้ำหนัก (กิโลกรัม)
            </label>
          </div>

          {/* Height */}
          <div className="relative">
            <input
              id="height"
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder=" "
              className="peer w-full border border-gray-300 bg-transparent rounded-lg px-4 pt-4 pb-2 focus:ring-2 focus:ring-lime-400 outline-none transition"
            />
            <label
              htmlFor="height"
              className="absolute text-gray-500 text-sm left-4 top-2.5 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
            >
              ส่วนสูง (เซนติเมตร)
            </label>
          </div>

          {/* Age */}
          <div className="relative">
            <input
              id="age"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder=" "
              className="peer w-full border border-gray-300 bg-transparent rounded-lg px-4 pt-4 pb-2 focus:ring-2 focus:ring-lime-400 outline-none transition"
            />
            <label
              htmlFor="age"
              className="absolute text-gray-500 text-sm left-4 top-2.5 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
            >
              อายุ (ปี)
            </label>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-gray-700 text-sm mb-2">เพศ</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setGender("male")}
                className={`rounded-xl py-2 font-medium transition ${
                  gender === "male"
                    ? "bg-lime-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-lime-100"
                }`}
              >
                👨 ชาย
              </button>
              <button
                onClick={() => setGender("female")}
                className={`rounded-xl py-2 font-medium transition ${
                  gender === "female"
                    ? "bg-lime-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-lime-100"
                }`}
              >
                👩 หญิง
              </button>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={handleCalculate}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-lime-500 to-green-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            🧮 คำนวณ
          </button>
          <button
            onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-red-400 text-white font-semibold py-3 rounded-xl shadow-lg hover:scale-105 transition"
          >
            🔄 รีเซ็ต
          </button>
        </div>

        {/* Result */}
        <div className="mt-8 text-center bg-lime-100 py-4 rounded-2xl border border-lime-300 shadow-inner">
          <p className="text-gray-700 text-lg font-medium">อัตราการเผาผลาญ</p>
          <p className="text-3xl font-bold text-lime-700 mt-1">
            {bmrResult} kcal/day
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-lime-600 hover:underline hover:text-lime-800 transition"
          >
            ⬅ กลับหน้า Home
          </Link>
        </div>
      </div>
    </div>
  );
}
