import { jsPDF } from "jspdf";
import type { Order } from "./api";

export function downloadOrderInvoice(order: Order) {
  const doc = new jsPDF();

  doc.setFillColor(4, 120, 87);
  doc.rect(0, 0, 210, 32, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text("KrishiHaat", 16, 16);
  doc.setFontSize(10);
  doc.text("Farm-to-Home Harvest Pre-Order Invoice", 16, 24);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(11);
  doc.text(`Transaction ID: ${order.tranId}`, 16, 46);
  doc.text(`Order Date: ${new Date(order.createdAt).toLocaleDateString("en-GB")}`, 16, 53);
  doc.text(`Payment Status: ${order.paymentStatus.toUpperCase()}`, 140, 46);
  doc.text(`Order Status: ${order.status.toUpperCase()}`, 140, 53);

  doc.setDrawColor(226, 232, 240);
  doc.line(16, 60, 194, 60);

  doc.setFontSize(12);
  doc.text("Buyer & Delivery", 16, 70);
  doc.setFontSize(10);
  doc.text(`Name: ${order.buyerName}`, 16, 78);
  doc.text(`Email: ${order.buyerEmail}`, 16, 84);
  doc.text(`Phone: ${order.buyerPhone}`, 16, 90);
  doc.text(`Address: ${order.deliveryAddress}, ${order.deliveryDistrict}`, 16, 96);

  doc.setFontSize(12);
  doc.text("Harvest Details", 16, 112);
  doc.setFontSize(10);
  doc.text(`Batch: ${order.batchTitle}`, 16, 120);
  doc.text(`Crop: ${order.cropName}`, 16, 126);
  doc.text(`Farm: ${order.farmName}`, 16, 132);
  doc.text(`Harvest Date: ${new Date(order.harvestDate).toLocaleDateString("en-GB")}`, 16, 138);

  doc.line(16, 146, 194, 146);

  doc.text(`Quantity: ${order.quantityKg} kg × BDT ${order.pricePerKg}/kg`, 16, 156);
  doc.text(`BDT ${order.quantityKg * order.pricePerKg}`, 165, 156);
  doc.text("Delivery Charge:", 16, 164);
  doc.text(`BDT ${order.deliveryCharge}`, 165, 164);

  doc.line(16, 170, 194, 170);
  doc.setFontSize(13);
  doc.text("Total Paid:", 16, 180);
  doc.text(`BDT ${order.totalAmount}`, 165, 180);

  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("Thank you for supporting verified Bangladeshi farmer groups directly on KrishiHaat.", 16, 200);

  doc.save(`KrishiHaat-Invoice-${order.tranId}.pdf`);
}
