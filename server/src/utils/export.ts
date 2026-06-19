import { Response } from 'express';
import { prisma } from '../lib/prisma';
import { Parser } from 'json2csv';
import { create } from 'xmlbuilder2';
import PDFDocument from 'pdfkit';

export const handleExport = async (res: Response, format: string) => {
  const records = await prisma.weatherRecord.findMany({
    orderBy: { createdAt: 'desc' }
  });

  const formattedRecords = records.map(r => ({
    ID: r.id,
    Location: r.location,
    Country: r.country,
    'Date From': r.dateFrom.toISOString().split('T')[0],
    'Date To': r.dateTo.toISOString().split('T')[0],
    'Temperature (C)': r.temperature,
    'Description': r.description,
    'Created At': r.createdAt.toISOString()
  }));

  if (format === 'json') {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.json');
    return res.send(JSON.stringify(formattedRecords, null, 2));
  }

  if (format === 'csv') {
    const parser = new Parser();
    const csv = parser.parse(formattedRecords);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.csv');
    return res.send(csv);
  }

  if (format === 'xml') {
    const obj = {
      records: {
        record: formattedRecords
      }
    };
    const xml = create(obj).end({ prettyPrint: true });
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.xml');
    return res.send(xml);
  }

  if (format === 'markdown') {
    let md = '# Weather Records\n\n';
    if (formattedRecords.length > 0) {
      const keys = Object.keys(formattedRecords[0]);
      md += `| ${keys.join(' | ')} |\n`;
      md += `| ${keys.map(() => '---').join(' | ')} |\n`;
      for (const row of formattedRecords) {
        md += `| ${Object.values(row).join(' | ')} |\n`;
      }
    }
    res.setHeader('Content-Type', 'text/markdown');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.md');
    return res.send(md);
  }

  if (format === 'pdf') {
    const doc = new PDFDocument({ margin: 30, size: 'A4' });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.pdf');
    doc.pipe(res);

    doc.fontSize(16).text('Weather Records', { align: 'center' });
    doc.moveDown();

    doc.fontSize(10);
    for (const record of formattedRecords) {
      doc.text(`ID: ${record.ID} | Location: ${record.Location}, ${record.Country} | Temp: ${record['Temperature (C)']}C | Desc: ${record.Description} | Dates: ${record['Date From']} to ${record['Date To']}`);
      doc.moveDown(0.5);
    }

    doc.end();
    return;
  }

  return res.status(400).json({ error: "Invalid format" });
};
