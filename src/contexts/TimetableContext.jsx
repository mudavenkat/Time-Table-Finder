import React, { createContext, useContext, useState, useEffect } from 'react';
import { branches as sampleBranches, faculty as sampleFaculties, subjects as sampleSubjects, timeSlots as sampleTimeSlots, timetableEntries as sampleTimetableEntries } from '../sampleData';

const TimetableContext = createContext(undefined);

export function TimetableProvider({ children }) {
  const [faculties, setFaculties] = useState(() => {
    const saved = localStorage.getItem('timetable_faculties');
    return saved ? JSON.parse(saved) : sampleFaculties;
  });
  const [branches, setBranches] = useState(() => {
    const saved = localStorage.getItem('timetable_branches');
    return saved ? JSON.parse(saved) : sampleBranches;
  });
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('timetable_subjects');
    return saved ? JSON.parse(saved) : sampleSubjects;
  });
  const [timeSlots, setTimeSlots] = useState(() => {
    const saved = localStorage.getItem('timetable_timeSlots');
    return saved ? JSON.parse(saved) : sampleTimeSlots;
  });
  const [timetableEntries, setTimetableEntries] = useState(() => {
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

  const addFaculty = (faculty) => {
    const newFaculty = {
      ...faculty,
      id: Date.now().toString()
    };
    setFaculties(prev => [...prev, newFaculty]);
  };

  const updateFaculty = (id, updates) => {
    setFaculties(prev => prev.map(faculty =>
      faculty.id === id ? { ...faculty, ...updates } : faculty
    ));
  };

  const deleteFaculty = (id) => {
    setFaculties(prev => prev.filter(faculty => faculty.id !== id));
    setTimetableEntries(prev => prev.filter(entry => entry.facultyId !== id));
  };

  // Subject CRUD operations
  const addSubject = (subject) => {
    const newSubject = {
      ...subject,
      id: Date.now().toString()
    };
    setSubjects(prev => [...prev, newSubject]);
  };

  const updateSubject = (id, updates) => {
    setSubjects(prev => prev.map(subject =>
      subject.id === id ? { ...subject, ...updates } : subject
    ));
  };

  const deleteSubject = (id) => {
    setSubjects(prev => prev.filter(subject => subject.id !== id));
    setTimetableEntries(prev => prev.filter(entry => entry.subjectId !== id));
  };

  const addBranch = (branch) => {
    const newBranch = {
      ...branch,
      id: Date.now().toString()
    };
    setBranches(prev => [...prev, newBranch]);
  };

  const updateBranch = (id, updates) => {
    setBranches(prev => prev.map(branch =>
      branch.id === id ? { ...branch, ...updates } : branch
    ));
  };

  const deleteBranch = (id) => {
    setBranches(prev => prev.filter(branch => branch.id !== id));
    setTimetableEntries(prev => prev.filter(entry => entry.branchId !== id));
  };

  const addTimetableEntry = (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now().toString()
    };
    setTimetableEntries(prev => [...prev, newEntry]);
  };

  const updateTimetableEntry = (id, updates) => {
    setTimetableEntries(prev => prev.map(entry =>
      entry.id === id ? { ...entry, ...updates } : entry
    ));
  };

  const deleteTimetableEntry = (id) => {
    setTimetableEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const searchByBranchAndDay = (branchId, day) => {
    return timetableEntries.filter(entry =>
      entry.branchId === branchId && entry.day === day
    );
  };

  const searchByFacultyAndDay = (facultyId, day) => {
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

// Clear localStorage