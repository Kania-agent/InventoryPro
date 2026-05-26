const products=[
{n:"Wireless Mouse",sku:"WM-001",s:145,p:29.99,status:"ok"},{n:"USB-C Hub",sku:"UC-012",s:8,p:49.99,status:"low"},
{n:"Mechanical Keyboard",sku:"MK-003",s:67,p:89.99,status:"ok"},{n:"Monitor Stand",sku:"MS-008",s:3,p:34.99,status:"critical"},
{n:"Webcam HD",sku:"WC-005",s:28,p:59.99,status:"ok"},{n:"Desk Lamp",sku:"DL-011",s:52,p:24.99,status:"ok"},
{n:"Laptop Stand",sku:"LS-007",s:5,p:39.99,status:"low"},{n:"Headphones",sku:"HP-004",s:92,p:79.99,status:"ok"}
];
document.getElementById("invTable").innerHTML=products.map(p=>`<tr><td><strong>${p.n}</strong></td><td style="color:var(--muted)">${p.sku}</td><td style="font-weight:600;color:${p.s<10?"var(--danger)":"var(--text)"}">${p.s}</td><td>$${p.p}</td><td><span class="badge ${p.status==="ok"?"badge-success":p.status==="low"?"badge-warning":"badge-danger"}">${p.status}</span></td></tr>`).join("");
const cats2=[{n:"Electronics",v:45,c:"#059669"},{n:"Accessories",v:25,c:"#3b82f6"},{n:"Furniture",v:15,c:"#f59e0b"},{n:"Lighting",v:10,c:"#a855f7"},{n:"Other",v:5,c:"#64748b"}];
const cc=document.getElementById("catChart"),cctx=cc.getContext("2d");cc.width=400;cc.height=180;let ss3=-Math.PI/2;
cats2.forEach(c=>{const a=c.v/100*2*Math.PI;cctx.beginPath();cctx.moveTo(200,90);cctx.arc(200,90,70,ss3,ss3+a);cctx.fillStyle=c.c;cctx.fill();ss3+=a});
cctx.beginPath();cctx.arc(200,90,40,0,2*Math.PI);cctx.fillStyle="#111827";cctx.fill();
const supps=[{n:"TechSupply Co.",o:12,rating:4.8},{n:"GlobalParts Ltd.",o:8,rating:4.5},{n:"DirectSource",o:5,rating:4.2}];
document.getElementById("suppliers").innerHTML=supps.map(s=>`<div style="display:flex;align-items:center;gap:12px;padding:10px;border-bottom:1px solid var(--border)"><div style="flex:1"><strong style="font-size:.85rem">${s.n}</strong><div style="color:var(--muted);font-size:.75rem">${s.o} orders</div></div><span style="color:#f59e0b">⭐ ${s.rating}</span></div>`).join("");
