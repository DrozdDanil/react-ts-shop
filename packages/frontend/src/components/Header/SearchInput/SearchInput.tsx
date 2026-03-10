// import React, {useState} from "react";

// function searchProduct(){
// 	const 
// }

export const SearchInput = () => {
	return(
		<div className="relative">
				<input type="search" placeholder="Search" name="SearchInput" className="w-xs h-lg  bg-gray-200 rounded-xl py-1 text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm tracking-wide pl-4 pr-12"/>
				<button type="submit" className="absolute top-0 right-0 bottom-0 pl-2.5 pr-2 w-10 flex items-center bg-blue-500 hover:bg-blue-600 rounded-xl border border-gray-300 text-white transition-colors">
				<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path  stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
				</svg>
				</button>
			</div>
	);
}

export default SearchInput;