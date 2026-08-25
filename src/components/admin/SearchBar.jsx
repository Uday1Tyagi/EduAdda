"use client";

export default function SearchBar({
search,
setSearch
}){

return(

<div className="mb-6">

<input
type="text"
placeholder="🔍 Search..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4"
/>

</div>

);

}