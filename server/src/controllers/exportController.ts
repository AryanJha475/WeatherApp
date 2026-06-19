import { Request, Response, NextFunction } from 'express';
import { handleExport } from '../utils/export';

export const exportData = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { format } = req.query;
    if (!format || typeof format !== 'string') {
      return res.status(400).json({ error: "Format query parameter is required (json, csv, xml, markdown, pdf)" });
    }

    await handleExport(res, format.toLowerCase());
  } catch (error) {
    next(error);
  }
};
