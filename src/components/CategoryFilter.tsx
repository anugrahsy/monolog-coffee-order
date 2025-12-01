import React from "react";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
    categories: string[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
}

export function CategoryFilter({
    categories,
    activeCategory,
    onSelectCategory,
}: CategoryFilterProps) {
    return (
        <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border py-2">
            <div className="flex overflow-x-auto no-scrollbar px-4 gap-2 pb-1">
                <button
                    onClick={() => onSelectCategory("All")}
                    className={cn(
                        "flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                        activeCategory === "All"
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                >
                    All
                </button>
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onSelectCategory(category)}
                        className={cn(
                            "flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap",
                            activeCategory === category
                                ? "bg-primary text-primary-foreground shadow-md"
                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
}
