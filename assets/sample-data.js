// Mock data for Accounts Payable POC

const mockData = {
  // Summary statistics
  summary: {
    totalInvoices: 20,
    matched: 6,
    pendingReview: 12,
    rejected: 2
  },

  // Invoices with all details
  invoices: [
    {
      id: 'PO 1001',
      carrier: 'TransMex Logistics',
      carrierId: 'CAR-001',
      shipmentNumber: 'SH-78234',
      invoiceTotal: 4250.00,
      poTotal: 4250.00,
      status: 'approved',
      statusLabel: 'Approved',
      shipper: 'Acme Manufacturing Inc',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-01-28',
      dueDate: '2026-02-28',
      deliveryDate: '2026-02-01',
      extractedData: {
        carrier: 'TransMex Logistics',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78234',
        invoiceTotal: 4250.00
      },
      expectedData: {
        carrier: 'TransMex Logistics',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78234',
        poTotal: 4250.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 4250.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-78234.pdf',
        costConfirmation: 'cost-confirm-78234.pdf',
        invoicingPacket: 'packet-78234.pdf'
      }
    },
    {
      id: 'PO 1002',
      carrier: 'Eagle Freight Lines',
      carrierId: 'CAR-002',
      shipmentNumber: 'SH-78301',
      invoiceTotal: 3800.00,
      poTotal: 3800.00,
      status: 'approved',
      statusLabel: 'Approved',
      shipper: 'GlobalTech Industries',
      subsidiary: 'Merge',
      invoiceDate: '2026-01-29',
      dueDate: '2026-03-01',
      deliveryDate: '2026-01-31',
      extractedData: {
        carrier: 'Eagle Freight Lines',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-78301',
        invoiceTotal: 3800.00
      },
      expectedData: {
        carrier: 'Eagle Freight Lines',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-78301',
        poTotal: 3800.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 3800.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-78301.pdf',
        costConfirmation: 'cost-confirm-78301.pdf',
        invoicingPacket: 'packet-78301.pdf'
      }
    },
    {
      id: 'PO 1003',
      carrier: 'BorderLink Transport',
      carrierId: 'CAR-003',
      shipmentNumber: 'SH-78415',
      invoiceTotal: 5200.00,
      poTotal: 5200.00,
      status: 'data_mismatch',
      statusLabel: 'Data Mismatch',
      mismatchType: 'subsidiary',
      shipper: 'Sunrise Foods Co',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-01-30',
      dueDate: '2026-03-02',
      deliveryDate: '2026-01-30',
      extractedData: {
        carrier: 'BorderLink Transport',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-78415',
        invoiceTotal: 5200.00
      },
      expectedData: {
        carrier: 'BorderLink Transport',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78415',
        poTotal: 5200.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 5200.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-78415.pdf',
        costConfirmation: 'cost-confirm-78415.pdf',
        invoicingPacket: 'packet-78415.pdf'
      }
    },
    {
      id: 'PO 1004',
      carrier: 'Pacific Coast Carriers',
      carrierId: 'CAR-004',
      shipmentNumber: 'SH-78502',
      invoiceTotal: 2950.00,
      poTotal: 2950.00,
      status: 'data_mismatch',
      statusLabel: 'Data Mismatch',
      mismatchType: 'shipment',
      shipper: 'Western Auto Parts',
      subsidiary: 'Oncarriage',
      invoiceDate: '2026-01-30',
      dueDate: '2026-03-02',
      deliveryDate: '2026-01-29',
      extractedData: {
        carrier: 'Pacific Coast Carriers',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-78520',
        invoiceTotal: 2950.00
      },
      expectedData: {
        carrier: 'Pacific Coast Carriers',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-78502',
        poTotal: 2950.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 2950.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-78502.pdf',
        costConfirmation: 'cost-confirm-78502.pdf',
        invoicingPacket: 'packet-78502.pdf'
      }
    },
    {
      id: 'PO 1005',
      carrier: 'Sierra Nevada Trucking',
      carrierId: 'CAR-005',
      shipmentNumber: 'SH-78623',
      invoiceTotal: 4700.00,
      poTotal: 4250.00,
      difference: 450.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'Acme Manufacturing Inc',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-01-31',
      dueDate: '2026-03-03',
      deliveryDate: '2026-01-28',
      extractedData: {
        carrier: 'Sierra Nevada Trucking',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78623',
        invoiceTotal: 4700.00
      },
      expectedData: {
        carrier: 'Sierra Nevada Trucking',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78623',
        poTotal: 4250.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 4250.00, status: 'approved' },
        { id: 2, type: 'Lumper', amount: 150.00, status: 'review', customerApproved: true, customerApprovedBy: 'John Smith', customerApprovedAt: '2026-01-29' },
        { id: 3, type: 'Detention', amount: 300.00, status: 'review', detentionHours: 6, customerApproved: false }
      ],
      documents: {
        invoice: 'invoice-78623.pdf',
        costConfirmation: 'cost-confirm-78623.pdf',
        invoicingPacket: 'packet-78623.pdf'
      }
    },
    {
      id: 'PO 1006',
      carrier: 'Gulf States Express',
      carrierId: 'CAR-006',
      shipmentNumber: 'SH-78701',
      invoiceTotal: 3400.00,
      poTotal: 3200.00,
      difference: 200.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'GlobalTech Industries',
      subsidiary: 'Merge',
      invoiceDate: '2026-01-31',
      dueDate: '2026-03-03',
      deliveryDate: '2026-01-27',
      extractedData: {
        carrier: 'Gulf States Express',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-78701',
        invoiceTotal: 3400.00
      },
      expectedData: {
        carrier: 'Gulf States Express',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-78701',
        poTotal: 3200.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 3200.00, status: 'approved' },
        { id: 2, type: 'Detention', amount: 200.00, status: 'review', detentionHours: 4, customerApproved: true, customerApprovedBy: 'Sarah Chen', customerApprovedAt: '2026-01-28' }
      ],
      documents: {
        invoice: 'invoice-78701.pdf',
        costConfirmation: 'cost-confirm-78701.pdf',
        invoicingPacket: 'packet-78701.pdf'
      }
    },
    {
      id: 'PO 1007',
      carrier: 'Rio Grande Haulers',
      carrierId: 'CAR-007',
      shipmentNumber: 'SH-78812',
      invoiceTotal: 2850.00,
      poTotal: 2700.00,
      difference: 150.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'Sunrise Foods Co',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-02-01',
      dueDate: '2026-03-04',
      deliveryDate: '2026-01-26',
      extractedData: {
        carrier: 'Rio Grande Haulers',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78812',
        invoiceTotal: 2850.00
      },
      expectedData: {
        carrier: 'Rio Grande Haulers',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-78812',
        poTotal: 2700.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 2700.00, status: 'approved' },
        { id: 2, type: 'Extra Stop', amount: 75.00, status: 'review', customerApproved: true, customerApprovedBy: 'Mike Johnson', customerApprovedAt: '2026-01-27' },
        { id: 3, type: 'Toll Reimbursement', amount: 75.00, status: 'review', customerApproved: false }
      ],
      documents: {
        invoice: 'invoice-78812.pdf',
        costConfirmation: 'cost-confirm-78812.pdf',
        invoicingPacket: 'packet-78812.pdf'
      }
    },
    {
      id: 'PO 1008',
      carrier: 'Lone Star Freight',
      carrierId: 'CAR-008',
      shipmentNumber: 'SH-78901',
      invoiceTotal: 3100.00,
      poTotal: 3100.00,
      status: 'approved',
      statusLabel: 'Approved',
      shipper: 'Western Auto Parts',
      subsidiary: 'Oncarriage',
      invoiceDate: '2026-02-01',
      dueDate: '2026-03-04',
      deliveryDate: '2026-01-25',
      extractedData: {
        carrier: 'Lone Star Freight',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-78901',
        invoiceTotal: 3100.00
      },
      expectedData: {
        carrier: 'Lone Star Freight',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-78901',
        poTotal: 3100.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 3100.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-78901.pdf',
        costConfirmation: 'cost-confirm-78901.pdf',
        invoicingPacket: 'packet-78901.pdf'
      }
    },
    {
      id: 'PO 1009',
      carrier: 'Mountain West Logistics',
      carrierId: 'CAR-009',
      shipmentNumber: 'SH-79012',
      invoiceTotal: 4500.00,
      poTotal: 4500.00,
      status: 'rejected',
      statusLabel: 'Rejected',
      rejectionReason: 'Incorrect subsidiary - Invoice billed to wrong entity',
      rejectedBy: 'Maria Garcia',
      rejectedAt: '2025-02-01 14:32',
      shipper: 'Acme Manufacturing Inc',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-02-02',
      dueDate: '2026-03-05',
      deliveryDate: '2026-01-24',
      extractedData: {
        carrier: 'Mountain West Logistics',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-79012',
        invoiceTotal: 4500.00
      },
      expectedData: {
        carrier: 'Mountain West Logistics',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79012',
        poTotal: 4500.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 4500.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-79012.pdf',
        costConfirmation: 'cost-confirm-79012.pdf',
        invoicingPacket: 'packet-79012.pdf'
      }
    },
    {
      id: 'PO 1010',
      carrier: 'Coastal Shipping Co',
      carrierId: 'CAR-010',
      shipmentNumber: 'SH-79123',
      invoiceTotal: 5800.00,
      poTotal: 5500.00,
      difference: 300.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'GlobalTech Industries',
      subsidiary: 'Merge',
      invoiceDate: '2026-02-02',
      dueDate: '2026-03-05',
      deliveryDate: '2026-01-23',
      extractedData: {
        carrier: 'Coastal Shipping Co',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79123',
        invoiceTotal: 5800.00
      },
      expectedData: {
        carrier: 'Coastal Shipping Co',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79123',
        poTotal: 5500.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 5500.00, status: 'approved' },
        { id: 2, type: 'Driver Assist', amount: 150.00, status: 'approved', customerApproved: true, customerApprovedBy: 'Lisa Wong', customerApprovedAt: '2026-01-24' },
        { id: 3, type: 'Lumper', amount: 100.00, status: 'review', customerApproved: false },
        { id: 4, type: 'Toll Reimbursement', amount: 50.00, status: 'review', customerApproved: true, customerApprovedBy: 'Lisa Wong', customerApprovedAt: '2026-01-24' }
      ],
      documents: {
        invoice: 'invoice-79123.pdf',
        costConfirmation: 'cost-confirm-79123.pdf',
        invoicingPacket: 'packet-79123.pdf'
      }
    },
    {
      id: 'PO 1011',
      carrier: 'Valley Transport LLC',
      carrierId: 'CAR-011',
      shipmentNumber: 'SH-79234',
      invoiceTotal: 3650.00,
      poTotal: 3650.00,
      status: 'approved',
      statusLabel: 'Approved',
      shipper: 'Sunrise Foods Co',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-02-03',
      dueDate: '2026-03-06',
      deliveryDate: '2026-01-22',
      extractedData: {
        carrier: 'Valley Transport LLC',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79234',
        invoiceTotal: 3650.00
      },
      expectedData: {
        carrier: 'Valley Transport LLC',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79234',
        poTotal: 3650.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 3650.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-79234.pdf',
        costConfirmation: 'cost-confirm-79234.pdf',
        invoicingPacket: 'packet-79234.pdf'
      }
    },
    {
      id: 'PO 1012',
      carrier: 'Desert Haulers Inc',
      carrierId: 'CAR-012',
      shipmentNumber: 'SH-79345',
      invoiceTotal: 4200.00,
      poTotal: 3900.00,
      difference: 300.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'Western Auto Parts',
      subsidiary: 'Oncarriage',
      invoiceDate: '2026-02-03',
      dueDate: '2026-03-06',
      deliveryDate: '2026-01-21',
      extractedData: {
        carrier: 'Desert Haulers Inc',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-79345',
        invoiceTotal: 4200.00
      },
      expectedData: {
        carrier: 'Desert Haulers Inc',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-79345',
        poTotal: 3900.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 3900.00, status: 'approved' },
        { id: 2, type: 'Fuel Surcharge', amount: 200.00, status: 'approved' },
        { id: 3, type: 'Driver Assist', amount: 100.00, status: 'review', customerApproved: false }
      ],
      documents: {
        invoice: 'invoice-79345.pdf',
        costConfirmation: 'cost-confirm-79345.pdf',
        invoicingPacket: 'packet-79345.pdf'
      }
    },
    {
      id: 'PO 1013',
      carrier: 'Midwest Express Lines',
      carrierId: 'CAR-013',
      shipmentNumber: 'SH-79456',
      invoiceTotal: 5100.00,
      poTotal: 5100.00,
      status: 'data_mismatch',
      statusLabel: 'Data Mismatch',
      mismatchType: 'carrier',
      shipper: 'Acme Manufacturing Inc',
      subsidiary: 'Merge',
      invoiceDate: '2026-02-04',
      dueDate: '2026-03-07',
      deliveryDate: '2026-01-20',
      extractedData: {
        carrier: 'Midwest Express LLC',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79456',
        invoiceTotal: 5100.00
      },
      expectedData: {
        carrier: 'Midwest Express Lines',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79456',
        poTotal: 5100.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 5100.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-79456.pdf',
        costConfirmation: 'cost-confirm-79456.pdf',
        invoicingPacket: 'packet-79456.pdf'
      }
    },
    {
      id: 'PO 1014',
      carrier: 'Summit Trucking Co',
      carrierId: 'CAR-014',
      shipmentNumber: 'SH-79567',
      invoiceTotal: 2800.00,
      poTotal: 2800.00,
      status: 'approved',
      statusLabel: 'Approved',
      shipper: 'GlobalTech Industries',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-02-04',
      dueDate: '2026-03-07',
      deliveryDate: '2026-01-19',
      extractedData: {
        carrier: 'Summit Trucking Co',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79567',
        invoiceTotal: 2800.00
      },
      expectedData: {
        carrier: 'Summit Trucking Co',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79567',
        poTotal: 2800.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 2800.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-79567.pdf',
        costConfirmation: 'cost-confirm-79567.pdf',
        invoicingPacket: 'packet-79567.pdf'
      }
    },
    {
      id: 'PO 1015',
      carrier: 'Northern Freight Systems',
      carrierId: 'CAR-015',
      shipmentNumber: 'SH-79678',
      invoiceTotal: 6200.00,
      poTotal: 5800.00,
      difference: 400.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'Sunrise Foods Co',
      subsidiary: 'Merge',
      invoiceDate: '2026-02-05',
      dueDate: '2026-03-08',
      deliveryDate: '2026-01-18',
      extractedData: {
        carrier: 'Northern Freight Systems',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79678',
        invoiceTotal: 6200.00
      },
      expectedData: {
        carrier: 'Northern Freight Systems',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79678',
        poTotal: 5800.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 5800.00, status: 'approved' },
        { id: 2, type: 'Detention', amount: 250.00, status: 'review', detentionHours: 5, customerApproved: true, customerApprovedBy: 'Amy Brown', customerApprovedAt: '2026-01-19' },
        { id: 3, type: 'Lumper', amount: 150.00, status: 'review', customerApproved: false }
      ],
      documents: {
        invoice: 'invoice-79678.pdf',
        costConfirmation: 'cost-confirm-79678.pdf',
        invoicingPacket: 'packet-79678.pdf'
      }
    },
    {
      id: 'PO 1016',
      carrier: 'Atlantic Carriers Group',
      carrierId: 'CAR-016',
      shipmentNumber: 'SH-79789',
      invoiceTotal: 4500.00,
      poTotal: 4500.00,
      status: 'data_mismatch',
      statusLabel: 'Data Mismatch',
      mismatchType: 'shipment',
      shipper: 'Western Auto Parts',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-02-05',
      dueDate: '2026-03-08',
      deliveryDate: '2026-02-01',
      extractedData: {
        carrier: 'Atlantic Carriers Group',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79788',
        invoiceTotal: 4500.00
      },
      expectedData: {
        carrier: 'Atlantic Carriers Group',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-79789',
        poTotal: 4500.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 4500.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-79789.pdf',
        costConfirmation: 'cost-confirm-79789.pdf',
        invoicingPacket: 'packet-79789.pdf'
      }
    },
    {
      id: 'PO 1017',
      carrier: 'Central Plains Logistics',
      carrierId: 'CAR-017',
      shipmentNumber: 'SH-79890',
      invoiceTotal: 3200.00,
      poTotal: 3200.00,
      status: 'rejected',
      statusLabel: 'Rejected',
      rejectionReason: 'Duplicate invoice - already paid under PO 1002',
      rejectedBy: 'Carlos Rodriguez',
      rejectedAt: '2025-02-05 09:15',
      shipper: 'GlobalTech Industries',
      subsidiary: 'Merge',
      invoiceDate: '2026-02-05',
      dueDate: '2026-03-08',
      deliveryDate: '2026-01-30',
      extractedData: {
        carrier: 'Central Plains Logistics',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79890',
        invoiceTotal: 3200.00
      },
      expectedData: {
        carrier: 'Central Plains Logistics',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-79890',
        poTotal: 3200.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 3200.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-79890.pdf',
        costConfirmation: 'cost-confirm-79890.pdf',
        invoicingPacket: 'packet-79890.pdf'
      }
    },
    {
      id: 'PO 1018',
      carrier: 'Southwest Freight Co',
      carrierId: 'CAR-018',
      shipmentNumber: 'SH-79901',
      invoiceTotal: 5500.00,
      poTotal: 5000.00,
      difference: 500.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'Acme Manufacturing Inc',
      subsidiary: 'Oncarriage',
      invoiceDate: '2026-02-06',
      dueDate: '2026-03-09',
      deliveryDate: '2026-01-28',
      extractedData: {
        carrier: 'Southwest Freight Co',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-79901',
        invoiceTotal: 5500.00
      },
      expectedData: {
        carrier: 'Southwest Freight Co',
        subsidiary: 'Oncarriage',
        shipmentNumber: 'SH-79901',
        poTotal: 5000.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 5000.00, status: 'approved' },
        { id: 2, type: 'Extra Stop', amount: 150.00, status: 'review', customerApproved: false },
        { id: 3, type: 'Detention', amount: 200.00, status: 'review', detentionHours: 4, customerApproved: false },
        { id: 4, type: 'Toll Reimbursement', amount: 150.00, status: 'review', customerApproved: false }
      ],
      documents: {
        invoice: 'invoice-79901.pdf',
        costConfirmation: 'cost-confirm-79901.pdf',
        invoicingPacket: 'packet-79901.pdf'
      }
    },
    {
      id: 'PO 1019',
      carrier: 'Heartland Express',
      carrierId: 'CAR-019',
      shipmentNumber: 'SH-80012',
      invoiceTotal: 4100.00,
      poTotal: 4100.00,
      status: 'approved',
      statusLabel: 'Approved',
      shipper: 'Sunrise Foods Co',
      subsidiary: 'Nuvocargo',
      invoiceDate: '2026-02-06',
      dueDate: '2026-03-09',
      deliveryDate: '2026-01-26',
      extractedData: {
        carrier: 'Heartland Express',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-80012',
        invoiceTotal: 4100.00
      },
      expectedData: {
        carrier: 'Heartland Express',
        subsidiary: 'Nuvocargo',
        shipmentNumber: 'SH-80012',
        poTotal: 4100.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 4100.00, status: 'approved' }
      ],
      documents: {
        invoice: 'invoice-80012.pdf',
        costConfirmation: 'cost-confirm-80012.pdf',
        invoicingPacket: 'packet-80012.pdf'
      }
    },
    {
      id: 'PO 1020',
      carrier: 'Pacific Northwest Trucking',
      carrierId: 'CAR-020',
      shipmentNumber: 'SH-80123',
      invoiceTotal: 7200.00,
      poTotal: 6800.00,
      difference: 400.00,
      status: 'amount_mismatch',
      statusLabel: 'Amount Mismatch',
      shipper: 'GlobalTech Industries',
      subsidiary: 'Merge',
      invoiceDate: '2026-02-07',
      dueDate: '2026-03-10',
      deliveryDate: '2026-01-24',
      extractedData: {
        carrier: 'Pacific Northwest Trucking',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-80123',
        invoiceTotal: 7200.00
      },
      expectedData: {
        carrier: 'Pacific Northwest Trucking',
        subsidiary: 'Merge',
        shipmentNumber: 'SH-80123',
        poTotal: 6800.00
      },
      lineItems: [
        { id: 1, type: 'Freight', amount: 6800.00, status: 'approved' },
        { id: 2, type: 'Driver Assist', amount: 200.00, status: 'review', customerApproved: true, customerApprovedBy: 'Chris Miller', customerApprovedAt: '2026-01-27' },
        { id: 3, type: 'Accessorial', amount: 200.00, status: 'review', customerApproved: false }
      ],
      documents: {
        invoice: 'invoice-80123.pdf',
        costConfirmation: 'cost-confirm-80123.pdf',
        invoicingPacket: 'packet-80123.pdf'
      }
    }
  ],

  // Sales Orders for SO Review screen
  salesOrders: [
    {
      id: 'SO 10001',
      shipmentNumber: 'SH-78234',
      shipper: 'Acme Manufacturing Inc',
      total: 5100.00,
      status: 'approved',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'ACME-2026-1234',
      deliveryDate: '2026-01-25',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 4250.00, soAmount: 5100.00, sourcePO: 'PO-78234', status: 'approved' }
      ]
    },
    {
      id: 'SO 10002',
      shipmentNumber: 'SH-78623',
      shipper: 'Acme Manufacturing Inc',
      total: 5640.00,
      status: 'review',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'ACME-2026-1289',
      deliveryDate: '2026-01-23',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 4250.00, soAmount: 5100.00, sourcePO: 'PO-78623', status: 'approved' },
        { id: 2, type: 'Lumper', poAmount: 150.00, soAmount: 180.00, sourcePO: 'PO-78623', status: 'review' },
        { id: 3, type: 'Detention', poAmount: 300.00, soAmount: 360.00, sourcePO: 'PO-78623', status: 'review' }
      ]
    },
    {
      id: 'SO 10003',
      shipmentNumber: 'SH-78701',
      shipper: 'GlobalTech Industries',
      total: 4080.00,
      status: 'review',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'GT-INV-5567',
      deliveryDate: '2026-01-21',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 3200.00, soAmount: 3840.00, sourcePO: 'PO-78701', status: 'approved' },
        { id: 2, type: 'Detention', poAmount: 200.00, soAmount: 240.00, sourcePO: 'PO-78701', status: 'review' }
      ]
    },
    {
      id: 'SO 10004',
      shipmentNumber: 'SH-78812',
      shipper: 'Sunrise Foods Co',
      total: 3420.00,
      status: 'review',
      verifiedPOD: false,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'SFC-78812',
      deliveryDate: '2026-01-22',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 2700.00, soAmount: 3240.00, sourcePO: 'PO-78812', status: 'approved' },
        { id: 2, type: 'Extra Stop', poAmount: 75.00, soAmount: 90.00, sourcePO: 'PO-78812', status: 'approved' },
        { id: 3, type: 'Toll Reimbursement', poAmount: 75.00, soAmount: 90.00, sourcePO: 'PO-78812', status: 'approved' }
      ]
    },
    {
      id: 'SO 10005',
      shipmentNumber: 'SH-79123',
      shipper: 'GlobalTech Industries',
      total: 6960.00,
      status: 'review',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: null,
      deliveryDate: '2026-01-20',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 5500.00, soAmount: 6600.00, sourcePO: 'PO-79123', status: 'approved' },
        { id: 2, type: 'Driver Assist', poAmount: 150.00, soAmount: 180.00, sourcePO: 'PO-79123', status: 'approved' },
        { id: 3, type: 'Lumper', poAmount: 100.00, soAmount: 120.00, sourcePO: 'PO-79123', status: 'approved' },
        { id: 4, type: 'Toll Reimbursement', poAmount: 50.00, soAmount: 60.00, sourcePO: 'PO-79123', status: 'approved' }
      ]
    },
    {
      id: 'SO 10006',
      shipmentNumber: 'SH-79234',
      shipper: 'Sunrise Foods Co',
      total: 4380.00,
      status: 'approved',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'SFC-79234',
      deliveryDate: '2026-01-20',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 3650.00, soAmount: 4380.00, sourcePO: 'PO-79234', status: 'approved' }
      ]
    },
    {
      id: 'SO 10007',
      shipmentNumber: 'SH-79345',
      shipper: 'Western Auto Parts',
      total: 5040.00,
      status: 'review',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'WAP-2026-0345',
      deliveryDate: '2026-01-24',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 3900.00, soAmount: 4680.00, sourcePO: 'PO-79345', status: 'approved' },
        { id: 2, type: 'Fuel Surcharge', poAmount: 200.00, soAmount: 240.00, sourcePO: 'PO-79345', status: 'review' },
        { id: 3, type: 'Driver Assist', poAmount: 100.00, soAmount: 120.00, sourcePO: 'PO-79345', status: 'review' }
      ]
    },
    {
      id: 'SO 10008',
      shipmentNumber: 'SH-79678',
      shipper: 'Sunrise Foods Co',
      total: 7440.00,
      status: 'review',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'SFC-79678',
      deliveryDate: '2026-01-22',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 5800.00, soAmount: 6960.00, sourcePO: 'PO-79678', status: 'approved' },
        { id: 2, type: 'Detention', poAmount: 250.00, soAmount: 300.00, sourcePO: 'PO-79678', status: 'review' },
        { id: 3, type: 'Lumper', poAmount: 150.00, soAmount: 180.00, sourcePO: 'PO-79678', status: 'review' }
      ]
    },
    {
      id: 'SO 10009',
      shipmentNumber: 'SH-79901',
      shipper: 'Acme Manufacturing Inc',
      total: 6600.00,
      status: 'review',
      verifiedPOD: false,
      carrierInvoiceReceived: false,
      customerReferenceNumber: 'ACME-2026-1456',
      deliveryDate: '2026-01-21',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 5000.00, soAmount: 6000.00, sourcePO: 'PO-79901', status: 'approved' },
        { id: 2, type: 'Extra Stop', poAmount: 150.00, soAmount: 180.00, sourcePO: 'PO-79901', status: 'approved' },
        { id: 3, type: 'Detention', poAmount: 200.00, soAmount: 240.00, sourcePO: 'PO-79901', status: 'approved' },
        { id: 4, type: 'Toll Reimbursement', poAmount: 150.00, soAmount: 180.00, sourcePO: 'PO-79901', status: 'approved' }
      ]
    },
    {
      id: 'SO 10010',
      shipmentNumber: 'SH-80012',
      shipper: 'Sunrise Foods Co',
      total: 4920.00,
      status: 'approved',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'SFC-80012',
      deliveryDate: '2026-01-19',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 4100.00, soAmount: 4920.00, sourcePO: 'PO-80012', status: 'approved' }
      ]
    },
    {
      id: 'SO 10011',
      shipmentNumber: 'SH-80123',
      shipper: 'GlobalTech Industries',
      total: 8640.00,
      status: 'review',
      verifiedPOD: true,
      carrierInvoiceReceived: true,
      customerReferenceNumber: 'GT-INV-6234',
      deliveryDate: '2026-01-26',
      lineItems: [
        { id: 1, type: 'Freight', poAmount: 6800.00, soAmount: 8160.00, sourcePO: 'PO-80123', status: 'approved' },
        { id: 2, type: 'Driver Assist', poAmount: 200.00, soAmount: 240.00, sourcePO: 'PO-80123', status: 'review' },
        { id: 3, type: 'Accessorial', poAmount: 200.00, soAmount: 240.00, sourcePO: 'PO-80123', status: 'review' }
      ]
    }
  ],

  // Line item types for dropdowns
  lineItemTypes: [
    'Freight',
    'Lumper',
    'Detention',
    'Extra Stop',
    'Driver Assist',
    'Toll Reimbursement',
    'Fuel Surcharge',
    'Layover',
    'TONU',
    'Accessorial',
    'Other'
  ],


  // Subsidiaries
  subsidiaries: ['Nuvocargo', 'Merge', 'Oncarriage']
};

// Helper functions
function getInvoiceById(id) {
  return mockData.invoices.find(inv => inv.id === id);
}

function getInvoicesByStatus(status) {
  return mockData.invoices.filter(inv => inv.status === status);
}

function getSalesOrderById(id) {
  return mockData.salesOrders.find(so => so.id === id);
}

function getSalesOrdersByStatus(status) {
  return mockData.salesOrders.filter(so => so.status === status);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { mockData, getInvoiceById, getInvoicesByStatus, getSalesOrderById, getSalesOrdersByStatus, formatCurrency, formatDate };
}
