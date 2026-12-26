import { Student } from '../types/student';
import { DEPARTMENTS, ACADEMIC_YEARS, GENDERS, ENROLLMENT_STATUSES } from './constants';
import { generateId } from './format';
import {
  isValidAcademicYear,
  isValidDepartment,
  isValidEmail,
  isValidGender,
  isValidPhone,
  isValidStatus,
} from './validation';

const CSV_HEADERS = [
  'Student ID',
  'Full Name',
  'Email',
  'Phone',
  'Department',
  'Academic Year',
  'Gender',
  'Date of Birth',
  'Address',
  'Status',
  'Registration Date',
];

function escapeCsvCell(value: string): string {
  const safe = String(value ?? '');
  // Neutralize formula injection in spreadsheet tools
  const neutralized = /^[=+\-@\t\r]/.test(safe) ? `'${safe}` : safe;
  if (/[",\n\r]/.test(neutralized)) {
    return `"${neutralized.replace(/"/g, '""')}"`;
  }
  return neutralized;
}

export function exportStudentsToCsv(students: Student[], filename = 'campusconnect-students.csv'): void {
  const rows = [
    CSV_HEADERS.join(','),
    ...students.map((s) =>
      [
        s.studentId,
        s.fullName,
        s.email,
        s.phone,
        s.department,
        s.academicYear,
        s.gender,
        s.dateOfBirth,
        s.address,
        s.status,
        s.registrationDate.slice(0, 10),
      ]
        .map(escapeCsvCell)
        .join(',')
    ),
  ];

  const blob = new Blob(['\uFEFF' + rows.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCsvTemplate(): void {
  const sampleRow = [
    'CC-2026-201',
    'Maya Lin',
    'maya.lin@campusconnect.edu',
    '+1 (415) 555-0182',
    DEPARTMENTS[1],
    ACADEMIC_YEARS[0],
    GENDERS[0],
    '2007-05-14',
    '420 University Ave, Palo Alto, CA 94301',
    ENROLLMENT_STATUSES[0],
    new Date().toISOString().slice(0, 10),
  ];
  const content = [
    CSV_HEADERS.join(','),
    sampleRow.map(escapeCsvCell).join(','),
  ].join('\r\n');

  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'campusconnect-import-template.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** RFC-4180 CSV parser handling quoted commas, escaped quotes, and CRLF/LF newlines */
function parseCsvLines(rawText: string): string[][] {
  const text = rawText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (char === '\r' && nextChar === '\n') {
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = '';
      i += 1;
    } else if (char === '\n' || char === '\r') {
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  row.push(cell.trim());
  if (row.some((c) => c.length > 0)) rows.push(row);
  return rows;
}

export interface CsvImportIssue {
  rowNumber: number;
  studentId?: string;
  reason: string;
}

export interface CsvParseResult {
  validStudents: Student[];
  duplicates: CsvImportIssue[];
  errors: CsvImportIssue[];
  totalRows: number;
  headerError?: string;
}

function findColumnIndex(headers: string[], aliases: string[]): number {
  const normalized = headers.map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  for (const alias of aliases) {
    const target = alias.toLowerCase().replace(/[^a-z0-9]/g, '');
    const index = normalized.indexOf(target);
    if (index !== -1) return index;
  }
  return -1;
}

export function parseAndValidateCsv(
  rawText: string,
  existingStudents: Student[]
): CsvParseResult {
  const rows = parseCsvLines(rawText);
  if (rows.length === 0) {
    return {
      validStudents: [],
      duplicates: [],
      errors: [],
      totalRows: 0,
      headerError: 'The selected CSV file is empty.',
    };
  }

  const headers = rows[0];
  const col = {
    studentId: findColumnIndex(headers, ['Student ID', 'studentId', 'ID']),
    fullName: findColumnIndex(headers, ['Full Name', 'Name', 'Student Name', 'fullName']),
    email: findColumnIndex(headers, ['Email', 'Email Address', 'email']),
    phone: findColumnIndex(headers, ['Phone', 'Phone Number', 'phone']),
    department: findColumnIndex(headers, ['Department', 'dept']),
    academicYear: findColumnIndex(headers, ['Academic Year', 'Year', 'academicYear']),
    gender: findColumnIndex(headers, ['Gender']),
    dateOfBirth: findColumnIndex(headers, ['Date of Birth', 'DOB', 'dateOfBirth', 'Birth Date']),
    address: findColumnIndex(headers, ['Address']),
    status: findColumnIndex(headers, ['Status', 'Enrollment Status']),
    registrationDate: findColumnIndex(headers, ['Registration Date', 'Registered', 'registrationDate']),
  };

  const missingRequired: string[] = [];
  if (col.studentId === -1) missingRequired.push('Student ID');
  if (col.fullName === -1) missingRequired.push('Full Name');
  if (col.email === -1) missingRequired.push('Email');
  if (col.department === -1) missingRequired.push('Department');
  if (col.academicYear === -1) missingRequired.push('Academic Year');

  if (missingRequired.length > 0) {
    return {
      validStudents: [],
      duplicates: [],
      errors: [],
      totalRows: 0,
      headerError: `Missing required column(s): ${missingRequired.join(', ')}. Download the template for exact headers.`,
    };
  }

  const existingIds = new Set(existingStudents.map((s) => s.studentId.trim().toLowerCase()));
  const existingEmails = new Set(existingStudents.map((s) => s.email.trim().toLowerCase()));
  const batchIds = new Set<string>();
  const batchEmails = new Set<string>();

  const validStudents: Student[] = [];
  const duplicates: CsvImportIssue[] = [];
  const errors: CsvImportIssue[] = [];

  const dataRows = rows.slice(1);
  dataRows.forEach((cells, idx) => {
    const rowNumber = idx + 2;
    const get = (index: number) => (index >= 0 ? (cells[index] ?? '').trim().replace(/^'(?=[=+\-@\t\r])/, '') : '');

    const studentId = get(col.studentId);
    const fullName = get(col.fullName);
    const email = get(col.email);
    const phone = get(col.phone) || '+1 (555) 000-0000';
    const department = get(col.department);
    const academicYear = get(col.academicYear);
    const rawGender = get(col.gender);
    const rawDob = get(col.dateOfBirth);
    const address = get(col.address) || 'Address not provided';
    const rawStatus = get(col.status);
    const rawRegDate = get(col.registrationDate);

    if (!studentId || !fullName || !email) {
      errors.push({
        rowNumber,
        studentId,
        reason: 'Student ID, Full Name, and Email are required.',
      });
      return;
    }

    if (!isValidEmail(email)) {
      errors.push({ rowNumber, studentId, reason: `Invalid email "${email}".` });
      return;
    }

    if (col.phone !== -1 && get(col.phone) && !isValidPhone(phone)) {
      errors.push({ rowNumber, studentId, reason: `Invalid phone "${phone}".` });
      return;
    }

    if (!isValidDepartment(department)) {
      errors.push({ rowNumber, studentId, reason: `Unknown department "${department}".` });
      return;
    }

    if (!isValidAcademicYear(academicYear)) {
      errors.push({ rowNumber, studentId, reason: `Invalid academic year "${academicYear}".` });
      return;
    }

    const idKey = studentId.toLowerCase();
    const emailKey = email.toLowerCase();

    if (existingIds.has(idKey) || batchIds.has(idKey)) {
      duplicates.push({
        rowNumber,
        studentId,
        reason: existingIds.has(idKey)
          ? `Student ID "${studentId}" already exists.`
          : `Duplicate Student ID "${studentId}" within CSV file.`,
      });
      return;
    }

    if (existingEmails.has(emailKey) || batchEmails.has(emailKey)) {
      duplicates.push({
        rowNumber,
        studentId,
        reason: existingEmails.has(emailKey)
          ? `Email "${email}" already exists.`
          : `Duplicate email "${email}" within CSV file.`,
      });
      return;
    }

    const gender = isValidGender(rawGender) ? rawGender : 'Prefer not to say';
    const status = isValidStatus(rawStatus) ? rawStatus : 'Active';

    let dateOfBirth = '2006-01-01';
    if (rawDob) {
      const parsedDob = new Date(rawDob);
      if (!Number.isNaN(parsedDob.getTime())) {
        dateOfBirth = parsedDob.toISOString().slice(0, 10);
      }
    }

    let registrationDate = new Date().toISOString();
    if (rawRegDate) {
      const parsedReg = new Date(rawRegDate);
      if (!Number.isNaN(parsedReg.getTime())) {
        registrationDate = parsedReg.toISOString();
      }
    }

    batchIds.add(idKey);
    batchEmails.add(emailKey);

    validStudents.push({
      id: generateId(),
      studentId,
      fullName,
      email,
      phone,
      department,
      academicYear,
      gender,
      dateOfBirth,
      address,
      status,
      registrationDate,
      updatedAt: new Date().toISOString(),
    });
  });

  return {
    validStudents,
    duplicates,
    errors,
    totalRows: dataRows.length,
  };
}
