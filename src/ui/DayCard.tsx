import React from "react";
import type { ItineraryDay } from "../logic/itinerary";
import { minutesToTimeString } from "../logic/itinerary";

type DayCardProps = {
    day: ItineraryDay;
};

export const DayCard: React.FC<DayCardProps> = ({ day }) => {
    const hasItems = day.items.length > 0;

    return (
        <div className="bg-cornsilk-600 rounded-xl shadow-lg border-2 border-olive_leaf-700 p-6 hover:shadow-xl transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between mb-5 pb-5 border-b-2 border-olive_leaf-800">
                <div>
                    <h3 className="text-2xl font-light text-black_forest-500 tracking-tight">
                        Day {day.dayIndex + 1}
                    </h3>
                    <p className="text-sm text-olive_leaf-500 mt-1">
                        {day.zonesLabel}
                    </p>
                </div>

                <div className="flex gap-4 text-sm">
                    <div className="bg-sunlit_clay-100 px-3 py-2 rounded-lg">
                        <span className="font-medium text-sunlit_clay-500">{Math.round(day.totalMinutes / 60)}h</span>
                    </div>
                    <div className="bg-olive_leaf-100 px-3 py-2 rounded-lg">
                        <span className="font-medium text-olive_leaf-600">Energy {day.totalEnergy}</span>
                    </div>
                </div>
            </div>

            {/* Body */}
            {!hasItems ? (
                <p className="text-sm text-olive_leaf-400 py-6 text-center italic">
                    No activities scheduled for this day.
                </p>
            ) : (
                <ul className="space-y-4">
                    {day.items.map((item) => (
                        <li
                            key={item.attraction.id}
                            className="flex items-start justify-between py-4 border-l-4 border-sunlit_clay-500 pl-5 hover:border-copperwood-500 hover:bg-cornsilk-700 rounded-r-lg transition-all"
                        >
                            <div className="flex-1">
                                <div className="font-medium text-base text-black_forest-500 mb-2">
                                    {item.attraction.name}
                                </div>
                                <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-xs text-olive_leaf-500">
                                    <span className="font-medium">
                                        {minutesToTimeString(item.startMinute)}–{minutesToTimeString(item.endMinute)}
                                    </span>
                                    <span>{item.attraction.zone}</span>
                                    <span>{item.attraction.duration_minutes}m</span>
                                </div>
                                {item.attraction.tags.length > 0 && (
                                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-olive_leaf-500 font-medium">
                                        {item.attraction.tags.slice(0, 4).map((tag) => (
                                            <span key={tag} className="bg-olive_leaf-900 px-2 py-1 rounded">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
