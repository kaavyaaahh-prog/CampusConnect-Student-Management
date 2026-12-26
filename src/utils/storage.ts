import {
  AcademicYear,
  ActivityItem,
  Department,
  EnrollmentStatus,
  Gender,
  Student,
} from '../types/student';
import { ACADEMIC_YEARS, DEPARTMENTS, STORAGE_KEYS } from './constants';
import { generateId } from './format';

export const DEMO_STUDENT_COUNT = 50;

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

interface RawDemoProfile {
  fullName: string;
  gender: Gender;
  dob: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  status: EnrollmentStatus;
  daysAgo: number;
}

const DEMO_PROFILES: RawDemoProfile[] = [
  { fullName: 'Ananya Krishnan', gender: 'Female', dob: '2005-03-14', street: '218 Maple Avenue, Apt 4B', city: 'San Jose', state: 'CA', zip: '95112', status: 'Active', daysAgo: 2 },
  { fullName: 'Marcus Chen', gender: 'Male', dob: '2006-07-22', street: '490 Cedar Court', city: 'Palo Alto', state: 'CA', zip: '94301', status: 'Active', daysAgo: 4 },
  { fullName: 'Priya Nair', gender: 'Female', dob: '2007-11-03', street: '104 Oakridge Drive', city: 'Sunnyvale', state: 'CA', zip: '94086', status: 'Active', daysAgo: 7 },
  { fullName: 'Daniel Okafor', gender: 'Male', dob: '2004-01-19', street: '712 Birchwood Lane', city: 'Mountain View', state: 'CA', zip: '94040', status: 'Active', daysAgo: 10 },
  { fullName: 'Sofia Martinez', gender: 'Female', dob: '2005-09-08', street: '85 Elm Street', city: 'Redwood City', state: 'CA', zip: '94063', status: 'Active', daysAgo: 13 },
  { fullName: 'Rohan Kulkarni', gender: 'Male', dob: '2006-05-30', street: '309 Sycamore Blvd', city: 'Santa Clara', state: 'CA', zip: '95050', status: 'Active', daysAgo: 16 },
  { fullName: 'Hannah Brooks', gender: 'Female', dob: '2004-08-11', street: '615 Pine Hollow Road', city: 'Fremont', state: 'CA', zip: '94538', status: 'Graduated', daysAgo: 19 },
  { fullName: 'Noah Patel', gender: 'Male', dob: '2007-04-27', street: '1290 Willow Creek Dr', city: 'Cupertino', state: 'CA', zip: '95014', status: 'Active', daysAgo: 22 },
  { fullName: 'Mei-Ling Zhou', gender: 'Female', dob: '2005-12-05', street: '542 Laurel Way', city: 'San Mateo', state: 'CA', zip: '94401', status: 'On Leave', daysAgo: 26 },
  { fullName: 'Ethan Alvarez', gender: 'Non-binary', dob: '2006-10-15', street: '44 Magnolia Place', city: 'Menlo Park', state: 'CA', zip: '94025', status: 'Active', daysAgo: 31 },
  { fullName: 'Kavya Subramanian', gender: 'Female', dob: '2007-02-09', street: '821 Almond Grove Ave', city: 'Milpitas', state: 'CA', zip: '95035', status: 'Active', daysAgo: 36 },
  { fullName: 'Liam Gallagher', gender: 'Male', dob: '2004-06-18', street: '198 Sequoia Terrace', city: 'Burlingame', state: 'CA', zip: '94010', status: 'Active', daysAgo: 42 },
  { fullName: 'Amira Hassan', gender: 'Female', dob: '2006-01-25', street: '374 Aspen Ridge Rd', city: 'Foster City', state: 'CA', zip: '94404', status: 'Active', daysAgo: 47 },
  { fullName: 'Lucas Bennett', gender: 'Male', dob: '2005-04-02', street: '905 Redwood Park Blvd', city: 'Los Altos', state: 'CA', zip: '94022', status: 'Inactive', daysAgo: 53 },
  { fullName: 'Zoe Richardson', gender: 'Female', dob: '2007-08-19', street: '67 Cypress Avenue', city: 'San Carlos', state: 'CA', zip: '94070', status: 'Active', daysAgo: 58 },
  { fullName: 'Arjun Deshmukh', gender: 'Male', dob: '2005-06-11', street: '1120 Homestead Rd, Unit 2C', city: 'Santa Clara', state: 'CA', zip: '95051', status: 'Active', daysAgo: 64 },
  { fullName: 'Chloe Nakamura', gender: 'Female', dob: '2004-11-28', street: '283 Waverley Street', city: 'Palo Alto', state: 'CA', zip: '94301', status: 'Active', daysAgo: 70 },
  { fullName: 'Samuel Boateng', gender: 'Male', dob: '2006-03-04', street: '459 Chestnut Lane', city: 'Sunnyvale', state: 'CA', zip: '94087', status: 'Active', daysAgo: 76 },
  { fullName: 'Isabella Conti', gender: 'Female', dob: '2005-10-21', street: '734 Meadowbrook Dr', city: 'Campbell', state: 'CA', zip: '95008', status: 'Active', daysAgo: 83 },
  { fullName: 'Vikram Menon', gender: 'Male', dob: '2004-09-14', street: '156 Hawthorne Ave', city: 'San Jose', state: 'CA', zip: '95110', status: 'Graduated', daysAgo: 90 },
  { fullName: 'Nadia Kowalski', gender: 'Female', dob: '2007-01-30', street: '892 Bayshore Parkway', city: 'Redwood City', state: 'CA', zip: '94065', status: 'Active', daysAgo: 96 },
  { fullName: 'Caleb Foster', gender: 'Male', dob: '2006-08-06', street: '321 Foothill Blvd', city: 'Los Altos', state: 'CA', zip: '94024', status: 'Active', daysAgo: 103 },
  { fullName: 'Diya Sengupta', gender: 'Female', dob: '2005-05-17', street: '640 El Camino Real, Suite 12', city: 'Mountain View', state: 'CA', zip: '94040', status: 'Active', daysAgo: 110 },
  { fullName: 'Julian Morales', gender: 'Male', dob: '2004-02-23', street: '518 Alderwood Way', city: 'Fremont', state: 'CA', zip: '94536', status: 'Active', daysAgo: 118 },
  { fullName: 'Tessa Lindholm', gender: 'Female', dob: '2006-12-12', street: '275 Spruce Street', city: 'San Mateo', state: 'CA', zip: '94402', status: 'On Leave', daysAgo: 125 },
  { fullName: 'Omar Farooq', gender: 'Male', dob: '2007-07-01', street: '943 Acacia Court', city: 'Milpitas', state: 'CA', zip: '95035', status: 'Active', daysAgo: 132 },
  { fullName: 'Grace Osei', gender: 'Female', dob: '2005-02-15', street: '188 Linden Drive', city: 'Burlingame', state: 'CA', zip: '94010', status: 'Active', daysAgo: 139 },
  { fullName: 'Benjamin Park', gender: 'Male', dob: '2004-10-09', street: '402 Junipers Way', city: 'Cupertino', state: 'CA', zip: '95014', status: 'Active', daysAgo: 146 },
  { fullName: 'Sana Al-Mansoor', gender: 'Female', dob: '2006-04-28', street: '765 Orchard Crest Ln', city: 'San Jose', state: 'CA', zip: '95125', status: 'Active', daysAgo: 154 },
  { fullName: 'Owen McAllister', gender: 'Male', dob: '2005-08-24', street: '139 Brookside Ave', city: 'Menlo Park', state: 'CA', zip: '94025', status: 'Active', daysAgo: 161 },
  { fullName: 'Rhea Chatterjee', gender: 'Female', dob: '2007-03-10', street: '504 Veranda Place', city: 'Foster City', state: 'CA', zip: '94404', status: 'Active', daysAgo: 168 },
  { fullName: 'Gabriel Silva', gender: 'Male', dob: '2006-09-29', street: '627 Harbor View Rd', city: 'Redwood City', state: 'CA', zip: '94061', status: 'Active', daysAgo: 175 },
  { fullName: 'Claire Dubois', gender: 'Female', dob: '2004-04-16', street: '811 Hillside Terrace', city: 'Belmont', state: 'CA', zip: '94002', status: 'Graduated', daysAgo: 183 },
  { fullName: 'Siddharth Rao', gender: 'Male', dob: '2005-11-05', street: '247 Stevens Creek Blvd', city: 'Santa Clara', state: 'CA', zip: '95050', status: 'Active', daysAgo: 191 },
  { fullName: 'Maya Jenkins', gender: 'Female', dob: '2006-06-14', street: '390 Mission Trail', city: 'Sunnyvale', state: 'CA', zip: '94086', status: 'Active', daysAgo: 199 },
  { fullName: 'Adrian Nowak', gender: 'Male', dob: '2007-05-08', street: '702 Parkside Avenue', city: 'San Carlos', state: 'CA', zip: '94070', status: 'Active', daysAgo: 207 },
  { fullName: 'Lina Haddad', gender: 'Female', dob: '2005-01-22', street: '148 Sterling Way', city: 'Palo Alto', state: 'CA', zip: '94306', status: 'Active', daysAgo: 215 },
  { fullName: 'Henry Adeyemi', gender: 'Male', dob: '2004-07-03', street: '583 Oak Valley Dr', city: 'Fremont', state: 'CA', zip: '94539', status: 'Active', daysAgo: 224 },
  { fullName: 'Aisha Rahman', gender: 'Female', dob: '2006-02-19', street: '926 Sierra Vista Ln', city: 'Mountain View', state: 'CA', zip: '94043', status: 'Active', daysAgo: 233 },
  { fullName: 'Ryan Cho', gender: 'Male', dob: '2007-10-27', street: '314 College Terrace', city: 'Campbell', state: 'CA', zip: '95008', status: 'Active', daysAgo: 242 },
  { fullName: 'Elena Petrova', gender: 'Female', dob: '2005-07-13', street: '659 Jasmine Court', city: 'San Jose', state: 'CA', zip: '95128', status: 'Inactive', daysAgo: 251 },
  { fullName: 'Devansh Kapoor', gender: 'Male', dob: '2006-11-21', street: '472 Willow Glen Way', city: 'San Jose', state: 'CA', zip: '95125', status: 'Active', daysAgo: 260 },
  { fullName: 'Natalie Kim', gender: 'Non-binary', dob: '2004-03-29', street: '125 Emerald Hills Rd', city: 'Redwood City', state: 'CA', zip: '94062', status: 'Active', daysAgo: 269 },
  { fullName: 'Isaac Morales', gender: 'Male', dob: '2005-10-04', street: '838 Blossom Hill Rd', city: 'Los Gatos', state: 'CA', zip: '95032', status: 'Active', daysAgo: 278 },
  { fullName: 'Farah Al-Khatib', gender: 'Female', dob: '2007-06-25', street: '209 University Ave', city: 'Palo Alto', state: 'CA', zip: '94301', status: 'Active', daysAgo: 287 },
  { fullName: 'Mateo Herrera', gender: 'Male', dob: '2006-01-07', street: '544 Fair Oaks Ave', city: 'Sunnyvale', state: 'CA', zip: '94085', status: 'Active', daysAgo: 296 },
  { fullName: 'Sora Takahashi', gender: 'Prefer not to say', dob: '2005-08-31', street: '776 Central Expressway', city: 'Santa Clara', state: 'CA', zip: '95050', status: 'Active', daysAgo: 305 },
  { fullName: 'Kieran OConnor', gender: 'Male', dob: '2004-12-16', street: '361 Encina Avenue', city: 'Menlo Park', state: 'CA', zip: '94025', status: 'Graduated', daysAgo: 314 },
  { fullName: 'Shruti Venkatesh', gender: 'Female', dob: '2006-05-02', street: '619 El Monte Road', city: 'Los Altos', state: 'CA', zip: '94022', status: 'Active', daysAgo: 323 },
  { fullName: 'Jonas Bergstrom', gender: 'Male', dob: '2007-09-12', street: '488 Marine Parkway', city: 'San Mateo', state: 'CA', zip: '94404', status: 'On Leave', daysAgo: 332 },
];

export function buildSeedStudents(): Student[] {
  return DEMO_PROFILES.map((profile, idx) => {
    const number = idx + 1;
    const padded = String(number).padStart(3, '0');
    const slug = profile.fullName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .trim()
      .replace(/\s+/g, '.');

    const areaCodes = ['415', '408', '650', '510', '925'];
    const areaCode = areaCodes[idx % areaCodes.length];
    const lineNumber = String(1000 + number * 17).slice(0, 4);

    const department: Department = DEPARTMENTS[idx % DEPARTMENTS.length];
    const academicYear: AcademicYear = ACADEMIC_YEARS[idx % ACADEMIC_YEARS.length];
    const registrationDate = daysAgoIso(profile.daysAgo);

    return {
      id: `demo-student-${padded}`,
      studentId: `CC-DEMO-${padded}`,
      fullName: profile.fullName,
      email: `${slug}.${padded}@demo.campusconnect.edu`,
      phone: `+1 (${areaCode}) 555-${lineNumber}`,
      department,
      academicYear,
      gender: profile.gender,
      dateOfBirth: profile.dob,
      address: `${profile.street}, ${profile.city}, ${profile.state} ${profile.zip}`,
      status: profile.status,
      registrationDate,
      updatedAt: registrationDate,
      isDemo: true,
    };
  });
}

export function buildSeedActivities(): ActivityItem[] {
  return [
    {
      id: generateId(),
      type: 'sample_loaded',
      title: `Loaded ${DEMO_STUDENT_COUNT} demo student records`,
      detail: 'Sample data spans all 7 departments and 4 academic years',
      timestamp: daysAgoIso(1),
    },
    {
      id: generateId(),
      type: 'student_added',
      title: 'Demo: Ananya Krishnan',
      detail: 'CC-DEMO-001 · Computer and Communication Engineering',
      timestamp: daysAgoIso(2),
    },
    {
      id: generateId(),
      type: 'student_added',
      title: 'Demo: Marcus Chen',
      detail: 'CC-DEMO-002 · Computer Science and Engineering',
      timestamp: daysAgoIso(4),
    },
    {
      id: generateId(),
      type: 'student_added',
      title: 'Demo: Priya Nair',
      detail: 'CC-DEMO-003 · Information Technology',
      timestamp: daysAgoIso(7),
    },
  ];
}

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadStudentsFromStorage(): Student[] {
  try {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    if (!initialized) {
      // Preserve any custom non-seed records from v1 if present
      const legacy = safeParseJson<Student[]>(
        localStorage.getItem(STORAGE_KEYS.LEGACY_STUDENTS),
        []
      );
      const customLegacy = Array.isArray(legacy)
        ? legacy.filter((s) => !s.id.startsWith('seed-') && !s.id.startsWith('demo-student-'))
        : [];

      const demo = buildSeedStudents();
      const usedIds = new Set(demo.map((s) => s.studentId.toLowerCase()));
      const usedEmails = new Set(demo.map((s) => s.email.toLowerCase()));

      const keptCustom = customLegacy.filter(
        (s) =>
          !usedIds.has(s.studentId.toLowerCase()) &&
          !usedEmails.has(s.email.toLowerCase())
      );

      const combined = [...keptCustom, ...demo];
      const seedActivities = buildSeedActivities();
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(combined));
      localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(seedActivities));
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      return combined;
    }

    const parsed = safeParseJson<Student[]>(
      localStorage.getItem(STORAGE_KEYS.STUDENTS),
      []
    );
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStudentsToStorage(students: Student[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadActivitiesFromStorage(): ActivityItem[] {
  try {
    const parsed = safeParseJson<ActivityItem[]>(
      localStorage.getItem(STORAGE_KEYS.ACTIVITIES),
      []
    );
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveActivitiesToStorage(activities: ActivityItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities.slice(0, 50)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getEstimatedStorageKB(): number {
  try {
    let totalBytes = 0;
    for (const key of Object.values(STORAGE_KEYS)) {
      const value = localStorage.getItem(key);
      if (value) {
        totalBytes += key.length + value.length;
      }
    }
    return Number(((totalBytes * 2) / 1024).toFixed(2));
  } catch {
    return 0;
  }
}
