"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CarInstallmentPage() {
  const [carPrice, setCarPrice] = useState("");
  const [downPaymentAmount, setDownPaymentAmount] = useState("");
  const [downPaymentPercent, setDownPaymentPercent] = useState("15");
  const [interestRate, setInterestRate] = useState("");
  const [loanTerm, setLoanTerm] = useState("12");
  const [monthlyPayment, setMonthlyPayment] = useState("0.00");

  const loanTerms = [12, 24, 36, 48, 60, 72];
  const downPaymentOptions = [15, 20, 25, 30, 35];

  useEffect(() => {
    if (carPrice && downPaymentPercent) {
      const dpAmount =
        parseFloat(carPrice) * (parseFloat(downPaymentPercent) / 100);
      setDownPaymentAmount(dpAmount.toFixed(2));
    } else {
      setDownPaymentAmount("");
    }
  }, [carPrice, downPaymentPercent]);

  const handleCalculate = () => {
    const price = parseFloat(carPrice);
    const down = parseFloat(downPaymentAmount);
    const rate = parseFloat(interestRate) / 100 / 12;
    const term = parseInt(loanTerm);

    if (
      isNaN(price) ||
      isNaN(down) ||
      isNaN(rate) ||
      isNaN(term) ||
      price <= 0
    ) {
      setMonthlyPayment("0.00");
      return;
    }

    const loanAmount = price - down;
    if (rate === 0) {
      setMonthlyPayment((loanAmount / term).toFixed(2));
      return;
    }

    const pmt = (loanAmount * rate) / (1 - Math.pow(1 + rate, -term));
    setMonthlyPayment(pmt.toFixed(2));
  };

  const handleReset = () => {
    setCarPrice("");
    setDownPaymentAmount("");
    setDownPaymentPercent("15");
    setInterestRate("");
    setLoanTerm("12");
    setMonthlyPayment("0.00");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-100 via-emerald-100 to-white flex items-center justify-center p-6">
      <div className="backdrop-blur-xl bg-white/70 border border-lime-200 rounded-3xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <Image
            src="/car_img.png"
            alt="Car Icon"
            width={100}
            height={100}
            className="mb-3 drop-shadow-md"
          />
          <h1 className="text-2xl font-bold text-lime-700">
            Car Installment Calculator
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            คำนวณค่างวดรถยนต์ของคุณแบบง่ายๆ
          </p>
        </div>

        {/* Inputs */}
        <div className="space-y-5">
          {/* Car Price */}
          <div className="relative">
            <input
              id="carPrice"
              type="number"
              value={carPrice}
              onChange={(e) => setCarPrice(e.target.value)}
              placeholder=" "
              className="peer w-full border border-gray-300 bg-transparent rounded-lg px-4 pt-4 pb-2 focus:ring-2 focus:ring-lime-400 outline-none transition"
            />
            <label
              htmlFor="carPrice"
              className="absolute text-gray-500 text-sm left-4 top-2.5 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
            >
              ราคารถ (บาท)
            </label>
          </div>

          {/* Down Payment Options */}
          <div>
            <label className="block text-gray-700 text-sm mb-2">
              เงินดาวน์ (%)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {downPaymentOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setDownPaymentPercent(String(option))}
                  className={`rounded-xl py-2 text-sm font-medium transition ${
                    downPaymentPercent === String(option)
                      ? "bg-lime-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-lime-100"
                  }`}
                >
                  {option}%
                </button>
              ))}
            </div>
          </div>

          {/* Down Payment Amount */}
          <div className="relative">
            <input
              id="downPaymentAmount"
              type="number"
              value={downPaymentAmount}
              readOnly
              placeholder=" "
              className="peer w-full border border-gray-300 bg-gray-100 rounded-lg px-4 pt-4 pb-2 focus:ring-2 focus:ring-lime-400 outline-none transition"
            />
            <label
              htmlFor="downPaymentAmount"
              className="absolute text-gray-500 text-sm left-4 top-2.5"
            >
              เงินดาวน์ (บาท)
            </label>
          </div>

          {/* Interest Rate */}
          <div className="relative">
            <input
              id="interestRate"
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder=" "
              className="peer w-full border border-gray-300 bg-transparent rounded-lg px-4 pt-4 pb-2 focus:ring-2 focus:ring-lime-400 outline-none transition"
            />
            <label
              htmlFor="interestRate"
              className="absolute text-gray-500 text-sm left-4 top-2.5 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all"
            >
              ดอกเบี้ยต่อปี (%)
            </label>
          </div>

          {/* Loan Term */}
          <div>
            <label
              htmlFor="loanTerm"
              className="block text-gray-700 text-sm mb-2"
            >
              จำนวนเดือนที่ใช้ผ่อน
            </label>
            <select
              id="loanTerm"
              value={loanTerm}
              onChange={(e) => setLoanTerm(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:ring-2 focus:ring-lime-400 outline-none"
            >
              {loanTerms.map((term) => (
                <option key={term} value={term}>
                  {term} เดือน
                </option>
              ))}
            </select>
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
          <p className="text-gray-700 text-lg font-medium">ต้องผ่อนต่องวด</p>
          <p className="text-3xl font-bold text-lime-700 mt-1">
            {monthlyPayment} บาท
          </p>
        </div>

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
