import { jsPDF } from "jspdf";
import { UserFormData } from "./schema";

export const generateAndDownloadPdf = (data: UserFormData) => {
  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("Resume", 20, 20);

  doc.setFontSize(12);
  doc.text(`Name: ${data.name}`, 20, 40);
  doc.text(`Email: ${data.email}`, 20, 50);
  doc.text(`Phone Number: ${data.phone}`, 20, 60);
  doc.text(`Position: ${data.position}`, 20, 70);

  // The splitTextToSize method is great for handling long text that needs to wrap.
  const splitDescription = doc.splitTextToSize(
    `Description: ${data.description}`,
    170
  );
  doc.text(splitDescription, 20, 80);

  doc.save("resume.pdf");
};
