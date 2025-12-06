import React, { useState } from "react";
import attractions from "./data/osaka_attractions.json";
import type { UserProfile, Attraction } from "./logic/scoring";
import type { Itinerary } from "./logic/itinerary";
import { generateItinerary } from "./logic/itinerary";
import { PreferenceForm } from "./ui/PreferenceForm";
import { DayCard } from "./ui/DayCard";
const attractionsData = attractions as Attraction[];

export const App: React.FC = () => {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);

  const handleGenerate = (user: UserProfile, numDays: number) => {
    const result = generateItinerary(user, attractionsData, numDays);
    setItinerary(result);
  };

  return (
    <div className="min-h-screen bg-cornsilk-700 text-black_forest-500">
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <header className="border-b border-olive_leaf-800 pb-6">
          <h1 className="text-3xl font-light text-black_forest-500 tracking-tight">
            Osaka Itinerary Planner
          </h1>
          <p className="text-sm text-olive_leaf-600 mt-2">
            Set your preferences to generate a practical, time-based itinerary.
          </p>
        </header>

        <PreferenceForm onGenerate={handleGenerate} />

        {itinerary && (
          <section className="space-y-4 mt-8">
            <h2 className="text-lg font-medium text-black_forest-500 border-b border-olive_leaf-800 pb-2">
              Your Itinerary
            </h2>
            <div className="space-y-4">
              {itinerary.days.map((day) => (
                <DayCard key={day.dayIndex} day={day} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
