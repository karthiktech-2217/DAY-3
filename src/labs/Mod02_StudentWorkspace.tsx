import React, { useState } from 'react';

// ============================================================================
// DAY 3 • MODULE 02 STUDENT TASK (Build From Scratch — No Answer Given!)
// File: src/labs/Mod02_StudentWorkspace.tsx
// ============================================================================

interface Student {
  rollNo: string;
  name: string;
  branch: 'CSE' | 'ISE';
  cgpa: number;
  semester: string;
}

// Step 1: Array of 4 students
const STUDENTS: Student[] = [
  { rollNo: '1SJ24CS001', name: 'Aarav Sharma', branch: 'CSE', cgpa: 8.9, semester: '3rd Sem' },
  { rollNo: '1SJ24IS012', name: 'Diya Nair', branch: 'ISE', cgpa: 9.2, semester: '3rd Sem' },
  { rollNo: '1SJ24CS025', name: 'Rohan Kulkarni', branch: 'CSE', cgpa: 8.4, semester: '3rd Sem' },
  { rollNo: '1SJ24IS034', name: 'Sneha Hegde', branch: 'ISE', cgpa: 9.1, semester: '3rd Sem' }
];

export const Mod02_StudentWorkspace: React.FC = () => {
  // Step 2: State for selectedRollNo (list vs detail) and branch filter
  const [selectedRollNo, setSelectedRollNo] = useState<string | null>(null);
  const [branch, setBranch] = useState<'All' | 'CSE' | 'ISE'>('All');

  // Step 3: Build dynamic URL for the top Address Bar
  const queryString = branch !== 'All' ? `?branch=${branch}` : '';
  const currentUrl = selectedRollNo ? `/students/${selectedRollNo}` : `/students${queryString}`;

  // Filter students by selected branch
  const filteredStudents = STUDENTS.filter(
    (student) => branch === 'All' || student.branch === branch
  );

  // Find matching student when a rollNo is selected
  const matchedStudent = selectedRollNo
    ? STUDENTS.find((student) => student.rollNo === selectedRollNo)
    : null;

  return (
    <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#ffffff' }}>
      {/* Top Simulated Browser Address Bar */}
      <div
        style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '10px 14px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}
      >
        <div
          style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '8px',
            padding: '6px 12px',
            fontFamily: 'Consolas, monospace',
            fontSize: '13px',
            color: '#38bdf8'
          }}
        >
          sjbit-directory.app<strong style={{ color: '#fde047' }}>{currentUrl}</strong>
        </div>

        {/* Button to test invalid roll number ('999') */}
        <button
          onClick={() => setSelectedRollNo('999')}
          style={{
            padding: '5px 12px',
            borderRadius: '8px',
            border: '1px solid #fca5a5',
            backgroundColor: '#7f1d1d',
            color: '#fecaca',
            fontSize: '12px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ❌ Test Wrong Roll No (999)
        </button>
      </div>

      {/* Main Content Area: List Page vs Detail Page vs Not Found */}
      <div style={{ padding: '18px' }}>
        {selectedRollNo === null ? (
          <>
            {/* Branch Filter Buttons */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#475569', marginRight: '4px' }}>
                Filter Branch:
              </span>
              {(['All', 'CSE', 'ISE'] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setBranch(b)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: branch === b ? '2px solid #2563eb' : '1px solid #cbd5e1',
                    backgroundColor: branch === b ? '#2563eb' : '#ffffff',
                    color: branch === b ? '#ffffff' : '#334155',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  {b}
                </button>
              ))}
            </div>

            {/* Step 4: Student Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
              {filteredStudents.map((student) => (
                <div
                  key={student.rollNo}
                  onClick={() => setSelectedRollNo(student.rollNo)}
                  style={{
                    border: '1px solid #cbd5e1',
                    borderRadius: '10px',
                    padding: '14px',
                    cursor: 'pointer',
                    backgroundColor: '#f8fafc'
                  }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#2563eb' }}>
                    {student.rollNo} • {student.branch}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 800, margin: '4px 0', color: '#0f172a' }}>
                    {student.name}
                  </div>
                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#16a34a' }}>
                    CGPA: {student.cgpa}
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569', marginTop: '6px' }}>
                    Click to open /students/{student.rollNo} →
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : matchedStudent ? (
          /* ONE Shared Detail Page Template */
          <div style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '10px', padding: '18px' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#2563eb', marginBottom: '4px' }}>
              Student Profile • Param rollNo = &quot;{selectedRollNo}&quot;
            </div>
            <h3 style={{ margin: '0 0 6px 0' }}>{matchedStudent.name}</h3>
            <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#334155' }}>
              Branch: <strong>{matchedStudent.branch}</strong> | Semester: <strong>{matchedStudent.semester}</strong>
            </p>
            <div style={{ fontSize: '16px', fontWeight: 800, color: '#16a34a', marginBottom: '14px' }}>
              Current CGPA: {matchedStudent.cgpa} / 10.0
            </div>
            <button
              onClick={() => setSelectedRollNo(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Back to All Students
            </button>
          </div>
        ) : (
          /* Fallback when Roll No is not found (e.g., '999') */
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '18px' }}>
            <h3 style={{ margin: '0 0 6px 0', color: '#991b1b' }}>
              ❌ Student Not Found (Roll No: {selectedRollNo})
            </h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#7f1d1d' }}>
              No student record matches this roll number in the directory.
            </p>
            <button
              onClick={() => setSelectedRollNo(null)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              ← Back to Directory
            </button>
          </div>
        )}
      </div>
    </div>
  );
};