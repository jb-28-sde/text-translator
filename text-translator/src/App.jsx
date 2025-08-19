/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [textInput, setTextInput] = useState("");
  const [selectValue, setSelectValue] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const HandletextTranslation = async () => {
    if (!textInput || !selectValue) {
      alert("Please enter text and select a language.");
      return;
    }
    setLoading(true);
    try {
      const options = {
        method: "POST",
        url: "https://google-translator9.p.rapidapi.com/v2",
        headers: {
          "x-rapidapi-key": "2176ab8563mshb84d409115b422ap10ca9djsn634dafcab47b",
          "x-rapidapi-host": "google-translator9.p.rapidapi.com",
          "Content-Type": "application/json",
        },
        data: {
          q: textInput,
          source: "en",
          target: selectValue,
          format: "text",
        },
      };
      const response = await axios.request(options);
      setResult(response?.data?.data?.translations?.[0]?.translatedText);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-b from-[#5f9ea0] to-cyan-300">
      <div className="p-14 w-[650px] flex flex-col items-center gap-10 rounded-3xl border-[3px] border-white/70 backdrop-blur-xl bg-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
        <h1 className="text-5xl font-extrabold text-zinc-800 tracking-wide">Text Translator</h1>

        <textarea
          placeholder="Enter text..."
          className="h-36 w-full rounded-xl border-none ring-1 ring-zinc-300 focus:ring-4 focus:ring-blue-400 text-lg px-5 py-3 resize-none shadow-inner bg-white outline-none"
          onChange={(e) => setTextInput(e.target.value)}
          value={textInput}
        ></textarea>

        <textarea
          placeholder="Translation..."
          className="h-36 w-full rounded-xl border-none ring-1 ring-zinc-300 text-lg px-5 py-3 resize-none shadow-inner bg-white outline-none"
          value={result}
          readOnly
        ></textarea>

        <div className="w-full flex flex-col items-center gap-2">
          <label className="text-xl font-semibold text-zinc-700">Convert into</label>
          <select
            className="w-1/2 px-4 py-2 rounded-xl bg-white ring-1 ring-zinc-300 outline-none cursor-pointer shadow-md"
            onChange={(e) => setSelectValue(e.target.value)}
            value={selectValue}
          >
            <option value="">Select Language</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
          </select>
        </div>

        <button
          className="mt-2 px-10 py-3 bg-gradient-to-b from-purple-500 to-indigo-600 text-white rounded-xl font-bold text-lg tracking-wide shadow-lg hover:scale-105 transition-transform duration-200"
          onClick={HandletextTranslation}
        >
          {loading ? "Translating..." : "Translate"}
        </button>
      </div>
    </div>
  );
}
