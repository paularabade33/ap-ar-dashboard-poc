# Accounts Payable POC Summary

## Problem Statement

Nuvocargo needs to reconcile carrier invoices against purchase orders, manage accessorial charges with proper customer approval workflows, and ensure sales orders are billed correctly with appropriate margins. The current process involves manual coordination between carrier reps, AP team, and customer ops.

---

## Screens

### 1. AP Dashboard (PO Side)
Invoice reconciliation hub for managing carrier payments.

### 2. SO Dashboard (SO Side)
Sales order review for customer billing with margin visibility.

---

## Business Rules

### Invoice Matching & Status Flow

| Status | Description |
|--------|-------------|
| **Matched** | Invoice total = PO total, all data verified |
| **Data Mismatch** | Carrier, subsidiary, or shipment # differs between invoice and NuvoOS |
| **Amount Mismatch** | Invoice total ≠ PO total (accessorial charges present) |
| **Rejected** | Invoice rejected with documented reason |

### PO Line Items

1. **Freight** line items:
   - Always pre-approved
   - Cannot be edited or deleted
   - No customer approval required

2. **Accessorial** line items (Lumper, Detention, Driver Assist, etc.):
   - Require **customer approval** before carrier payment
   - Can be edited (type and amount)
   - Can be deleted
   - Status: Review → Approved

3. **Auto-Approval Logic** (PO):
   - When all line items are approved AND invoice total = PO total
   - Invoice automatically moves to "Matched" status

### Customer Approval for Accessorials

**Flow:**
1. Carrier incurs accessorial cost (e.g., lumper fee, detention)
2. Carrier invoices Nuvocargo for the charge
3. Nuvocargo submits to customer rep for approval

**Two Independent Approvals:**
| Approval Type | Purpose | Blocking? |
|---------------|---------|-----------|
| **Customer Approval** | Tracks if customer approved the charge | No - for visibility/audit only |
| **Line Item Approval** | Internal approval to process the PO | Yes - required for PO to match |

**In the POC:**
- Each accessorial shows "Customer Approved" (with who/when) or "Awaiting Customer"
- **PO line items can be approved even if still awaiting customer approval**
- Customer approval status is tracked for visibility but doesn't block internal processing
- Some customers (e.g., Aldi) may have delayed approval processes

### SO Mirroring

1. **When PO line items enter review** → Line items are mirrored to corresponding SO
2. **SO Amount** = PO Amount + markup (typically 20%)
3. **Type** cannot be changed on SO side (comes from PO)
4. **SO Amount** can be edited to adjust margin

### SO Auto-Approval Requirements

> **ALL requirements must be met for auto-approval. No manual approval available.**

| Requirement | Description |
|-------------|-------------|
| All line items approved | Every SO line item must be approved |
| Verified POD | Proof of Delivery must be verified |
| Customer Reference # | Must have a customer reference number |
| Delivered 6+ days ago | Shipment delivered more than 6 days ago |

### Margin Display (SO Side)

- Shows margin per line item: `SO Amount - PO Amount`
- Shows margin percentage
- Total margin displayed in header
- Goal: Align carrier pay with customer payment, look for margin opportunities

---

## Documents

### PO Side
- Invoice Document (shows extracted data)
- Additional Cost Confirmation
- Complete Invoicing Packet

### SO Side
- Proof of Delivery (POD) - with verified/not verified status

---

## Filters

| Filter | Available On |
|--------|--------------|
| Status | Both dashboards |
| Subsidiary (Nuvocargo, Merge, Oncarriage) | AP Dashboard |
| Carrier | AP Dashboard |
| Shipper | SO Dashboard |
| Delivery Date Range (calendar) | Both dashboards |

---

## Data Model

### Subsidiaries
- Nuvocargo
- Merge
- Oncarriage

### Accessorial Types
- Lumper
- Detention
- Driver Assist
- Extra Stop
- Toll Reimbursement
- Fuel Surcharge
- Layover
- TONU
- Accessorial (generic)

---

## Key Workflows

### Path A: Data Mismatch
1. AP reviews extracted invoice data vs NuvoOS data (side-by-side)
2. Mismatched fields highlighted in red
3. AP can approve (if acceptable) or reject with reason

### Path B: Amount Mismatch
1. Carrier rep reviews extracted line items
2. For each accessorial:
   - Check if customer has approved
   - Approve or delete line item
3. When totals match and all approved → auto-approved

### SO Billing
1. SO created when PO line items enter review
2. Customer ops reviews line items with margins
3. Can edit SO amounts to adjust markup
4. Approve line items
5. When all requirements met → SO auto-approves for billing

---

## Problems Solved

1. **Invoice reconciliation visibility** - Clear status of all invoices in one dashboard
2. **Data validation** - Side-by-side comparison of extracted vs expected data
3. **Accessorial management** - Proper approval workflow with customer sign-off
4. **Audit trail** - Track who approved what and when
5. **Margin visibility** - See profitability per line item on SO side
6. **Billing controls** - SO only approved when POD verified, reference # present, and delivery aged
7. **Rejection tracking** - Document why invoices were rejected
