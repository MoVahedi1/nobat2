import { Doctor, Appointment, Review } from '@/types';

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    location: 'New York, NY',
    rating: 4.8,
    reviews: 127,
    experience: 15,
    education: 'Harvard Medical School',
    languages: ['English', 'Spanish'],
    about: 'Dr. Johnson is a board-certified cardiologist with over 15 years of experience in treating heart conditions. She specializes in preventive cardiology and heart disease management.',
    image: '/api/placeholder/300/300',
    available: true,
    availability: [
      { date: '2024-01-15', time: '09:00', available: true },
      { date: '2024-01-15', time: '10:00', available: true },
      { date: '2024-01-15', time: '11:00', available: false },
      { date: '2024-01-16', time: '14:00', available: true },
      { date: '2024-01-16', time: '15:00', available: true },
    ],
    price: 250
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Neurologist',
    location: 'Los Angeles, CA',
    rating: 4.9,
    reviews: 203,
    experience: 12,
    education: 'Johns Hopkins University',
    languages: ['English', 'Mandarin'],
    about: 'Dr. Chen is a renowned neurologist specializing in movement disorders and neurodegenerative diseases. He has published numerous research papers on Parkinson\'s disease.',
    image: '/api/placeholder/300/300',
    available: true,
    availability: [
      { date: '2024-01-15', time: '13:00', available: true },
      { date: '2024-01-15', time: '14:00', available: false },
      { date: '2024-01-17', time: '09:00', available: true },
      { date: '2024-01-17', time: '10:00', available: true },
    ],
    price: 300
  },
  {
    id: '3',
    name: 'Dr. Emily Davis',
    specialty: 'Pediatrician',
    location: 'Chicago, IL',
    rating: 4.7,
    reviews: 89,
    experience: 8,
    education: 'Stanford University',
    languages: ['English', 'French'],
    about: 'Dr. Davis is a compassionate pediatrician dedicated to providing comprehensive care for children from infancy through adolescence. She focuses on preventive care and parent education.',
    image: '/api/placeholder/300/300',
    available: true,
    availability: [
      { date: '2024-01-15', time: '08:00', available: true },
      { date: '2024-01-15', time: '09:00', available: true },
      { date: '2024-01-16', time: '16:00', available: true },
      { date: '2024-01-18', time: '11:00', available: true },
    ],
    price: 180
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialty: 'Orthopedic Surgeon',
    location: 'Houston, TX',
    rating: 4.6,
    reviews: 156,
    experience: 20,
    education: 'Mayo Clinic College of Medicine',
    languages: ['English'],
    about: 'Dr. Wilson is an experienced orthopedic surgeon specializing in joint replacement and sports medicine. He has helped thousands of patients regain mobility and improve their quality of life.',
    image: '/api/placeholder/300/300',
    available: false,
    availability: [
      { date: '2024-01-20', time: '10:00', available: true },
      { date: '2024-01-20', time: '11:00', available: true },
      { date: '2024-01-21', time: '14:00', available: true },
    ],
    price: 400
  },
  {
    id: '5',
    name: 'Dr. Maria Rodriguez',
    specialty: 'Dermatologist',
    location: 'Miami, FL',
    rating: 4.9,
    reviews: 234,
    experience: 10,
    education: 'University of Miami',
    languages: ['English', 'Spanish', 'Portuguese'],
    about: 'Dr. Rodriguez is a board-certified dermatologist with expertise in medical, surgical, and cosmetic dermatology. She is passionate about helping patients achieve healthy, beautiful skin.',
    image: '/api/placeholder/300/300',
    available: true,
    availability: [
      { date: '2024-01-15', time: '11:00', available: true },
      { date: '2024-01-15', time: '12:00', available: true },
      { date: '2024-01-16', time: '15:00', available: true },
      { date: '2024-01-17', time: '10:00', available: true },
    ],
    price: 220
  },
  {
    id: '6',
    name: 'Dr. Robert Taylor',
    specialty: 'Psychiatrist',
    location: 'Seattle, WA',
    rating: 4.8,
    reviews: 178,
    experience: 14,
    education: 'Yale University',
    languages: ['English', 'German'],
    about: 'Dr. Taylor is a compassionate psychiatrist specializing in anxiety disorders, depression, and trauma-related conditions. He takes a holistic approach to mental health treatment.',
    image: '/api/placeholder/300/300',
    available: true,
    availability: [
      { date: '2024-01-15', time: '14:00', available: true },
      { date: '2024-01-16', time: '09:00', available: true },
      { date: '2024-01-17', time: '13:00', available: true },
      { date: '2024-01-18', time: '11:00', available: true },
    ],
    price: 280
  }
];

export const specialties = [
  'Cardiologist',
  'Neurologist',
  'Pediatrician',
  'Orthopedic Surgeon',
  'Dermatologist',
  'Psychiatrist',
  'General Practitioner',
  'Gynecologist',
  'Ophthalmologist',
  'ENT Specialist'
];

export const locations = [
  'New York, NY',
  'Los Angeles, CA',
  'Chicago, IL',
  'Houston, TX',
  'Miami, FL',
  'Seattle, WA',
  'Boston, MA',
  'San Francisco, CA',
  'Philadelphia, PA',
  'Phoenix, AZ'
];

export const reviews: Review[] = [
  {
    id: '1',
    doctorId: '1',
    patientName: 'John Smith',
    rating: 5,
    comment: 'Dr. Johnson is an excellent cardiologist. She took the time to explain my condition and treatment options thoroughly.',
    date: '2024-01-10'
  },
  {
    id: '2',
    doctorId: '1',
    patientName: 'Emily Brown',
    rating: 4,
    comment: 'Very professional and knowledgeable. The office staff is also very helpful.',
    date: '2024-01-05'
  },
  {
    id: '3',
    doctorId: '2',
    patientName: 'David Lee',
    rating: 5,
    comment: 'Dr. Chen is amazing! He diagnosed my condition correctly when other doctors couldn\'t.',
    date: '2024-01-08'
  }
];

export const appointments: Appointment[] = [
  {
    id: '1',
    doctorId: '1',
    patientName: 'محمد واحدی',
    patientEmail: 'mohammadvahediwork@gmail.com',
    patientPhone: '+989392083721',
    date: '2024-01-20',
    time: '10:00',
    reason: 'Annual checkup',
    status: 'upcoming',
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    doctorId: '2',
    patientName: 'Mohammad Vahedi',
    patientEmail: 'mohammadvahediwork@gmail.com',
    patientPhone: '+989392083721',
    date: '2024-01-05',
    time: '14:00',
    reason: 'Follow-up consultation',
    status: 'completed',
    createdAt: '2024-01-01'
  }
];