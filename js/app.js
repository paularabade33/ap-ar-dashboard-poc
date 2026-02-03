// Accounts Payable POC - Main Application Logic

// State Management
const appState = {
  currentInvoice: null,
  currentSO: null,
  activeFilter: 'all',
  expandedInvoiceId: null,
  expandedSOId: null,
  editingLineItem: null,
  dateFrom: null,
  dateTo: null,
  soDateFrom: null,
  soDateTo: null
};

// Navigation
function navigateTo(screen, params = {}) {
  const baseUrl = window.location.pathname.includes('/screens/') ? '' : 'screens/';
  let url = baseUrl + screen;

  if (Object.keys(params).length > 0) {
    const queryString = new URLSearchParams(params).toString();
    url += '?' + queryString;
  }

  window.location.href = url;
}

function getUrlParams() {
  return Object.fromEntries(new URLSearchParams(window.location.search));
}

// Toast Notifications
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
      ${type === 'success' ? '<path d="M20 6L9 17l-5-5"/>' : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'}
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Modal Functions
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

// ==========================================
// AP DASHBOARD FUNCTIONS
// ==========================================

function initAPDashboard() {
  renderSummaryCards();
  renderInvoiceTable();
  setupFilters();
  setupSummaryCardClicks();
}

function renderSummaryCards() {
  const approved = mockData.invoices.filter(inv => inv.status === 'approved').length;
  const pendingReview = mockData.invoices.filter(inv =>
    inv.status === 'data_mismatch' || inv.status === 'amount_mismatch'
  ).length;
  const rejected = mockData.invoices.filter(inv => inv.status === 'rejected').length;

  document.getElementById('total-invoices').textContent = mockData.invoices.length;
  document.getElementById('approved-invoices').textContent = approved;
  document.getElementById('pending-invoices').textContent = pendingReview;
  document.getElementById('rejected-invoices').textContent = rejected;
}

function setupSummaryCardClicks() {
  document.querySelectorAll('.summary-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;
      if (filter) {
        filterByStatus(filter);
        // Update active state
        document.querySelectorAll('.summary-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      }
    });
  });
}

function filterByStatus(status) {
  appState.activeFilter = status;
  const statusFilter = document.getElementById('status-filter');
  if (statusFilter) {
    statusFilter.value = status;
  }
  renderInvoiceTable(status, { from: appState.dateFrom, to: appState.dateTo });
}

function renderInvoiceTable(filterStatus = 'all', dateFilter = null) {
  const tbody = document.getElementById('invoice-table-body');
  if (!tbody) return;

  let invoices = mockData.invoices;

  if (filterStatus !== 'all') {
    if (filterStatus === 'pending') {
      invoices = invoices.filter(inv =>
        inv.status === 'data_mismatch' || inv.status === 'amount_mismatch'
      );
    } else {
      invoices = invoices.filter(inv => inv.status === filterStatus);
    }
  }

  // Apply date filter
  if (dateFilter) {
    invoices = invoices.filter(inv => matchesDateFilter(inv.deliveryDate, dateFilter));
  }

  tbody.innerHTML = invoices.map(invoice => {
    const deliveryDate = invoice.deliveryDate ? new Date(invoice.deliveryDate) : null;
    const today = new Date();
    const daysSinceDelivery = deliveryDate ? Math.floor((today - deliveryDate) / (1000 * 60 * 60 * 24)) : null;

    return `
    <tr class="clickable" onclick="toggleInvoiceExpand('${invoice.id}')">
      <td class="font-mono">${invoice.id}</td>
      <td>${invoice.carrier}</td>
      <td class="font-mono">${invoice.shipmentNumber}</td>
      <td class="text-right">${formatCurrency(invoice.invoiceTotal)}</td>
      <td class="text-right">${formatCurrency(invoice.poTotal)}</td>
      <td class="text-center">${daysSinceDelivery !== null ? daysSinceDelivery + 'd' : '-'}</td>
      <td>${renderStatusBadge(invoice.status, invoice.statusLabel)}</td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); toggleInvoiceExpand('${invoice.id}')">
          ${appState.expandedInvoiceId === invoice.id ? 'Collapse' : 'View'}
        </button>
      </td>
    </tr>
    <tr id="expanded-invoice-${invoice.id}" class="${appState.expandedInvoiceId === invoice.id ? '' : 'hidden'}">
      <td colspan="8" style="padding: 0;">
        ${renderExpandedInvoice(invoice)}
      </td>
    </tr>
  `}).join('');
}

function renderCustomerApproval(item, invoiceId, index, readOnly) {
  if (item.customerApproved) {
    return `
      <div class="customer-approval approved" title="Approved by ${item.customerApprovedBy} on ${item.customerApprovedAt}">
        <span class="approval-icon">✓</span>
        <span class="approval-text">Customer Approved</span>
      </div>
    `;
  } else {
    return `
      <div class="customer-approval pending">
        <span class="approval-icon">○</span>
        <span class="approval-text">Awaiting Customer</span>
      </div>
    `;
  }
}

function renderStatusBadge(status, label) {
  const badgeClass = {
    'data_mismatch': 'badge-mismatch',
    'amount_mismatch': 'badge-mismatch',
    'rejected': 'badge-rejected',
    'approved': 'badge-approved',
    'review': 'badge-review',
    'pending': 'badge-pending',
    'line_item_review': 'badge-review',
    'pending_requirements': 'badge-pending-requirements'
  }[status] || 'badge-pending';

  const icon = status === 'approved' ? '✓' :
               status === 'rejected' ? '✕' :
               status === 'pending_requirements' ? '◐' : '•';

  return `<span class="badge ${badgeClass}">${icon} ${label}</span>`;
}

function toggleInvoiceExpand(invoiceId) {
  if (appState.expandedInvoiceId === invoiceId) {
    appState.expandedInvoiceId = null;
  } else {
    appState.expandedInvoiceId = invoiceId;
  }
  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function renderExpandedInvoice(invoice) {
  const isRejected = invoice.status === 'rejected';
  const isApproved = invoice.status === 'approved';

  return `
    <div class="expanded-invoice-panel">
      ${isRejected ? renderRejectionInfo(invoice) : ''}

      <div class="expanded-grid">
        <!-- Documents Panel -->
        <div class="panel">
          <div class="panel-header">
            <h3>Documents</h3>
          </div>
          <div class="panel-body">
            <div class="document-links">
              <button class="document-link" onclick="event.stopPropagation(); showInvoiceDocument('${invoice.id}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
                Invoice Document
              </button>
              <button class="document-link" onclick="event.stopPropagation(); showCostConfirmation('${invoice.id}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="12" y1="18" x2="12" y2="12"/>
                  <line x1="9" y1="15" x2="15" y2="15"/>
                </svg>
                Additional Cost Confirmation
              </button>
              <button class="document-link" onclick="event.stopPropagation(); showInvoicePacket('${invoice.id}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                </svg>
                Complete Invoicing Packet
              </button>
            </div>
          </div>
        </div>

        <!-- Additional Details Panel -->
        <div class="panel">
          <div class="panel-header">
            <h3>Additional Details</h3>
          </div>
          <div class="panel-body">
            <div class="data-row">
              <span class="label">Shipper</span>
              <span class="value">${invoice.shipper}</span>
            </div>
            <div class="data-row">
              <span class="label">Invoice Date</span>
              <span class="value">${formatDate(invoice.invoiceDate)}</span>
            </div>
            <div class="data-row">
              <span class="label">Due Date</span>
              <span class="value">${formatDate(invoice.dueDate)}</span>
            </div>
          </div>
        </div>
      </div>

      ${renderDataComparison(invoice)}

      <!-- Line Items -->
      <div class="panel mt-md">
        <div class="panel-header">
          <h3>PO Line Items</h3>
          ${!isApproved && !isRejected ? `
          <button class="btn btn-sm btn-success" onclick="event.stopPropagation(); approveAllInvoiceLineItems('${invoice.id}')">Approve All</button>
          ` : ''}
        </div>
        <div class="panel-body">
          <table class="line-items-table">
            <thead>
              <tr>
                <th>Type</th>
                <th class="text-right">Amount</th>
                <th>Customer Approval</th>
                <th>Status</th>
                ${!isApproved && !isRejected ? '<th class="text-right">Actions</th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${invoice.lineItems.map((item, index) => renderInvoiceLineItem(invoice, item, index, isApproved || isRejected)).join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${!isRejected ? `
      <div class="expanded-actions">
        <button class="btn btn-secondary" onclick="event.stopPropagation(); toggleInvoiceExpand('${invoice.id}')">Close</button>
        ${invoice.status === 'data_mismatch' || invoice.status === 'amount_mismatch' ? `
        <button class="btn btn-danger" onclick="event.stopPropagation(); showRejectInvoiceModal('${invoice.id}')">Reject Invoice</button>
        ` : ''}
        ${!isApproved ? `
        <button class="btn btn-success" onclick="event.stopPropagation(); approveInvoice('${invoice.id}')">Approve Invoice</button>
        ` : ''}
      </div>
      ` : ''}
    </div>
  `;
}

function renderRejectionInfo(invoice) {
  return `
    <div class="alert alert-error mb-md">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="15" y1="9" x2="9" y2="15"/>
        <line x1="9" y1="9" x2="15" y2="15"/>
      </svg>
      <div>
        <strong>Invoice Rejected</strong>
        <p style="margin: 4px 0 0 0; font-size: var(--font-size-sm);">
          <strong>Reason:</strong> ${invoice.rejectionReason}<br>
          <strong>Rejected by:</strong> ${invoice.rejectedBy} on ${invoice.rejectedAt}
        </p>
      </div>
    </div>
  `;
}

function renderDataComparison(invoice) {
  const extracted = invoice.extractedData;
  const expected = invoice.expectedData;

  if (!extracted || !expected) return '';

  const isApproved = invoice.status === 'approved';
  const isDataMismatch = invoice.status === 'data_mismatch';
  const isAmountMismatch = invoice.status === 'amount_mismatch';

  // Check for any data mismatches
  const carrierMismatch = extracted.carrier !== expected.carrier;
  const subsidiaryMismatch = extracted.subsidiary !== expected.subsidiary;
  const shipmentMismatch = extracted.shipmentNumber !== expected.shipmentNumber;
  const amountMismatch = extracted.invoiceTotal !== expected.poTotal;

  // Determine header style
  let headerBg, headerColor, headerIcon, headerText;
  if (isApproved) {
    headerBg = 'var(--status-approved-bg)';
    headerColor = 'var(--status-approved)';
    headerIcon = '✓';
    headerText = 'Data Matched';
  } else if (isDataMismatch) {
    headerBg = 'var(--status-review-bg)';
    headerColor = 'var(--status-review)';
    headerIcon = '⚠️';
    headerText = 'Data Mismatch Detected';
  } else {
    headerBg = 'var(--gray-100)';
    headerColor = 'var(--gray-700)';
    headerIcon = '📋';
    headerText = 'Data Comparison';
  }

  return `
    <div class="data-comparison mt-md">
      <div class="panel">
        <div class="panel-header" style="background: ${headerBg};">
          <h3 style="color: ${headerColor};">${headerIcon} ${headerText}</h3>
        </div>
        <div class="panel-body">
          <div class="comparison-grid">
            <div class="comparison-column">
              <h4>Extracted from Invoice</h4>
              <div class="data-row">
                <span class="label">Carrier</span>
                <span class="value ${carrierMismatch ? 'mismatch' : ''}">${extracted.carrier}</span>
              </div>
              <div class="data-row">
                <span class="label">Subsidiary</span>
                <span class="value ${subsidiaryMismatch ? 'mismatch' : ''}">${extracted.subsidiary}</span>
              </div>
              <div class="data-row">
                <span class="label">Shipment #</span>
                <span class="value ${shipmentMismatch ? 'mismatch' : ''}">${extracted.shipmentNumber}</span>
              </div>
              <div class="data-row">
                <span class="label">Invoice Total</span>
                <span class="value font-mono ${amountMismatch ? 'mismatch' : ''}">${formatCurrency(extracted.invoiceTotal)}</span>
              </div>
            </div>
            <div class="comparison-column">
              <h4>NuvoOS Data</h4>
              <div class="data-row">
                <span class="label">Carrier</span>
                <span class="value">${expected.carrier}</span>
              </div>
              <div class="data-row">
                <span class="label">Subsidiary</span>
                <span class="value">${expected.subsidiary}</span>
              </div>
              <div class="data-row">
                <span class="label">Shipment #</span>
                <span class="value">${expected.shipmentNumber}</span>
              </div>
              <div class="data-row">
                <span class="label">PO Total</span>
                <span class="value font-mono">${formatCurrency(expected.poTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderInvoiceLineItem(invoice, item, index, readOnly) {
  const isEditing = appState.editingLineItem === `${invoice.id}-${index}`;
  const isPreApproved = item.type === 'Freight' || item.type === 'Fuel Surcharge';
  const customerApprovalHtml = !isPreApproved ? renderCustomerApproval(item, invoice.id, index, readOnly) : '';

  if (readOnly) {
    return `
      <tr>
        <td>${item.type}</td>
        <td class="text-right font-mono">${formatCurrency(item.amount)}</td>
        <td>${customerApprovalHtml}</td>
        <td>${renderStatusBadge(item.status, item.status === 'approved' ? 'Approved' : 'Review')}</td>
      </tr>
    `;
  }

  if (isEditing) {
    return `
      <tr class="editing-row">
        <td>
          <select class="form-select form-select-sm" id="edit-type-${invoice.id}-${index}">
            ${mockData.lineItemTypes.map(type =>
              `<option value="${type}" ${item.type === type ? 'selected' : ''}>${type}</option>`
            ).join('')}
          </select>
        </td>
        <td class="text-right">
          <input type="number" class="form-input form-input-sm" id="edit-amount-${invoice.id}-${index}"
                 value="${item.amount}" step="0.01" min="0" style="width: 120px; text-align: right;">
        </td>
        <td>${renderStatusBadge(item.status, item.status === 'approved' ? 'Approved' : 'Review')}</td>
        <td class="actions-cell">
          <div class="btn-group">
            <button class="btn btn-sm btn-success" onclick="event.stopPropagation(); saveLineItemEdit('${invoice.id}', ${index})">Save</button>
            <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); cancelLineItemEdit()">Cancel</button>
          </div>
        </td>
      </tr>
    `;
  }

  return `
    <tr>
      <td>
        ${isPreApproved ? `<span>${item.type}</span>` : `<span class="editable-field" onclick="event.stopPropagation(); startEditLineItem('${invoice.id}', ${index})">${item.type}</span>`}
      </td>
      <td class="text-right">
        ${isPreApproved ? `<span class="font-mono">${formatCurrency(item.amount)}</span>` : `<span class="editable-field font-mono" onclick="event.stopPropagation(); startEditLineItem('${invoice.id}', ${index})">${formatCurrency(item.amount)}</span>`}
      </td>
      <td>${customerApprovalHtml}</td>
      <td>${renderStatusBadge(item.status, item.status === 'approved' ? 'Approved' : 'Review')}</td>
      <td class="actions-cell">
        ${!isPreApproved ? `
        <div class="btn-group">
          ${item.status === 'review' ? `<button class="btn btn-sm btn-success" onclick="event.stopPropagation(); approveLineItem('${invoice.id}', ${index})">Approve</button>` : ''}
          ${item.status === 'review' ? `<button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); deleteLineItem('${invoice.id}', ${index})">Delete</button>` : ''}
        </div>
        ` : ''}
      </td>
    </tr>
  `;
}

function startEditLineItem(invoiceId, index) {
  appState.editingLineItem = `${invoiceId}-${index}`;
  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function cancelLineItemEdit() {
  appState.editingLineItem = null;
  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function saveLineItemEdit(invoiceId, index) {
  const invoice = getInvoiceById(invoiceId);
  if (!invoice) return;

  const newType = document.getElementById(`edit-type-${invoiceId}-${index}`).value;
  const newAmount = parseFloat(document.getElementById(`edit-amount-${invoiceId}-${index}`).value);

  if (isNaN(newAmount) || newAmount < 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }

  invoice.lineItems[index].type = newType;
  invoice.lineItems[index].amount = newAmount;

  // Recalculate invoice total
  invoice.invoiceTotal = invoice.lineItems.reduce((sum, item) => sum + item.amount, 0);
  invoice.difference = invoice.invoiceTotal - invoice.poTotal;

  // Update extractedData to reflect the new total
  if (invoice.extractedData) {
    invoice.extractedData.invoiceTotal = invoice.invoiceTotal;
  }

  appState.editingLineItem = null;
  showToast('Line item updated');

  // Check for auto-approval: if totals match and all items approved
  checkAutoApproval(invoice);

  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

// Auto-approval check function
function checkAutoApproval(invoice) {
  // Don't auto-approve if already matched or rejected
  if (invoice.status === 'approved' || invoice.status === 'rejected') return;

  // Check if all line items are approved
  const allApproved = invoice.lineItems.every(item => item.status === 'approved');

  // Check if totals match (within small tolerance for floating point)
  const totalsMatch = Math.abs(invoice.invoiceTotal - invoice.poTotal) < 0.01;

  if (allApproved && totalsMatch) {
    invoice.status = 'approved';
    invoice.statusLabel = 'Approved';
    invoice.difference = 0;
    appState.expandedInvoiceId = null;

    showToast(`${invoice.id} auto-approved - totals match!`, 'success');
    renderSummaryCards();
  }
}

function approveLineItem(invoiceId, index) {
  const invoice = getInvoiceById(invoiceId);
  if (!invoice) return;

  invoice.lineItems[index].status = 'approved';
  showToast('Line item approved');

  // Check for auto-approval
  checkAutoApproval(invoice);

  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function deleteLineItem(invoiceId, index) {
  const invoice = getInvoiceById(invoiceId);
  if (!invoice) return;

  // Don't allow deleting pre-approved items (Freight, Fuel Surcharge, Toll Reimbursement)
  const itemType = invoice.lineItems[index].type;
  if (itemType === 'Freight' || itemType === 'Fuel Surcharge') {
    showToast('Cannot delete pre-approved line items', 'error');
    return;
  }

  // Don't allow deleting approved items
  if (invoice.lineItems[index].status === 'approved') {
    showToast('Cannot delete approved line items', 'error');
    return;
  }

  // Remove the line item
  invoice.lineItems.splice(index, 1);

  // Recalculate invoice total
  invoice.invoiceTotal = invoice.lineItems.reduce((sum, item) => sum + item.amount, 0);
  invoice.difference = invoice.invoiceTotal - invoice.poTotal;

  // Update extractedData to reflect the new total
  if (invoice.extractedData) {
    invoice.extractedData.invoiceTotal = invoice.invoiceTotal;
  }

  showToast('Line item deleted');

  // Check for auto-approval
  checkAutoApproval(invoice);

  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function approveAllInvoiceLineItems(invoiceId) {
  const invoice = getInvoiceById(invoiceId);
  if (!invoice) return;

  invoice.lineItems.forEach(item => {
    if (item.status === 'review') {
      item.status = 'approved';
    }
  });

  showToast('All line items approved');

  // Check for auto-approval
  checkAutoApproval(invoice);

  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function approveInvoice(invoiceId) {
  const invoice = getInvoiceById(invoiceId);
  if (!invoice) return;

  // Check if all line items are approved
  const allApproved = invoice.lineItems.every(item => item.status === 'approved');
  if (!allApproved) {
    showToast('Please approve all line items first', 'error');
    return;
  }

  invoice.status = 'matched';
  invoice.statusLabel = 'Matched';
  appState.expandedInvoiceId = null;

  showToast(`Invoice ${invoiceId} approved successfully`);
  renderSummaryCards();
  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function setupFilters() {
  const statusFilter = document.getElementById('status-filter');
  if (statusFilter) {
    statusFilter.addEventListener('change', (e) => {
      appState.activeFilter = e.target.value;
      renderInvoiceTable(e.target.value, { from: appState.dateFrom, to: appState.dateTo });
      // Update summary card active states
      document.querySelectorAll('.summary-card').forEach(c => c.classList.remove('active'));
    });
  }
}

function filterByDateRange() {
  const fromInput = document.getElementById('date-from-filter');
  const toInput = document.getElementById('date-to-filter');

  appState.dateFrom = fromInput && fromInput.value ? fromInput.value : null;
  appState.dateTo = toInput && toInput.value ? toInput.value : null;

  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

function filterSOByDateRange() {
  const fromInput = document.getElementById('so-date-from-filter');
  const toInput = document.getElementById('so-date-to-filter');

  appState.soDateFrom = fromInput && fromInput.value ? fromInput.value : null;
  appState.soDateTo = toInput && toInput.value ? toInput.value : null;

  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

function getDaysSinceDelivery(deliveryDateStr) {
  if (!deliveryDateStr) return null;
  const deliveryDate = new Date(deliveryDateStr);
  const today = new Date();
  return Math.floor((today - deliveryDate) / (1000 * 60 * 60 * 24));
}

function matchesDateFilter(deliveryDateStr, dateFilter) {
  if (!dateFilter || (!dateFilter.from && !dateFilter.to)) return true;
  if (!deliveryDateStr) return false;

  const deliveryDate = new Date(deliveryDateStr);

  if (dateFilter.from) {
    const fromDate = new Date(dateFilter.from);
    if (deliveryDate < fromDate) return false;
  }

  if (dateFilter.to) {
    const toDate = new Date(dateFilter.to);
    if (deliveryDate > toDate) return false;
  }

  return true;
}

// Reject invoice functions
function showRejectInvoiceModal(invoiceId) {
  appState.rejectingInvoiceId = invoiceId;
  showModal('reject-invoice-modal');
}

function rejectInvoice() {
  const reason = document.getElementById('invoice-rejection-reason').value;
  if (!reason) {
    showToast('Please select a rejection reason', 'error');
    return;
  }

  const invoice = getInvoiceById(appState.rejectingInvoiceId);
  if (!invoice) return;

  invoice.status = 'rejected';
  invoice.statusLabel = 'Rejected';
  invoice.rejectionReason = reason;
  invoice.rejectedBy = 'Current User';
  invoice.rejectedAt = new Date().toLocaleString();

  appState.expandedInvoiceId = null;
  hideModal('reject-invoice-modal');

  showToast(`Invoice ${appState.rejectingInvoiceId} rejected`, 'warning');
  renderSummaryCards();
  renderInvoiceTable(appState.activeFilter, { from: appState.dateFrom, to: appState.dateTo });
}

// Document preview functions
function showInvoiceDocument(invoiceId) {
  const invoice = getInvoiceById(invoiceId);
  showModal('document-modal');
  const modalTitle = document.querySelector('#document-modal .modal-header h3');
  const modalBody = document.querySelector('#document-modal .modal-body');

  if (modalTitle) modalTitle.textContent = `Invoice Document - ${invoiceId}`;

  // Use actual invoice data or defaults
  const carrier = invoice ? invoice.carrier : 'Unknown Carrier';
  const subsidiary = invoice ? invoice.extractedData?.subsidiary || invoice.subsidiary : 'Unknown';
  const shipment = invoice ? invoice.shipmentNumber : 'SH-00000';
  const invoiceDate = invoice ? formatDate(invoice.invoiceDate) : 'Jan 31, 2025';
  const dueDate = invoice ? formatDate(invoice.dueDate) : 'Mar 3, 2025';
  const total = invoice ? formatCurrency(invoice.invoiceTotal) : '$0.00';

  // Build line items from invoice data
  let lineItemsHtml = '';
  if (invoice && invoice.lineItems) {
    lineItemsHtml = invoice.lineItems.map(item =>
      `<tr><td>${item.type}</td><td>${formatCurrency(item.amount)}</td></tr>`
    ).join('');
  } else {
    lineItemsHtml = '<tr><td>Freight Services</td><td>$0.00</td></tr>';
  }

  if (modalBody) {
    modalBody.innerHTML = `
      <div class="document-preview">
        <div class="invoice-preview">
          <div class="invoice-header-preview">
            <div class="company-logo">CARRIER INVOICE</div>
            <div class="invoice-number">${invoiceId}</div>
          </div>
          <div class="invoice-details-preview">
            <div class="detail-row"><strong>Carrier:</strong> ${carrier}</div>
            <div class="detail-row"><strong>Bill To:</strong> ${subsidiary}</div>
            <div class="detail-row"><strong>Date:</strong> ${invoiceDate}</div>
            <div class="detail-row"><strong>Due Date:</strong> ${dueDate}</div>
            <div class="detail-row"><strong>Shipment:</strong> ${shipment}</div>
          </div>
          <table class="invoice-table-preview">
            <thead>
              <tr><th>Description</th><th>Amount</th></tr>
            </thead>
            <tbody>
              ${lineItemsHtml}
            </tbody>
            <tfoot>
              <tr><td><strong>Total Due</strong></td><td><strong>${total}</strong></td></tr>
            </tfoot>
          </table>
          <div class="invoice-footer-preview">
            <p>Payment Terms: Net 30</p>
            <p>Please remit payment to: ${carrier}</p>
          </div>
        </div>
      </div>
    `;
  }
}

function showCostConfirmation(invoiceId) {
  showModal('document-modal');
  const modalTitle = document.querySelector('#document-modal .modal-header h3');
  const modalBody = document.querySelector('#document-modal .modal-body');

  if (modalTitle) modalTitle.textContent = 'Additional Cost Confirmation';
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="document-preview">
        <div class="cost-confirmation-preview">
          <h3 style="text-align: center; margin-bottom: 20px;">ADDITIONAL COST CONFIRMATION</h3>
          <div class="confirmation-details">
            <p><strong>Shipment:</strong> SH-78623</p>
            <p><strong>Date:</strong> January 31, 2025</p>
            <p><strong>Carrier:</strong> Sierra Nevada Trucking</p>
          </div>
          <div class="confirmation-items">
            <h4>Confirmed Additional Charges:</h4>
            <div class="item-row">
              <span>☑ Lumper Fee</span>
              <span>$150.00</span>
            </div>
            <div class="item-row">
              <span>☑ Detention (3 hours)</span>
              <span>$300.00</span>
            </div>
          </div>
          <div class="signature-area">
            <p><strong>Approved by:</strong> John Smith (Shipper Rep)</p>
            <p><strong>Date:</strong> Jan 31, 2025 at 14:32 CST</p>
          </div>
        </div>
      </div>
    `;
  }
}

function showInvoicePacket(invoiceId) {
  showModal('document-modal');
  const modalTitle = document.querySelector('#document-modal .modal-header h3');
  const modalBody = document.querySelector('#document-modal .modal-body');

  if (modalTitle) modalTitle.textContent = 'Complete Invoicing Packet';
  if (modalBody) {
    modalBody.innerHTML = `
      <div class="document-preview">
        <div class="packet-preview">
          <h3 style="text-align: center; margin-bottom: 20px;">INVOICING PACKET</h3>
          <p style="text-align: center; color: var(--gray-600); margin-bottom: 20px;">Shipment SH-78623</p>
          <div class="packet-contents">
            <h4>Documents Included:</h4>
            <ul class="packet-list">
              <li>✓ Carrier Invoice (INV-2025-005)</li>
              <li>✓ Bill of Lading (BOL-78623)</li>
              <li>✓ Proof of Delivery (POD-78623)</li>
              <li>✓ Lumper Receipt</li>
              <li>✓ Detention Log & Sign-off</li>
              <li>✓ Rate Confirmation</li>
            </ul>
          </div>
          <div class="packet-footer">
            <p>Packet compiled: Feb 1, 2025</p>
            <p>Total Pages: 8</p>
          </div>
        </div>
      </div>
    `;
  }
}

// ==========================================
// SO DASHBOARD FUNCTIONS
// ==========================================

function initSODashboard() {
  renderSOSummaryCards();
  renderSOTable();
  setupSOSummaryCardClicks();
}

function renderSOSummaryCards() {
  const total = mockData.salesOrders.length;
  const approved = mockData.salesOrders.filter(so => so.status === 'approved').length;

  // Calculate line item review vs pending requirements
  let lineItemReview = 0;
  let pendingRequirements = 0;

  mockData.salesOrders.forEach(so => {
    if (so.status === 'approved') return;

    const allLineItemsApproved = so.lineItems.every(item => item.status === 'approved');
    if (!allLineItemsApproved) {
      lineItemReview++;
    } else {
      pendingRequirements++;
    }
  });

  document.getElementById('total-sos').textContent = total;
  document.getElementById('line-item-review-sos').textContent = lineItemReview;
  document.getElementById('pending-requirements-sos').textContent = pendingRequirements;
  document.getElementById('approved-sos').textContent = approved;
}

function setupSOSummaryCardClicks() {
  document.querySelectorAll('.summary-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;
      if (filter) {
        filterSOByStatus(filter);
        document.querySelectorAll('.summary-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      }
    });
  });
}

function filterSOByStatus(status) {
  appState.activeFilter = status;
  const statusFilter = document.getElementById('so-status-filter');
  if (statusFilter) {
    statusFilter.value = status;
  }
  renderSOTable(status, { from: appState.soDateFrom, to: appState.soDateTo });
}

function getSOStatusDetails(so) {
  if (so.status === 'approved') {
    return { status: 'approved', label: 'Approved' };
  }

  const allLineItemsApproved = so.lineItems.every(item => item.status === 'approved');

  if (!allLineItemsApproved) {
    return { status: 'line_item_review', label: 'Line Item Review' };
  }

  // All line items approved, but missing other requirements
  return { status: 'pending_requirements', label: 'Pending Requirements' };
}

function renderSOTable(filterStatus = 'all', dateFilter = null) {
  const tbody = document.getElementById('so-table-body');
  if (!tbody) return;

  let salesOrders = mockData.salesOrders;

  if (filterStatus !== 'all') {
    if (filterStatus === 'line_item_review') {
      salesOrders = salesOrders.filter(so => {
        if (so.status === 'approved') return false;
        return !so.lineItems.every(item => item.status === 'approved');
      });
    } else if (filterStatus === 'pending_requirements') {
      salesOrders = salesOrders.filter(so => {
        if (so.status === 'approved') return false;
        return so.lineItems.every(item => item.status === 'approved');
      });
    } else {
      salesOrders = salesOrders.filter(so => so.status === filterStatus);
    }
  }

  // Apply date filter
  if (dateFilter) {
    salesOrders = salesOrders.filter(so => matchesDateFilter(so.deliveryDate, dateFilter));
  }

  tbody.innerHTML = salesOrders.map(so => {
    const deliveryDate = so.deliveryDate ? new Date(so.deliveryDate) : null;
    const today = new Date();
    const daysSinceDelivery = deliveryDate ? Math.floor((today - deliveryDate) / (1000 * 60 * 60 * 24)) : null;
    const statusDetails = getSOStatusDetails(so);

    return `
    <tr class="clickable" onclick="toggleSOExpand('${so.id}')">
      <td class="font-mono">${so.id}</td>
      <td class="font-mono">${so.shipmentNumber}</td>
      <td>${so.shipper}</td>
      <td class="text-right font-mono">${formatCurrency(so.total)}</td>
      <td class="text-center">${daysSinceDelivery !== null ? daysSinceDelivery + 'd' : '-'}</td>
      <td>${renderStatusBadge(statusDetails.status, statusDetails.label)}</td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); toggleSOExpand('${so.id}')">
          ${appState.expandedSOId === so.id ? 'Collapse' : 'View'}
        </button>
      </td>
    </tr>
    <tr id="expanded-so-${so.id}" class="${appState.expandedSOId === so.id ? '' : 'hidden'}">
      <td colspan="7" style="padding: 0;">
        ${renderExpandedSO(so)}
      </td>
    </tr>
  `}).join('');
}

function toggleSOExpand(soId) {
  if (appState.expandedSOId === soId) {
    appState.expandedSOId = null;
  } else {
    appState.expandedSOId = soId;
  }
  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

function renderExpandedSO(so) {
  const isApproved = so.status === 'approved';

  // Check approval requirements
  const allLineItemsApproved = so.lineItems.every(item => item.status === 'approved');
  const hasVerifiedPOD = so.verifiedPOD === true;
  const hasCarrierInvoice = so.carrierInvoiceReceived === true;
  const hasCustomerRef = so.customerReferenceNumber && so.customerReferenceNumber.trim() !== '';
  const deliveryDate = so.deliveryDate ? new Date(so.deliveryDate) : null;
  const today = new Date();
  const daysSinceDelivery = deliveryDate ? Math.floor((today - deliveryDate) / (1000 * 60 * 60 * 24)) : 0;
  const deliveredOver6DaysAgo = daysSinceDelivery > 6;

  const canAutoApprove = allLineItemsApproved && hasVerifiedPOD && hasCarrierInvoice && hasCustomerRef && deliveredOver6DaysAgo;

  return `
    <div class="expanded-invoice-panel">
      <div class="expanded-grid mb-md">
        <!-- Documents Panel -->
        <div class="panel">
          <div class="panel-header">
            <h3>Documents</h3>
          </div>
          <div class="panel-body">
            <div class="document-links">
              <button class="document-link ${hasVerifiedPOD ? 'verified' : 'not-verified'}" onclick="event.stopPropagation(); showPODDocument('${so.id}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  ${hasVerifiedPOD ? '<polyline points="9 15 11 17 15 13"/>' : ''}
                </svg>
                Proof of Delivery (POD) ${hasVerifiedPOD ? '- Verified' : '- Not Verified'}
              </button>
            </div>
          </div>
        </div>

        <!-- Shipment Details Panel -->
        <div class="panel">
          <div class="panel-header">
            <h3>Shipment Details</h3>
          </div>
          <div class="panel-body">
            <div class="data-row">
              <span class="label">Customer Reference</span>
              <span class="value">${hasCustomerRef ? so.customerReferenceNumber : '<span style="color: var(--status-rejected);">Missing</span>'}</span>
            </div>
            <div class="data-row">
              <span class="label">Delivery Date</span>
              <span class="value">${deliveryDate ? formatDate(so.deliveryDate) : 'N/A'}</span>
            </div>
            <div class="data-row">
              <span class="label">Days Since Delivered</span>
              <span class="value">${deliveryDate ? daysSinceDelivery + ' days' : 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Approval Requirements Panel -->
      <div class="panel mb-md">
        <div class="panel-header">
          <h3>Auto-Approval Requirements</h3>
        </div>
        <div class="panel-body">
          <div class="requirements-grid">
            <div class="requirement-item ${allLineItemsApproved ? 'met' : 'not-met'}">
              <span class="requirement-icon">${allLineItemsApproved ? '✓' : '○'}</span>
              <span class="requirement-label">All line items approved</span>
            </div>
            <div class="requirement-item ${hasVerifiedPOD ? 'met' : 'not-met'}">
              <span class="requirement-icon">${hasVerifiedPOD ? '✓' : '○'}</span>
              <span class="requirement-label">Verified POD</span>
            </div>
            <div class="requirement-item ${hasCarrierInvoice ? 'met' : 'not-met'}">
              <span class="requirement-icon">${hasCarrierInvoice ? '✓' : '○'}</span>
              <span class="requirement-label">Carrier invoice received</span>
            </div>
            <div class="requirement-item ${hasCustomerRef ? 'met' : 'not-met'}">
              <span class="requirement-icon">${hasCustomerRef ? '✓' : '○'}</span>
              <span class="requirement-label">Customer Reference #</span>
            </div>
            <div class="requirement-item ${deliveredOver6DaysAgo ? 'met' : 'not-met'}">
              <span class="requirement-icon">${deliveredOver6DaysAgo ? '✓' : '○'}</span>
              <span class="requirement-label">Delivered 6+ days ago</span>
            </div>
          </div>
          ${canAutoApprove && !isApproved ? `
          <div class="auto-approve-banner">
            <span>✓ All requirements met - SO will auto-approve when line items are approved</span>
          </div>
          ` : ''}
        </div>
      </div>

      <!-- Line Items Panel -->
      <div class="panel">
        <div class="panel-header">
          <h3>SO Line Items</h3>
          <div class="total-margin">
            Total Margin: <strong class="margin-positive">${formatCurrency(so.total - so.lineItems.reduce((sum, item) => sum + item.poAmount, 0))}</strong>
          </div>
          ${!isApproved ? `
          <button class="btn btn-sm btn-success" onclick="event.stopPropagation(); approveAllSOItems('${so.id}')">Approve All Line Items</button>
          ` : ''}
        </div>
        <div class="panel-body">
          <table class="line-items-table">
            <thead>
              <tr>
                <th>Type</th>
                <th class="text-right">PO Amount</th>
                <th class="text-right">SO Amount</th>
                <th class="text-right">Margin</th>
                <th>Source PO</th>
                <th>Status</th>
                ${!isApproved ? '<th class="text-right">Actions</th>' : ''}
              </tr>
            </thead>
            <tbody>
              ${so.lineItems.map((item, index) => renderSOLineItem(so, item, index, isApproved)).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="expanded-actions">
        <button class="btn btn-secondary" onclick="event.stopPropagation(); toggleSOExpand('${so.id}')">Close</button>
        ${!isApproved ? `
        <button class="btn btn-success" onclick="event.stopPropagation(); manuallyInvoiceSO('${so.id}')">Manually Invoice</button>
        ` : ''}
      </div>
    </div>
  `;
}

function renderSOLineItem(so, item, index, readOnly) {
  const isEditing = appState.editingLineItem === `so-${so.id}-${index}`;
  const margin = item.soAmount - item.poAmount;
  const marginPercent = item.poAmount > 0 ? ((margin / item.poAmount) * 100).toFixed(0) : 0;
  const marginClass = margin > 0 ? 'margin-positive' : (margin < 0 ? 'margin-negative' : '');

  if (readOnly) {
    return `
      <tr>
        <td>${item.type}</td>
        <td class="text-right font-mono">${formatCurrency(item.poAmount)}</td>
        <td class="text-right font-mono">${formatCurrency(item.soAmount)}</td>
        <td class="text-right font-mono ${marginClass}">${formatCurrency(margin)} <span class="margin-percent">(${marginPercent}%)</span></td>
        <td class="font-mono">${item.sourcePO}</td>
        <td>${renderStatusBadge(item.status, item.status === 'approved' ? 'Approved' : 'Review')}</td>
      </tr>
    `;
  }

  if (isEditing) {
    return `
      <tr class="editing-row">
        <td>${item.type}</td>
        <td class="text-right font-mono">${formatCurrency(item.poAmount)}</td>
        <td class="text-right">
          <input type="number" class="form-input form-input-sm" id="edit-so-amount-${so.id}-${index}"
                 value="${item.soAmount}" step="0.01" min="0" style="width: 120px; text-align: right;">
        </td>
        <td class="text-right font-mono ${marginClass}">${formatCurrency(margin)} <span class="margin-percent">(${marginPercent}%)</span></td>
        <td class="font-mono">${item.sourcePO}</td>
        <td>${renderStatusBadge(item.status, item.status === 'approved' ? 'Approved' : 'Review')}</td>
        <td class="actions-cell">
          <div class="btn-group">
            <button class="btn btn-sm btn-success" onclick="event.stopPropagation(); saveSOLineItemEdit('${so.id}', ${index})">Save</button>
            <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); cancelLineItemEdit()">Cancel</button>
          </div>
        </td>
      </tr>
    `;
  }

  // Pre-approved items (Freight, Fuel Surcharge, Toll Reimbursement) are never editable
  const isPreApproved = item.type === 'Freight' || item.type === 'Fuel Surcharge';

  return `
    <tr>
      <td>${item.type}</td>
      <td class="text-right font-mono">${formatCurrency(item.poAmount)}</td>
      <td class="text-right">
        ${isPreApproved ? `<span class="font-mono">${formatCurrency(item.soAmount)}</span>` : `<span class="editable-field font-mono" onclick="event.stopPropagation(); startEditSOLineItem('${so.id}', ${index})">${formatCurrency(item.soAmount)}</span>`}
      </td>
      <td class="text-right font-mono ${marginClass}">${formatCurrency(margin)} <span class="margin-percent">(${marginPercent}%)</span></td>
      <td class="font-mono">${item.sourcePO}</td>
      <td>${renderStatusBadge(item.status, item.status === 'approved' ? 'Approved' : 'Review')}</td>
      <td class="actions-cell">
        ${!isPreApproved ? `
        <div class="btn-group">
          ${item.status === 'review' ? `<button class="btn btn-sm btn-success" onclick="event.stopPropagation(); approveSOLineItem('${so.id}', ${index})">Approve</button>` : ''}
          ${item.status === 'review' ? `<button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); deleteSOLineItem('${so.id}', ${index})">Delete</button>` : ''}
        </div>
        ` : ''}
      </td>
    </tr>
  `;
}

function startEditSOLineItem(soId, index) {
  appState.editingLineItem = `so-${soId}-${index}`;
  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

function saveSOLineItemEdit(soId, index) {
  const so = getSalesOrderById(soId);
  if (!so) return;

  const newAmount = parseFloat(document.getElementById(`edit-so-amount-${soId}-${index}`).value);

  if (isNaN(newAmount) || newAmount < 0) {
    showToast('Please enter a valid amount', 'error');
    return;
  }

  so.lineItems[index].soAmount = newAmount;

  // Recalculate SO total
  so.total = so.lineItems.reduce((sum, item) => sum + item.soAmount, 0);

  appState.editingLineItem = null;
  showToast('Line item updated');
  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

function approveSOLineItem(soId, index) {
  const so = getSalesOrderById(soId);
  if (!so) return;

  so.lineItems[index].status = 'approved';
  showToast('Line item approved');

  // Check for auto-approval
  checkSOAutoApproval(so);

  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

function approveAllSOItems(soId) {
  const so = getSalesOrderById(soId);
  if (!so) return;

  so.lineItems.forEach(item => {
    if (item.status === 'review') {
      item.status = 'approved';
    }
  });

  showToast('All line items approved');

  // Check for auto-approval
  checkSOAutoApproval(so);

  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

function showPODDocument(soId) {
  const so = getSalesOrderById(soId);
  showModal('document-modal');
  const modalTitle = document.querySelector('#document-modal .modal-header h3');
  const modalBody = document.querySelector('#document-modal .modal-body');

  if (modalTitle) modalTitle.textContent = `Proof of Delivery - ${so ? so.shipmentNumber : soId}`;

  const isVerified = so && so.verifiedPOD;
  const deliveryDate = so && so.deliveryDate ? formatDate(so.deliveryDate) : 'N/A';
  const shipper = so ? so.shipper : 'Unknown';

  if (modalBody) {
    modalBody.innerHTML = `
      <div class="document-preview">
        <div class="pod-preview">
          <div class="invoice-header-preview">
            <div class="company-logo">PROOF OF DELIVERY</div>
            <div class="invoice-number">${so ? so.shipmentNumber : ''}</div>
          </div>
          <div style="margin-bottom: var(--spacing-lg); padding: var(--spacing-md); background: ${isVerified ? 'var(--status-approved-bg)' : 'var(--status-review-bg)'}; border-radius: var(--radius-md); text-align: center;">
            <strong style="color: ${isVerified ? 'var(--status-approved)' : 'var(--status-review)'};">
              ${isVerified ? '✓ VERIFIED' : '○ NOT VERIFIED'}
            </strong>
          </div>
          <div class="invoice-details-preview">
            <div class="detail-row"><strong>Shipper:</strong> ${shipper}</div>
            <div class="detail-row"><strong>Delivery Date:</strong> ${deliveryDate}</div>
            <div class="detail-row"><strong>Received By:</strong> ${isVerified ? 'John Martinez' : 'Pending verification'}</div>
            <div class="detail-row"><strong>Signature:</strong> ${isVerified ? '<em style="font-family: cursive;">J. Martinez</em>' : 'N/A'}</div>
          </div>
          <div class="signature-area" style="margin-top: var(--spacing-lg);">
            <p><strong>Delivery Notes:</strong> ${isVerified ? 'Goods received in good condition. All items accounted for.' : 'Awaiting delivery confirmation.'}</p>
          </div>
        </div>
      </div>
    `;
  }
}

function deleteSOLineItem(soId, index) {
  const so = getSalesOrderById(soId);
  if (!so) return;

  // Don't allow deleting pre-approved items (Freight, Fuel Surcharge, Toll Reimbursement)
  const itemType = so.lineItems[index].type;
  if (itemType === 'Freight' || itemType === 'Fuel Surcharge') {
    showToast('Cannot delete pre-approved line items', 'error');
    return;
  }

  // Don't allow deleting approved items
  if (so.lineItems[index].status === 'approved') {
    showToast('Cannot delete approved line items', 'error');
    return;
  }

  // Remove the line item
  so.lineItems.splice(index, 1);

  // Recalculate SO total
  so.total = so.lineItems.reduce((sum, item) => sum + item.soAmount, 0);

  showToast('Line item deleted');
  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

// Manually invoice SO (human override)
function manuallyInvoiceSO(soId) {
  const so = getSalesOrderById(soId);
  if (!so) return;

  so.status = 'approved';
  appState.expandedSOId = null;

  showToast(`${so.id} manually invoiced`, 'success');
  renderSOSummaryCards();
  renderSOTable(appState.activeFilter, { from: appState.soDateFrom, to: appState.soDateTo });
}

// Check for SO auto-approval after line item changes
function checkSOAutoApproval(so) {
  if (so.status === 'approved') return;

  const allLineItemsApproved = so.lineItems.every(item => item.status === 'approved');
  const hasVerifiedPOD = so.verifiedPOD === true;
  const hasCarrierInvoice = so.carrierInvoiceReceived === true;
  const hasCustomerRef = so.customerReferenceNumber && so.customerReferenceNumber.trim() !== '';
  const deliveryDate = so.deliveryDate ? new Date(so.deliveryDate) : null;
  const today = new Date();
  const daysSinceDelivery = deliveryDate ? Math.floor((today - deliveryDate) / (1000 * 60 * 60 * 24)) : 0;
  const deliveredOver6DaysAgo = daysSinceDelivery > 6;

  if (allLineItemsApproved && hasVerifiedPOD && hasCarrierInvoice && hasCustomerRef && deliveredOver6DaysAgo) {
    so.status = 'approved';
    appState.expandedSOId = null;

    showToast(`${so.id} auto-approved - all requirements met!`, 'success');
    renderSOSummaryCards();
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  // Create toast container if it doesn't exist
  if (!document.getElementById('toast-container')) {
    const toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  // Close modals when clicking outside
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });
});
