"use client";

import RequestRow from "./RequestRow";

export default function DemoRequestsTable({

loading,
requests,
setRequests

}){

return(

<div className="overflow-x-auto rounded-xl bg-white shadow-lg">

<table className="min-w-full">

<thead className="bg-blue-600 text-white">

<tr>

<th className="p-4 text-left">Name</th>
<th className="p-4 text-left">Phone</th>
<th className="p-4 text-left">Email</th>
<th className="p-4 text-left">Course</th>
<th className="p-4 text-left">Message</th>
<th className="p-4 text-left">Status</th>
<th className="p-4 text-left">Actions</th>

</tr>

</thead>

<tbody>

{loading ? (

<tr>

<td colSpan={7} className="p-8 text-center">

Loading...

</td>

</tr>

) : requests.length===0 ? (

<tr>

<td colSpan={7} className="p-8 text-center">

No Requests

</td>

</tr>

) : (

requests.map((item)=>(

<RequestRow

key={item._id}

item={item}

setRequests={setRequests}

/>

))

)}

</tbody>

</table>

</div>

)

}