import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/prompts";
import AsciiTable from "~/wrapper-components/ascii-table";
import { categories, prompts } from "~/.server/prompts";

const ITEMS_PER_PAGE = 12;

export function loader() {
	return { prompts, categories };
}

export default function Prompts({ loaderData }: Route.ComponentProps) {
	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
	const observerTarget = useRef<HTMLDivElement>(null);

	const matching = selectedCategory
		? loaderData.prompts.filter(
				(p) => p.metadata?.category === selectedCategory,
			)
		: loaderData.prompts;
	const hasMore = visibleCount < matching.length;

	function handleCategoryChange(category: string | null) {
		setSelectedCategory(category);
		setVisibleCount(ITEMS_PER_PAGE);
	}

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	useEffect(() => {
		if (!hasMore || !observerTarget.current) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					setVisibleCount((count) => count + ITEMS_PER_PAGE);
				}
			},
			{ threshold: 1.0 },
		);
		observer.observe(observerTarget.current);

		return () => observer.disconnect();
		// Re-observe after each page so a still-visible target loads the next one.
	}, [visibleCount, hasMore, selectedCategory]);

	return (
		<div className="space-y-4 contain-layout">
			{/* Category Filter */}
			<div className="sticky top-0 bg-white dark:bg-gray-950 py-2 z-10 flex flex-wrap gap-2 items-center justify-between font-tech">
				<div className="flex flex-wrap gap-2 items-center">
					<button
						onClick={() => handleCategoryChange(null)}
						className={`px-3 py-1 text-sm transition-colors ${
							selectedCategory === null
								? "font-bold"
								: "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
						}`}
						type="button"
					>
						All
					</button>
					{loaderData.categories.map((category) => (
						<button
							key={category}
							onClick={() => handleCategoryChange(category)}
							type="button"
							className={`px-3 py-1 text-sm transition-colors ${
								selectedCategory === category
									? "font-bold"
									: "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
							}`}
						>
							{category}
						</button>
					))}
				</div>

				<button
					onClick={scrollToTop}
					type="button"
					className="px-3 py-1 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
				>
					scroll to top^
				</button>
			</div>

			<div className="transform-gpu will-change-auto">
				<AsciiTable prompts={matching.slice(0, visibleCount)} />
			</div>
			<div ref={observerTarget} className="h-4">
				{!hasMore && (
					<div className="text-center font-tech text-gray-500 dark:text-gray-400 py-4">
						<div className="ascii-border-simple">
							<div className="p-4">
								<p>+--[ No More Prompts ]--+</p>
								<p className="text-sm mt-2">
									You've reached the end of the list
								</p>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
