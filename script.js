const views=document.querySelectorAll('.view');
document.querySelectorAll('.nav').forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll('.nav').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    views.forEach(v=>v.classList.remove('active'));
    document.getElementById(b.dataset.view).classList.add('active');
  };
});

function PV(p){return 7758*p.area*p.h*p.phi}
function fo(p){return p.mu_w/(p.mu_o+p.mu_w)}

let chart=null;

run.onclick=()=>{
  const p={phi:+phi.value,area:+area.value,h:+h.value,sw_i:+sw_i.value,
           mu_o:+mu_o.value,mu_w:+mu_w.value,q1:+q1.value,q2:+q2.value,q3:+q3.value};
  const q=[p.q1,p.q2,p.q3][scenario.value-1];
  const daysN=+days.value;
  let sw=p.sw_i,acum=0;
  table.innerHTML='';
  const data=[];
  for(let d=0;d<=daysN;d++){
    if(d>0) sw+=q/PV(p);
    acum+=q*fo(p);
    data.push(acum);
    table.innerHTML+=`<tr><td>${d}</td><td>${sw.toFixed(3)}</td><td>${acum.toFixed(0)}</td></tr>`;
  }
  document.getElementById('results-box').innerHTML=
    `<b>Escenario:</b> ${scenario.options[scenario.selectedIndex].text}<br>
     <b>Tiempo simulado:</b> ${daysN} días<br>
     <b>Producción acumulada:</b> ${acum.toFixed(0)} bbl`;

  document.querySelector('[data-view="results"]').click();

  const ctx=document.getElementById('chart');
  if(chart) chart.destroy();
  chart=new Chart(ctx,{type:'line',
    data:{labels:data.map((_,i)=>i),
    datasets:[{label:'Producción acumulada (bbl)',data:data,borderColor:'#4a90e2'}]}});
};
