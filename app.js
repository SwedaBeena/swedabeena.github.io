"use strict";
const records=[
{id:"T-0101",site:"Orchid Market",status:"Active",model:"Demo POS-A",last:"Today, 10:15",note:"Assigned to sample site and ready."},
{id:"T-0102",site:"Cedar Café",status:"Pending",model:"Demo POS-B",last:"Today, 09:30",note:"Awaiting mock handover confirmation."},
{id:"T-0103",site:"Harbor Books",status:"Active",model:"Demo POS-A",last:"Today, 08:45",note:"Sample device marked operational."},
{id:"T-0104",site:"Oak Retail",status:"Maintenance",model:"Demo POS-B",last:"Yesterday, 15:10",note:"Mock service ticket opened."},
{id:"T-0105",site:"Horizon Store",status:"Pending",model:"Demo POS-A",last:"Yesterday, 12:00",note:"Awaiting mock delivery."},
{id:"T-0106",site:"Maple Deli",status:"Active",model:"Demo POS-B",last:"Today, 09:58",note:"Sample inventory status confirmed."}
];
const rows=document.querySelector("#rows"), search=document.querySelector("#search"), filter=document.querySelector("#status"), details=document.querySelector("#details");
const setText=(id,n)=>document.getElementById(id).textContent=n;
setText("total", records.length);setText("active",records.filter(v=>v.status==="Active").length);setText("pending",records.filter(v=>v.status==="Pending").length);
function render(){
  const term=search.value.trim().toLowerCase();
  const matches=records.filter(r=>(filter.value==="all"||r.status===filter.value)&&[r.id,r.site].some(x=>x.toLowerCase().includes(term)));
  rows.replaceChildren();
  if(!matches.length){const tr=document.createElement("tr");const cell=document.createElement("td");cell.colSpan=3;cell.textContent="No sample devices match your search.";tr.append(cell);rows.append(tr);return;}
  matches.forEach(r=>{
    const tr=document.createElement("tr"), device=document.createElement("td"), name=document.createElement("button"), site=document.createElement("td"), state=document.createElement("td"), badge=document.createElement("span");
    name.type="button";name.className="device-link";name.textContent=r.id;name.addEventListener("click",()=>{details.textContent=r.id+" · "+r.model+" · "+r.site+" · "+r.status+". "+r.note+" Last sample update: "+r.last+".";});
    device.append(name);site.textContent=r.site;badge.className="status "+r.status.toLowerCase();badge.textContent=r.status;state.append(badge);tr.append(device,site,state);rows.append(tr);
  });
}
search.addEventListener("input",()=>{render();details.textContent="Choose a device to view its sample details.";});
filter.addEventListener("change",()=>{render();details.textContent="Choose a device to view its sample details.";});
render();
