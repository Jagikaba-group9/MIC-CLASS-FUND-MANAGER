<?php
session_start();
include("connect.php");

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Homepage</title>
    <!-- Bootstrap -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

  <!-- Icons -->
  <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" rel="stylesheet">

  <!-- Custom CSS -->
  <link rel="stylesheet" href="event.css">

  <!-- SheetJS for Excel export -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
  <!-- jsPDF + AutoTable for PDF export -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"></script>

</head>
<body>
    <div style="text-align:center; padding:15%;">
      <p  style="font-size:50px; font-weight:bold;">
       Hello  <?php 
       if(isset($_SESSION['email'])){
        $email=$_SESSION['email'];
        $query=mysqli_query($conn, "SELECT users.* FROM `users` WHERE users.email='$email'");
        while($row=mysqli_fetch_array($query)){
            echo $row['firstName'].' '.$row['lastName'];
        }
       }
       ?>
       :)
           <!-- ================= NAVBAR ================= -->
<nav class="navbar navbar-expand-lg navbar-dark fixed-top navbar-custom">
  <div class="container-fluid">
    <a class="navbar-brand d-flex align-items-center" href="#">
      <img src="logo-small.png" alt="College Logo">
      <span class="ms-2">MIC Fund Manager</span>
    </a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse justify-content-end" id="mainNav">
      <ul class="navbar-nav">
        <li class="nav-item"><a class="nav-link active" href="#home">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#payments">Payments</a></li>
        <li class="nav-item">
  <a href="logout.php">Logout</a>
</li>

             

      </ul>
    </div>
  </div>
</nav>

<!-- ================= MAIN APP ================= -->
<div class="app-card" id="home">
  <div class="marquee-wrap mb-4">
    <div class="marquee">DVR AND DR HS MIC COLLEGE OF TECHNOLOGY — DVR AND DR HS MIC COLLEGE OF TECHNOLOGY — DVR AND DR HS MIC COLLEGE OF TECHNOLOGY</div>
  </div>

  <div class="d-flex justify-content-between align-items-center mb-4">
    <div>
      <h1 class="app-title">MIC — CLASS FUND MANAGER</h1>
      <div class="small-muted">Clean interface for roll-wise payments • Save, restore, export</div>
    </div>
    <div class="text-end small-muted">Logged in: <strong>Class Representative</strong></div>
  </div>

  <div class="row g-4">
    <!-- left column: input -->
    <div class="col-lg-5">
      <div class="card card-tilt p-3 h-100">
        <h5 class="mb-3"><i class="fa-solid fa-money-bill-wave me-2"></i>Record Payment</h5>

        <!-- search / select -->
        <label class="form-label small-muted">Search Roll No or Name</label>
        <div style="position:relative" class="mb-3">
          <input id="searchInput" class="form-control" placeholder="Type roll no or name (e.g., 24H71F0001 or Adivi)" autocomplete="off">
          <div id="suggestions"></div>
        </div>

        <div class="mb-3">
          <label class="form-label small-muted">Selected Roll</label>
          <input id="rollInput" class="form-control" placeholder="Roll No" />
        </div>

        <div class="mb-3">
          <label class="form-label small-muted">Name</label>
          <input id="nameInput" class="form-control" placeholder="Student name" />
        </div>

        <div class="mb-3 row g-2">
          <div class="col-7">
            <label class="form-label small-muted">Amount (₹)</label>
            <input id="amountInput" type="number" min="0" class="form-control" placeholder="e.g., 700" />
          </div>
          <div class="col-5 d-flex flex-column">
            <label class="form-label small-muted">Payment Type</label>
            <div class="d-flex gap-2">
              <button id="btnPhone" class="btn btn-outline-primary btn-type" data-type="PhonePe"><i class="fa-solid fa-mobile-screen-button"></i> PhonePe</button>
              <button id="btnCash" class="btn btn-outline-success btn-type" data-type="Cash"><i class="fa-solid fa-hand-holding-dollar"></i> Cash</button>
            </div>
          </div>
        </div>

        <div class="d-grid gap-2 mt-2">
          <button id="addBtn" class="btn btn-primary btn-lg"><i class="fa-solid fa-plus me-2"></i> Add Payment</button>
          <button id="clearSelection" class="btn btn-outline-secondary">Clear Selection</button>
        </div>
      </div>
    </div>

    <!-- right column: table and actions -->
    <div class="col-lg-7">
      <div class="card card-tilt p-3 mb-4">
        <h5 class="mb-3"><i class="fa-solid fa-table me-2"></i>Payments Table</h5>
        <div class="small-muted mb-3">Records saved to browser storage (localStorage). Use Save Data to persist across browsers (same device).</div>

        <div class="table-responsive" style="max-height:400px; overflow:auto;">
          <table class="table table-hover">
            <thead class="position-sticky top-0" style="z-index:2">
              <tr>
                <th>#</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Amount (₹)</th>
                <th>Payment</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="recordsBody"></tbody>
          </table>
        </div>
      </div>

      <div class="card card-tilt p-3">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h6 class="mb-1"><i class="fa-solid fa-sliders me-2"></i>Actions</h6>
            <div class="small-muted">Save / Restore / Export</div>
          </div>
          <div>
            <button id="saveBtn" class="btn btn-info btn-sm me-1"><i class="fa-solid fa-save me-1"></i> Save Data</button>
            <button id="restoreBtn" class="btn btn-warning btn-sm me-1"><i class="fa-solid fa-database me-1"></i> Restore</button>
            <button id="clearBtn" class="btn btn-danger btn-sm"><i class="fa-solid fa-trash me-1"></i> Clear All</button>
          </div>
        </div>

        <div class="mt-3 d-flex gap-2">
          <button id="exportExcel" class="btn btn-light btn-sm w-50"><i class="fa-solid fa-file-excel me-1"></i> Export Excel</button>
          <button id="exportPDF" class="btn btn-light btn-sm w-50"><i class="fa-solid fa-file-pdf me-1"></i> Export PDF</button>
        </div>

        <div class="mt-4">
          <div class="small-muted mb-2">Totals</div>
          <div class="d-flex gap-3">
            <div class="p-3 bg-white rounded-2 shadow-sm flex-fill text-center">
              <div class="small-muted">Collected</div>
              <div id="totalCollected" class="fw-bold fs-4 text-success">₹0</div>
            </div>
            <div class="p-3 bg-white rounded-2 shadow-sm flex-fill text-center">
              <div class="small-muted">Transactions</div>
              <div id="totalCount" class="fw-bold fs-4 text-primary">0</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="text-center small-muted mt-4">Built for MCA class fund collection • Demo offline • Show this to faculty</div>
</div>
      </p>
      <a href="logout.php">Logout</a>
    </div>
    
<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>

<!-- App JavaScript -->
<script src="scripting.js">
  // Your JavaScript code for the application functionality would go here
  // This would include handling form submissions, table updates, exports, etc.
</script>
</body>
</html>