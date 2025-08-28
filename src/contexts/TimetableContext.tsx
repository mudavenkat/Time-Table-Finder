import React, { createContext, useContext, useState, useEffect } from 'react';
import { branches as sampleBranches, faculty as sampleFaculties, subjects as sampleSubjects, timeSlots as sampleTimeSlots, timetableEntries as sampleTimetableEntries } from '../sampleData';

export interface Faculty {
  id: string;
  name: string;
  department: string;
  email: string;
  phone: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  credits: number;
}

export interface Branch {
  id: string;
  name: string;
  department: string;
  semester: number;
}

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  duration: number;
}

export interface TimetableEntry {
  id: string;
  branchId: string;
  facultyId: string;
  subjectId: string;
  timeSlotId: string;
  day: string;
  roomNumber: string;
  type: 'lecture' | 'lab' | 'tutorial';
}

interface TimetableContextType {
  faculties: Faculty[];
  subjects: Subject[];
  branches: Branch[];
  timeSlots: TimeSlot[];
  timetableEntries: TimetableEntry[];
  addFaculty: (faculty: Omit<Faculty, 'id'>) => void;
  updateFaculty: (id: string, faculty: Partial<Faculty>) => void;
  deleteFaculty: (id: string) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  addBranch: (branch: Omit<Branch, 'id'>) => void;
  updateBranch: (id: string, branch: Partial<Branch>) => void;
  deleteBranch: (id: string) => void;
  addTimetableEntry: (entry: Omit<TimetableEntry, 'id'>) => void;
  updateTimetableEntry: (id: string, entry: Partial<TimetableEntry>) => void;
  deleteTimetableEntry: (id: string) => void;
  searchByBranchAndDay: (branchId: string, day: string) => TimetableEntry[];
  searchByFacultyAndDay: (facultyId: string, day: string) => TimetableEntry[];
}

const TimetableContext = createContext<TimetableContextType | undefined>(undefined);

export function TimetableProvider({ children }: { children: React.ReactNode }) {
  const [faculties, setFaculties] = useState<Faculty[]>(() => {
    const saved = localStorage.getItem('timetable_faculties');
    return saved ? JSON.parse(saved) : sampleFaculties;
  });
  const [branches, setBranches] = useState<Branch[]>(() => {
    const saved = localStorage.getItem('timetable_branches');
    return saved ? JSON.parse(saved) : sampleBranches;
  });
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('timetable_subjects');
    return saved ? JSON.parse(saved) : sampleSubjects;
  });
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>(() => {
    const saved = localStorage.getItem('timetable_timeSlots');
    return saved ? JSON.parse(saved) : sampleTimeSlots;
  });
  const [timetableEntries, setTimetableEntries] = useState<TimetableEntry[]>(() => {
    const saved = localStorage.getItem('timetable_entries');
    return saved ? JSON.parse(saved) : sampleTimetableEntries;
  });

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem('timetable_faculties', JSON.stringify(faculties));
  }, [faculties]);
  useEffect(() => {
    localStorage.setItem('timetable_branches', JSON.stringify(branches));
  }, [branches]);
  useEffect(() => {
    localStorage.setItem('timetable_subjects', JSON.stringify(subjects));
  }, [subjects]);
  useEffect(() => {
    localStorage.setItem('timetable_timeSlots', JSON.stringify(timeSlots));
  }, [timeSlots]);
  useEffect(() => {
    localStorage.setItem('timetable_entries', JSON.stringify(timetableEntries));
  }, [timetableEntries]);


  const addFaculty = (faculty: Omit<Faculty, 'id'>) => {
    const newFaculty: Faculty = {
      ...faculty,
      id: Date.now().toString()
    };
    setFaculties(prev => [...prev, newFaculty]);
  };

  const updateFaculty = (id: string, updates: Partial<Faculty>) => {
    setFaculties(prev => prev.map(faculty => 
      faculty.id === id ? { ...faculty, ...updates } : faculty
    ));
  };

  const deleteFaculty = (id: string) => {
    setFaculties(prev => prev.filter(faculty => faculty.id !== id));
    setTimetableEntries(prev => prev.filter(entry => entry.facultyId !== id));
  };

  // Subject CRUD operations
  const addSubject = (subject: Omit<Subject, 'id'>) => {
    const newSubject: Subject = {
      ...subject,
      id: Date.now().toString()
    };
    setSubjects(prev => [...prev, newSubject]);
  };

  const updateSubject = (id: string, updates: Partial<Subject>) => {
    setSubjects(prev => prev.map(subject => 
      subject.id === id ? { ...subject, ...updates } : subject
    ));
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(subject => subject.id !== id));
    setTimetableEntries(prev => prev.filter(entry => entry.subjectId !== id));
  };


  const addBranch = (branch: Omit<Branch, 'id'>) => {
    const newBranch: Branch = {
      ...branch,
      id: Date.now().toString()
    };
    setBranches(prev => [...prev, newBranch]);
  };

  const updateBranch = (id: string, updates: Partial<Branch>) => {
    setBranches(prev => prev.map(branch => 
      branch.id === id ? { ...branch, ...updates } : branch
    ));
  };

  const deleteBranch = (id: string) => {
    setBranches(prev => prev.filter(branch => branch.id !== id));
    setTimetableEntries(prev => prev.filter(entry => entry.branchId !== id));
  };

  const addTimetableEntry = (entry: Omit<TimetableEntry, 'id'>) => {
    const newEntry: TimetableEntry = {
      ...entry,
      id: Date.now().toString()
    };
    setTimetableEntries(prev => [...prev, newEntry]);
  };

  const updateTimetableEntry = (id: string, updates: Partial<TimetableEntry>) => {
    setTimetableEntries(prev => prev.map(entry => 
      entry.id === id ? { ...entry, ...updates } : entry
    ));
  };

  const deleteTimetableEntry = (id: string) => {
    setTimetableEntries(prev => prev.filter(entry => entry.id !== id));
  };


  const searchByBranchAndDay = (branchId: string, day: string): TimetableEntry[] => {
    return timetableEntries.filter(entry => 
      entry.branchId === branchId && entry.day === day
    );
  };

  const searchByFacultyAndDay = (facultyId: string, day: string): TimetableEntry[] => {
    return timetableEntries.filter(entry => 
      entry.facultyId === facultyId && entry.day === day
    );
  };

  return (
    <TimetableContext.Provider value={{
      faculties,
      subjects,
      branches,
      timeSlots,
      timetableEntries,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      addSubject,
      updateSubject,
      deleteSubject,
      addBranch,
      updateBranch,
      deleteBranch,
      addTimetableEntry,
      updateTimetableEntry,
      deleteTimetableEntry,
      searchByBranchAndDay,
      searchByFacultyAndDay,
    }}>
      {children}
    </TimetableContext.Provider>
  );
}

export function useTimetable() {
  const context = useContext(TimetableContext);
  if (context === undefined) {
    throw new Error('useTimetable must be used within a TimetableProvider');
  }
  return context;
}

// Clear localStorage (for development/testing only)
localStorage.clear();