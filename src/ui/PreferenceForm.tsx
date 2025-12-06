import React, { useState } from "react";
import type { UserProfile, Level, Budget } from "../logic/scoring";

type Props = {
    onGenerate: (user: UserProfile, numDays: number) => void;
};

export const PreferenceForm: React.FC<Props> = ({ onGenerate }) => {
    const [numDays, setNumDays] = useState(3);

    const [interests, setInterests] = useState<UserProfile["interests"]>({
        food: 0,
        culture: 0,
        nature: 0,
        shopping: 0,
        photo_view: 0,
        family_kids: 0,
        nightlife: 0,
    });

    const [energyLevel, setEnergyLevel] = useState<Level>("medium");
    const [walkingTolerance, setWalkingTolerance] = useState<Level>("medium");
    const [crowdTolerance, setCrowdTolerance] = useState<Level>("medium");
    const [budgetLevel, setBudgetLevel] = useState<Budget>("mid");

    const handleInterestChange = (key: keyof UserProfile["interests"], value: number) => {
        setInterests((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const user: UserProfile = {
            interests,
            energyLevel,
            walkingTolerance,
            crowdTolerance,
            budgetLevel,
        };

        onGenerate(user, numDays);
    };

    return (
        <section className="bg-cornsilk-600 rounded-xl shadow-lg border-2 border-olive_leaf-700 p-8">
            <form className="space-y-10" onSubmit={handleSubmit}>
                <div className="space-y-5">
                    <h3 className="text-base font-medium text-olive_leaf-400 tracking-wide">Trip Settings</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">Days</label>
                            <input
                                type="number"
                                min={1}
                                max={5}
                                value={numDays}
                                onChange={(e) => setNumDays(Number(e.target.value))}
                                className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">Energy</label>
                            <div className="relative">
                                <select
                                    value={energyLevel}
                                    onChange={(e) => setEnergyLevel(e.target.value as Level)}
                                    className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 pr-8 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all appearance-none"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                                <svg className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 w-4 h-4 text-black_forest-500" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">Walking</label>
                            <div className="relative">
                                <select
                                    value={walkingTolerance}
                                    onChange={(e) => setWalkingTolerance(e.target.value as Level)}
                                    className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 pr-8 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all appearance-none"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                                <svg className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 w-4 h-4 text-black_forest-500" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">Crowds</label>
                            <div className="relative">
                                <select
                                    value={crowdTolerance}
                                    onChange={(e) => setCrowdTolerance(e.target.value as Level)}
                                    className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 pr-8 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all appearance-none"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                                <svg className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 w-4 h-4 text-black_forest-500" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">Budget</label>
                            <div className="relative">
                                <select
                                    value={budgetLevel}
                                    onChange={(e) => setBudgetLevel(e.target.value as Budget)}
                                    className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 pr-8 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all appearance-none"
                                >
                                    <option value="budget">Budget</option>
                                    <option value="mid">Mid</option>
                                    <option value="high">High</option>
                                </select>
                                <svg className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 w-4 h-4 text-black_forest-500" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">
                                Days
                            </label>
                            <input
                                type="number"
                                min={1}
                                max={5}
                                value={numDays}
                                onChange={(e) => setNumDays(Number(e.target.value))}
                                className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">
                                Energy
                            </label>
                            <select
                                value={energyLevel}
                                onChange={(e) => setEnergyLevel(e.target.value as Level)}
                                className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-olive_leaf-400 mb-2">
                                Walking
                            </label>
                            <select
                                value={walkingTolerance}
                                onChange={(e) => setWalkingTolerance(e.target.value as Level)}
                                className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs text-olive_leaf-400 mb-1.5">
                                Crowds
                            </label>
                            <select
                                value={crowdTolerance}
                                onChange={(e) => setCrowdTolerance(e.target.value as Level)}
                                className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs text-olive_leaf-400 mb-1.5">
                                Budget
                            </label>
                            <select
                                value={budgetLevel}
                                onChange={(e) => setBudgetLevel(e.target.value as Budget)}
                                className="w-full border-2 border-olive_leaf-700 rounded-lg px-3 py-2 text-sm bg-cornsilk-700 shadow-sm focus:outline-none focus:border-copperwood-500 focus:ring-2 focus:ring-copperwood-200 transition-all"
                            >
                                <option value="budget">Budget</option>
                                <option value="mid">Mid</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                    </div> */}
                </div>

                {/* Interest sliders */}
                <div className="space-y-6">
                    <h3 className="text-base font-medium text-olive_leaf-400 tracking-wide">Interests</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {(
                            [
                                ["food", "Food & Markets"],
                                ["culture", "Temples & Museums"],
                                ["nature", "Parks & Nature"],
                                ["shopping", "Shopping"],
                                ["photo_view", "Views & Photography"],
                                ["family_kids", "Family & Kids"],
                                ["nightlife", "Night & Neon"],
                            ] as [keyof UserProfile["interests"], string][]
                        ).map(([key, label]) => (
                            <div key={key}>
                                <div className="flex items-center justify-between mb-3">
                                    <label className="text-sm font-medium text-black_forest-500">
                                        {label}
                                    </label>
                                    <span className="flex items-center justify-center w-7 h-7 text-sm font-bold text-cornsilk-500 bg-copperwood-500 rounded-full shadow-sm">
                                        {interests[key]}
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={5}
                                    value={interests[key]}
                                    onChange={(e) => handleInterestChange(key, Number(e.target.value))}
                                    className="w-full h-2 bg-olive_leaf-800 rounded-full appearance-none cursor-pointer accent-copperwood-500 shadow-inner"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    className="px-8 py-3 bg-copperwood-500 text-cornsilk-500 text-base font-medium rounded-lg hover:bg-copperwood-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                >
                    Generate Itinerary
                </button>
            </form>
        </section>
    );
};
