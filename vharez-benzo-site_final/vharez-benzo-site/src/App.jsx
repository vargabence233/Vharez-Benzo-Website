
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const beats = [
  {
    title: "Heavenly Fire",
    url: "/beats/heavenly-fire.mp3",
    price: "$49.99"
  },
  {
    title: "Urban Halo",
    url: "/beats/urban-halo.mp3",
    price: "$59.99"
  },
  {
    title: "Divine Streets",
    url: "/beats/divine-streets.mp3",
    price: "$69.99"
  }
];

export default function VharezBenzoSite() {
  const [playing, setPlaying] = useState(null);
  const audioRef = useState(new Audio())[0];

  const togglePlay = (beat) => {
    if (playing === beat.title) {
      audioRef.pause();
      setPlaying(null);
    } else {
      audioRef.src = beat.url;
      audioRef.play();
      setPlaying(beat.title);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold text-center mb-8"
      >
        Vharez Benzo
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.6, duration: 0.8 }}
        className="text-center mb-10 text-xl"
      >
        Producer | Artist | Beat Architect
      </motion.p>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {beats.map((beat) => (
          <Card key={beat.title} className="bg-gray-900 rounded-2xl shadow-lg p-4">
            <CardContent className="flex flex-col items-center">
              <h2 className="text-2xl font-semibold mb-2">{beat.title}</h2>
              <div className="flex gap-4 items-center mb-4">
                <Button onClick={() => togglePlay(beat)} size="icon" variant="secondary">
                  {playing === beat.title ? <Pause /> : <Play />}
                </Button>
                <span className="text-lg">{beat.price}</span>
              </div>
              <Button variant="default" className="w-full">
                <ShoppingCart className="mr-2" /> Buy Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <footer className="text-center mt-16 text-sm text-gray-400">
        © 2025 Vharez Benzo. All rights reserved.
      </footer>
    </main>
  );
}
