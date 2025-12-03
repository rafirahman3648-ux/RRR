"use client";

import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LoaderCircle, Sparkles } from "lucide-react";
import Image from "next/image";


const CreateAds = () => {
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);

  const GenerateAIVideoScript = async () => {
    setLoading(true);
    const result = await Axis3DIcon.post('/api/generate-script', {
      topic: userInput
    });
    console.log(result.data);
    setLoading(false);
  }

  return (
    <div className="p-10 mt-32 flex flex-col gap-5">

      {/* Centered Image */}
      <div className="flex justify-center mt-8">
        <Image
          src="/B.png"
          alt="Banner"
          width={180}
          height={200}
          className="rounded-lg"
        />
      </div>

      {/* Heading */}
      <h2 className="font-extrabold text-4xl text-center tracking-tight text-black">
        Create AI Video Ads in Just One Click
      </h2>

      {/* Paragraph */}
      <p className="text-center max-w-2xl mx-auto text-gray-600 leading-relaxed text-lg">
        Instantly turn your ideas into high-quality video ads.
        No editing skills needed — our AI does all the work. 
        Create, customize, and publish in seconds.
      </p>

      {/* Input */}
      <Input
        type="text"
        placeholder="Enter the topic or product info"
        className="w-full max-w-3xl mx-auto mt-6 h-14 px-5 text-lg rounded-3xl border border-gray-200 bg-white shadow-md focus:border-black focus:ring-4 focus:ring-black/5 transition-all duration-300 placeholder:text-gray-400"
      />

      {/* Button with Sparkles icon */}
      <Button
        variant="secondary"
        size="lg"
        disabled={loading}
        onClick={GenerateAIVideoScript}
        className="w-56 mx-auto mt-6 font-bold text-lg rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
      >
        {loading 
          ? <LoaderCircle className='animate-spin' /> 
          : <Sparkles className="w-5 h-5 text-yellow-500 animate-bounce drop-shadow-[0_0_8px_rgba(255,200,0,0.7)] transition-all duration-300" />}
        Generate Video
      </Button>
    </div>
  );
}

export default CreateAds;

