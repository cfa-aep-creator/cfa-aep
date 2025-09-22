const PEOPLE = [
  "Véronique P.","Didier P.","Florian P.","Johanna Y.","Océane B.",
  "Grégory L.","Paul S.","Sabine","Sarah","Yasmine","Romane","Kaoutar","Manal"
];
const SKILLS = [
  "Concevoir programme / Ingénierie pédagogique",
  "Animer des sessions (méthodes actives)",
  "Digital learning (LMS, e-learning)",
  "Diagnostic socio-pro & parcours d’insertion",
  "Réseau entreprises & placements",
  "Pilotage d’activité & KPI",
  "Management d’équipe / communication interne",
  "Doctolib / Crossway / Hellodoc",
  "SESAM-Vitale / facturation",
  "Accueil patient / dossiers médicaux",
  "ERP/CRM & gestion documentaire",
  "Écrits professionnels / orthographe",
  "RGPD & hygiène/sécurité",
  "RSE / égalité / accessibilité"
];
function renderGlobalTable(containerId){
  const container = document.getElementById(containerId);
  const tbl = document.createElement('table');
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  const th0 = document.createElement('th'); th0.textContent = "Compétence"; hr.appendChild(th0);
  PEOPLE.forEach(p=>{const th=document.createElement('th');th.textContent=p;hr.appendChild(th);});
  const thN = document.createElement('th'); thN.textContent="Remarques / corrections"; hr.appendChild(thN);
  thead.appendChild(hr); tbl.appendChild(thead);
  const tbody = document.createElement('tbody');
  SKILLS.forEach(label=>{
    const tr = document.createElement('tr');
    const th = document.createElement('th'); th.textContent = label; tr.appendChild(th);
    PEOPLE.forEach(()=>{const td=document.createElement('td');td.innerHTML='<input type="checkbox" />';tr.appendChild(td);});
    const tdN = document.createElement('td'); tdN.innerHTML='<textarea placeholder="Notes..."></textarea>'; tr.appendChild(tdN);
    tbody.appendChild(tr);
  });
  tbl.appendChild(tbody);
  const tfoot = document.createElement('tfoot');
  const fr = document.createElement('tr'); fr.className='totaux';
  const thT = document.createElement('th'); thT.textContent = "Totaux ✔️ par personne"; fr.appendChild(thT);
  PEOPLE.forEach((_,i)=>{const td=document.createElement('td');td.textContent='0';td.dataset.totalCol=i;fr.appendChild(td);});
  const tdDash = document.createElement('td'); tdDash.textContent='—'; fr.appendChild(tdDash);
  tfoot.appendChild(fr); tbl.appendChild(tfoot);
  tbl.addEventListener('change', ()=>{
    const colTotals = Array(PEOPLE.length).fill(0);
    tbody.querySelectorAll('tr').forEach(row=>{
      [...row.querySelectorAll('td')].slice(0,PEOPLE.length).forEach((cell,i)=>{
        const cb = cell.querySelector('input[type="checkbox"]');
        if(cb && cb.checked) colTotals[i]++;
      });
    });
    [...tfoot.querySelectorAll('td')].forEach(td=>{
      if(td.dataset.totalCol!==undefined) td.textContent = colTotals[td.dataset.totalCol|0];
    });
  });
  container.innerHTML=''; container.appendChild(tbl);
}
document.addEventListener("DOMContentLoaded", ()=>{
  renderGlobalTable("tbl-global");
  const clearBtn=document.getElementById("btn-clear");
  if(clearBtn){clearBtn.addEventListener("click", ()=>{
    document.querySelectorAll("#p4 input[type='checkbox']").forEach(cb=>cb.checked=false);
    document.querySelector("#p4 table").dispatchEvent(new Event("change"));
  });}
});