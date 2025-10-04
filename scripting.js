/* ===========================
   DATA: students list (user-provided)
   =========================== */
const students = [
  { rollNo: '24H71F0001', name: 'Adivi Rajesh' },
  { rollNo: '24H71F0002', name: 'Akula Manasa' },
  { rollNo: '24H71F0003', name: 'Allamneni Deepthi' },
  { rollNo: '24H71F0004', name: 'Ambati Baby Ramya Sri' },
  { rollNo: '24H71F0005', name: 'Amanat Phani Sri Nikhitha' },
  { rollNo: '24H71F0006', name: 'Amanapareddy Nandini' },
  { rollNo: '24H71F0007', name: 'Annaparla Sai Lakshmi' },
  { rollNo: '24H71F0008', name: 'Appikarla Surya Kiran' },
  { rollNo: '24H71F0009', name: 'Bala Krishna Yadgiri' },
  { rollNo: '24H71F0010', name: 'Batula Nagarjuna' },
  { rollNo: '24H71F0011', name: 'Battula Lingamurala' },
  { rollNo: '24H71F0012', name: 'Bethapudi Nithin Kumar' },
  { rollNo: '24H71F0013', name: 'Boggavarapu V D K Sowmika' },
  { rollNo: '24H71F0014', name: 'Challa Sai Rachana' },
  { rollNo: '24H71F0015', name: 'Cheedella Sindhu' },
  { rollNo: '24H71F0016', name: 'Chegireddy Rangareddy' },
  { rollNo: '24H71F0017', name: 'Chinmayi Anand' },
  { rollNo: '24H71F0018', name: 'Chinmayi Narendra' },
  { rollNo: '24H71F0019', name: 'Chodimella Rajesh' },
  { rollNo: '24H71F0020', name: 'Damerla Vijaya Lakshmi' },
  { rollNo: '24H71F0021', name: 'Dasari Preveen Kumar' },
  { rollNo: '24H71F0022', name: 'Dava Tirumala Manasa' },
  { rollNo: '24H71F0023', name: 'Dendukuri Thamanei' },
  { rollNo: '24H71F0024', name: 'Devanaboina Swathi' },
  { rollNo: '24H71F0025', name: 'Dilsala Anusha' },
  { rollNo: '24H71F0026', name: 'Dubukula Manasa' },
  { rollNo: '24H71F0027', name: 'Dudekula Brahmaiah' },
  { rollNo: '24H71F0028', name: 'Galla Sowjanya' },
  { rollNo: '24H71F0029', name: 'Goripogu Naga Akhila' },
  { rollNo: '24H71F0030', name: 'Gunturu Kavitha' },
  { rollNo: '24H71F0031', name: 'Guttula Meghana Sri' },
  { rollNo: '24H71F0032', name: 'Illendula Jaya Sri Lakshmi' },
  { rollNo: '24H71F0033', name: 'Illipilla Vandana' },
  { rollNo: '24H71F0034', name: 'Janaki Ram Vennaboinna' },
  { rollNo: '24H71F0035', name: 'Kadiyala Jayaprakash' },
  { rollNo: '24H71F0036', name: 'Kakunuri Sravani' },
  { rollNo: '24H71F0037', name: 'Kamsani Lakshmi Parvathi' },
  { rollNo: '24H71F0038', name: 'Kancharla Venkateswarlu' },
  { rollNo: '24H71F0039', name: 'Kanche Anita' },
  { rollNo: '24H71F0040', name: 'Katuri Vani' },
  { rollNo: '24H71F0041', name: 'Kotireti Revathi' },
  { rollNo: '24H71F0042', name: 'Kotghundala Navya Sree' },
  { rollNo: '24H71F0043', name: 'Kuchupole Triveni' },
  { rollNo: '24H71F0044', name: 'Kurakala Sri Divya Jyothi' },
  { rollNo: '24H71F0045', name: 'Lanke Sujatha' },
  { rollNo: '24H71F0046', name: 'Lanka Venkata Ramya' },
  { rollNo: '24H71F0047', name: 'Machavarapu Lavanya' },
  { rollNo: '24H71F0048', name: 'Maheswari Tejavath' },
  { rollNo: '24H71F0049', name: 'Mahammad Johariah' },
  { rollNo: '24H71F0050', name: 'Malladi Sadiq' },
  { rollNo: '24H71F0051', name: 'Mamidala Jagadeesh Sumalath' },
  { rollNo: '24H71F0052', name: 'Mandapati Raja Sekhar' },
  { rollNo: '24H71F0053', name: 'Mathangi Rithika' },
  { rollNo: '24H71F0054', name: 'Mettu Sha Vankar Reddy' },
  { rollNo: '24H71F0055', name: 'Mettu Vinod' },
  { rollNo: '24H71F0056', name: 'Muthavarapu Prudhvi' },
  { rollNo: '24H71F0057', name: 'Musthyan Gopi Sai' },
  { rollNo: '24H71F0058', name: 'Mutva Siva Narayana' },
  { rollNo: '24H71F0059', name: 'N Suvankha Raju' },
  { rollNo: '24H71F0060', name: 'Naidu Mamata' },
  { rollNo: '24H71F0061', name: 'Nakka Sivaji' },
  { rollNo: '24H71F0062', name: 'Nalamalapu Lokesh Babu' },
  { rollNo: '24H71F0063', name: 'Nall Ravi' },
  { rollNo: '24H71F0064', name: 'Onamalla Hemalatha' },
  { rollNo: '24H71F0065', name: 'Peddi Ramya' },
  { rollNo: '24H71F0066', name: 'Paladugu Chandrasekhar' },
  { rollNo: '24H71F0067', name: 'Paramanth Naga Pavani' },
  { rollNo: '24H71F0068', name: 'Pandi Komal' },
  { rollNo: '24H71F0069', name: 'Papolu Durga Vara Prasad' },
  { rollNo: '24H71F0070', name: 'Parepalli Madhuri' },
  { rollNo: '24H71F0071', name: 'Parimi Moshe' },
  { rollNo: '24H71F0072', name: 'Pasam Anusha' },
  { rollNo: '24H71F0073', name: 'Patan Imran Khan' },
  { rollNo: '24H71F0074', name: 'Pedapudi Madhuri' },
  { rollNo: '24H71F0075', name: 'Polavarapu Sowmya' },
  { rollNo: '24H71F0076', name: 'Ponugumati Nirmal Kumar' },
  { rollNo: '24H71F0077', name: 'Pratipati Devi Vara Prasad' },
  { rollNo: '24H71F0078', name: 'Pushadapu Dileep' },
  { rollNo: '24H71F0079', name: 'Rachabanti Anitha' },
  { rollNo: '24H71F0080', name: 'Ramanadham Jayaveer' },
  { rollNo: '24H71F0081', name: 'Rayapureddy Maheswara Reddy' },
  { rollNo: '24H71F0082', name: 'Reddem Pallavi' },
  { rollNo: '24H71F0083', name: 'Revanth Sai Kumar Thumati' },
  { rollNo: '24H71F0084', name: 'Sayyad Hasem' },
  { rollNo: '24H71F0085', name: 'Shaik Abdul Fayaz Ahmad' },
  { rollNo: '24H71F0086', name: 'Shaik Jasmine' },
  { rollNo: '24H71F0087', name: 'Shaik Moulla' },
  { rollNo: '24H71F0088', name: 'Shaik Nafisa' },
  { rollNo: '24H71F0089', name: 'Shaik Revanna' },
  { rollNo: '24H71F0090', name: 'Shaik Yasmeen' },
  { rollNo: '24H71F0091', name: 'Sirigiri Pravalika' },
  { rollNo: '24H71F0092', name: 'Srivarathi Girish' },
  { rollNo: '24H71F0093', name: 'Tamminisetti Bhavani' },
  { rollNo: '24H71F0094', name: 'Tangirala Kareseshma' },
  { rollNo: '24H71F0095', name: 'Tanuri Nagamani' },
  { rollNo: '24H71F0096', name: 'Thamuri Madhavi' },
  { rollNo: '24H71F0097', name: 'Tharuni Hemanth' },
  { rollNo: '24H71F0098', name: 'Tungala Dharani' },
  { rollNo: '24H71F0099', name: 'Ummanaboina Vijaya Bhargavi' },
  { rollNo: '24H71F00A0', name: 'Velpuri Kumari' },
  { rollNo: '24H71F00A1', name: 'Vemula Akhil' },
  { rollNo: '24H71F00A2', name: 'Vemula Ganesh' },
  { rollNo: '24H71F00A3', name: 'Vemula Akash' },
  { rollNo: '24H71F00A4', name: 'Varagorla Akhil' },
  { rollNo: '24H71F00A5', name: 'Yarramala Anusha' },
  { rollNo: '24H71F00A6', name: 'Kalavakuntla Venkateswararao' },
  { rollNo: '24H71F00A7', name: 'Nazeena' },
  { rollNo: '24H71F00A8', name: 'T. Kalpana' },
  { rollNo: '24H71F00A9', name: 'Aravind' },
  { rollNo: '24H71F00B0', name: 'Chaitanya' }
];

/* ===========================
   Storage keys & state
   =========================== */
const STORAGE_KEY = 'mca_class_fund_v1';
let records = loadRecords(); // array of {id,rollNo,name,amount,payment,date}

/* ===========================
   DOM refs
   =========================== */
const searchInput = document.getElementById('searchInput');
const suggestionsEl = document.getElementById('suggestions');
const rollInput = document.getElementById('rollInput');
const nameInput = document.getElementById('nameInput');
const amountInput = document.getElementById('amountInput');
const btnPhone = document.getElementById('btnPhone');
const btnCash = document.getElementById('btnCash');
const addBtn = document.getElementById('addBtn');
const clearSelection = document.getElementById('clearSelection');
const recordsBody = document.getElementById('recordsBody');
const totalCollectedEl = document.getElementById('totalCollected');
const totalCountEl = document.getElementById('totalCount');
const saveBtn = document.getElementById('saveBtn');
const restoreBtn = document.getElementById('restoreBtn');
const clearBtn = document.getElementById('clearBtn');
const exportExcel = document.getElementById('exportExcel');
const exportPDF = document.getElementById('exportPDF');

let selectedPaymentType = 'Cash'; // default
setActiveType(selectedPaymentType);

/* ===========================
   Helpers
   =========================== */
function money(n){ return '₹' + Number(n||0).toLocaleString(); }
function uid(){ return 'r' + Date.now() + Math.floor(Math.random()*999); }

function saveRecords(){
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch(e) {
    console.error("Failed to save records:", e);
    showToast('Failed to save data: ' + e.message, 'error');
    return false;
  }
}

function loadRecords(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return [];
    return JSON.parse(raw);
  }catch(e){ 
    console.error("Failed to load records:", e);
    return []; 
  }
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  
  if (type === 'error') {
    toast.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
  }
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 500);
  }, 2000);
}

function validateForm(roll, name, amount) {
  if (!roll || !name) {
    showToast('Please select/enter Roll No and Name', 'error');
    return false;
  }
  if (!amount || amount <= 0) {
    showToast('Enter amount greater than 0', 'error');
    return false;
  }
  return true;
}

/* ===========================
   Autocomplete & selection
   =========================== */
searchInput.addEventListener('input', onSearchInput);
searchInput.addEventListener('focus', onSearchInput);
document.addEventListener('click', (e)=>{
  if(!suggestionsEl.contains(e.target) && e.target !== searchInput) {
    suggestionsEl.style.display='none';
  }
});

function onSearchInput(e){
  const q = searchInput.value.trim().toLowerCase();
  if(!q){ 
    suggestionsEl.style.display='none'; 
    return; 
  }
  
  const matches = students.filter(s=>{
    return s.rollNo.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
  }).slice(0,30);
  
  if(matches.length===0){ 
    suggestionsEl.style.display='none'; 
    return; 
  }
  
  suggestionsEl.innerHTML = matches.map(m=>
    `<div data-roll="${m.rollNo}" data-name="${m.name}">
      <strong>${m.rollNo}</strong> — ${m.name}
    </div>`
  ).join('');
  
  suggestionsEl.style.display='block';
  
  // click handler:
  Array.from(suggestionsEl.children).forEach(div=>{
    div.onclick = () => {
      const r = div.dataset.roll;
      const n = div.dataset.name;
      selectStudent(r,n);
      suggestionsEl.style.display='none';
      searchInput.value = '';
    };
  });
}

function selectStudent(roll,name){
  rollInput.value = roll;
  nameInput.value = name;
  amountInput.focus();
}

/* If user types roll manually and leaves, fill name if found */
rollInput.addEventListener('blur', ()=>{
  const r = rollInput.value.trim();
  if(!r) return;
  const match = students.find(s => s.rollNo.toLowerCase() === r.toLowerCase());
  if(match) {
    nameInput.value = match.name;
  } else {
    // Show error if roll number not found
    showToast('Roll number not found in student list', 'error');
  }
});

/* ===========================
   Payment type toggles
   =========================== */
btnPhone.addEventListener('click', ()=> setActiveType('PhonePe'));
btnCash.addEventListener('click', ()=> setActiveType('Cash'));

function setActiveType(type){
  selectedPaymentType = type;
  [btnPhone, btnCash].forEach(b => {
    b.classList.remove('active','btn-primary','btn-success');
    b.classList.add('btn-outline-primary', 'btn-outline-success');
  });
  
  if(type==='PhonePe'){
    btnPhone.classList.remove('btn-outline-primary');
    btnPhone.classList.add('btn-primary');
  } else {
    btnCash.classList.remove('btn-outline-success');
    btnCash.classList.add('btn-success');
  }
}

/* ===========================
   Add record
   =========================== */
addBtn.addEventListener('click', ()=>{
  const roll = rollInput.value.trim();
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value || 0);
  
  if (!validateForm(roll, name, amount)) return;
  
  const rec = {
    id: uid(),
    rollNo: roll,
    name,
    amount,
    payment: selectedPaymentType,
    date: new Date().toLocaleString()
  };
  
  records.unshift(rec); // newest on top
  if (saveRecords()) {
    refreshTable();
    // simple animation effect:
    addBtn.blur();
    showToast('Payment recorded successfully ✔');
    // clear amount but keep roll/name for multiple payments
    amountInput.value = '';
    amountInput.focus();
  }
});

/* ===========================
   Table render & actions
   =========================== */
function refreshTable(){
  recordsBody.innerHTML = '';
  if(records.length===0){
    recordsBody.innerHTML = `<tr><td colspan="7" class="small-muted text-center py-4">No records yet</td></tr>`;
  } else {
    records.forEach((r,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${records.length - i}</td>
        <td>${r.rollNo}</td>
        <td>${r.name}</td>
        <td>${r.amount}</td>
        <td>${r.payment}</td>
        <td>${r.date.split(',')[0] || r.date}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger" data-id="${r.id}" title="Delete record">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      `;
      const delBtn = tr.querySelector('button');
      delBtn.addEventListener('click', ()=> {
        if(!confirm('Delete this record?')) return;
        records = records.filter(x => x.id !== r.id);
        if (saveRecords()) {
          refreshTable();
          showToast('Record deleted');
        }
      });
      recordsBody.appendChild(tr);
    });
  }
  // totals
  const total = records.reduce((s,r)=> s + Number(r.amount || 0), 0);
  totalCollectedEl.textContent = money(total);
  totalCountEl.textContent = records.length;
}

/* ===========================
   Save / Restore / Clear
   =========================== */
saveBtn.addEventListener('click', ()=> {
  if (saveRecords()) {
    showToast('Data saved to browser storage');
  }
});

restoreBtn.addEventListener('click', ()=> {
  if(!confirm('This will load saved data from your browser storage (if available). Continue?')) return;
  records = loadRecords();
  refreshTable();
  showToast('Data restored');
});

clearBtn.addEventListener('click', ()=> {
  if(!confirm('Clear all records from this page (this will also remove localStorage)?')) return;
  records = [];
  if (saveRecords()) {
    refreshTable();
    showToast('All records cleared');
  }
});

/* quick clear selection */
clearSelection.addEventListener('click', ()=>{
  rollInput.value = '';
  nameInput.value = '';
  amountInput.value = '';
  searchInput.value = '';
  setActiveType('Cash');
});

/* ===========================
   Export: Excel (.xlsx) using SheetJS
   =========================== */
exportExcel.addEventListener('click', ()=>{
  if(records.length===0) {
    showToast('No records to export', 'error');
    return;
  }
  
  try {
    // Build array: columns: S.No, Roll, Name, Amount, Payment, Date
    const sheetData = [
      ['S.No','Roll No','Name','Amount (₹)','Payment','Date']
    ];
    records.slice().reverse().forEach((r,i)=>{
      sheetData.push([i+1, r.rollNo, r.name, r.amount, r.payment, r.date]);
    });
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(sheetData);
    XLSX.utils.book_append_sheet(wb, ws, 'Payments');
    XLSX.writeFile(wb, 'class_payments.xlsx');
    showToast('Excel file exported successfully');
  } catch(e) {
    console.error("Excel export failed:", e);
    showToast('Failed to export Excel file: ' + e.message, 'error');
  }
});

/* ===========================
   Export: PDF using jsPDF + autotable
   =========================== */
exportPDF.addEventListener('click', ()=>{
  if(records.length===0) {
    showToast('No records to export', 'error');
    return;
  }
  
  try {
    // use jsPDF from UMD
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF('landscape', 'pt', 'a4');
    const title = 'Class Payments - DVR AND DR HS MIC COLLEGE OF TECHNOLOGY';
    doc.setFontSize(14);
    doc.text(title, 40, 40);
    // prepare rows
    const body = [];
    records.slice().reverse().forEach((r,i)=>{
      body.push([i+1, r.rollNo, r.name, r.amount.toString(), r.payment, r.date]);
    });
    doc.autoTable({
      head: [['S.No','Roll No','Name','Amount (₹)','Payment','Date']],
      body,
      startY: 60,
      styles: { fontSize: 10 },
      headStyles: { fillColor: [124,58,237], textColor: 255 },
      alternateRowStyles: { fillColor: [245,245,250] }
    });
    doc.save('class_payments.pdf');
    showToast('PDF file exported successfully');
  } catch(e) {
    console.error("PDF export failed:", e);
    showToast('Failed to export PDF file: ' + e.message, 'error');
  }
});

/* ===========================
   Navbar functionality
   =========================== */
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    // Remove active class from all links
    document.querySelectorAll('.navbar-nav .nav-link').forEach(l => {
      l.classList.remove('section-active');
    });
    
    // Add active class to clicked link
    this.classList.add('section-active');
    
    // Handle navigation for different sections
    const target = this.getAttribute('href');
    if (target === '#home') {
      // Already on home page
      e.preventDefault();
    } else if (target === '#payments') {
      // Focus on payments table
      e.preventDefault();
      document.querySelector('.table-responsive').scrollIntoView({ 
        behavior: 'smooth' 
      });
    } else if (target === '#signup') {
      // Show signup message (placeholder)
      e.preventDefault();
      showToast('Signup feature coming soon!');
    }
  });
});

/* ===========================
   Initialization
   =========================== */
(function init(){
  // initial render
  refreshTable();
  
  // attach enter key for search to pick first suggestion if present
  searchInput.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
      e.preventDefault();
      const first = suggestionsEl.querySelector('div');
      if(first) {
        first.click();
      } else {
        // If no suggestions, try to find the student
        const q = searchInput.value.trim();
        if (q) {
          const match = students.find(s => 
            s.rollNo.toLowerCase() === q.toLowerCase() || 
            s.name.toLowerCase().includes(q.toLowerCase())
          );
          if (match) {
            selectStudent(match.rollNo, match.name);
          } else {
            showToast('No matching student found', 'error');
          }
        }
      }
    }
  });
  
  // Set home as active by default
  document.querySelector('.nav-link[href="#home"]').classList.add('section-active');
})();