
import { Certificate } from '../types';

// In-memory "blockchain" ledger
const mockLedger: Certificate[] = [
  {
    id: 'CERT-001',
    studentName: 'Alex Johnson',
    degreeName: 'B.Sc. in Computer Science',
    institution: 'Global Tech University',
    issueDate: '2023-05-15',
    grade: 'A',
    hash: '8f2e9d...a1b2',
    transactionId: '0x742d...e3a1',
    skills: ['React', 'TypeScript', 'Blockchain', 'Algorithms'],
    description: 'Specialization in Decentralized Systems'
  },
  {
    id: 'CERT-002',
    studentName: 'Sarah Smith',
    degreeName: 'M.A. in Data Ethics',
    institution: 'Ivy League Academy',
    issueDate: '2023-11-20',
    grade: 'A+',
    hash: 'c3d4e5...f6g7',
    transactionId: '0x1122...3344',
    skills: ['Policy Design', 'Data Privacy', 'AI Governance'],
    description: 'Thesis on algorithmic bias in recruitment.'
  }
];

export const blockchainService = {
  getCertificates: async (): Promise<Certificate[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return [...mockLedger];
  },

  issueCertificate: async (certData: Omit<Certificate, 'hash' | 'transactionId'>): Promise<Certificate> => {
    const newCert: Certificate = {
      ...certData,
      hash: Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      transactionId: '0x' + Math.random().toString(16).substring(2, 40)
    };
    mockLedger.push(newCert);
    await new Promise(resolve => setTimeout(resolve, 2000));
    return newCert;
  },

  verifyCertificate: async (hashOrId: string): Promise<Certificate | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return mockLedger.find(c => c.hash === hashOrId || c.id === hashOrId);
  }
};
