import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import {
  addStudent,
  deleteStudent,
  updateStudent,
} from "./app/features/students/studentsSlice";

import { markAttendance } from "./app/features/students/attendance/attendanceSlice";

import "./App.css";

function App() {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);
  const records = useSelector((state) => state.attendance.records);

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [section, setSection] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");
  const [filterSemester, setFilterSemester] = useState("");
  const [filterSection, setFilterSection] = useState("");
  const [studentId, setStudentId] = useState("");
  const [date, setDate] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("Present");
// Report Filters
const [reportDate, setReportDate] = useState("");
const [reportMonth, setReportMonth] = useState("");
const [reportStudent, setReportStudent] = useState("");
const [reportSubject, setReportSubject] = useState("");
   const handleStudent = (e) => {
    e.preventDefault();

    if (!name.trim() || !roll.trim()) {
      alert("Please enter student name and roll");
      return;
    }

    if (editingId !== null) {
      dispatch(
        updateStudent({
          id: editingId,
          name,
          roll,
          department,
          semester,
          section,
          email,
        })
      );
      setEditingId(null);
    } else {
      dispatch(
        addStudent({
          name,
          roll,
          department,
          semester,
          section,
          email,
        })
      );
    }

    setName("");
    setRoll("");
  };
  const handleEdit = (student) => {
  setEditingId(student.id);
  setName(student.name);
  setRoll(student.roll);
  setDepartment(student.department || "");
  setSemester(student.semester || "");
  setSection(student.section || "");
  setEmail(student.email || "");
};
  
const attendancePercentage = (studentId) => {
  const studentRecords = records.filter(
    (r) => String(r.studentId) === String(studentId)
  );

  if (studentRecords.length === 0) {
    return 0;
  }

  const present = studentRecords.filter(
    (r) => r.status === "Present"
  ).length;

  return (
    (present / studentRecords.length) * 100
  ).toFixed(2);
};
  const presentCount = records.filter(
    (r) => r.status === "Present"
  ).length;
  const absentCount = records.filter(
  (r) => r.status === "Absent"
).length;
const chartData = [
  { name: "Present", value: presentCount },
  { name: "Absent", value: absentCount },
];
 const filteredStudents = students.filter((student) => {
  const matchesSearch =
    (student.name || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
    String(student.roll || "").includes(searchTerm);

  const matchesDepartment =
    !filterDepartment ||
    student.department === filterDepartment;

  const matchesSemester =
    !filterSemester ||
    String(student.semester || "") === filterSemester;

  const matchesSection =
    !filterSection ||
    student.section === filterSection;

  return (
    matchesSearch &&
    matchesDepartment &&
    matchesSemester &&
    matchesSection
  );
});
    return (
    <div className="container">
      <h1>Student Attendance Management System</h1>

      <section className="card">
        <h2>{editingId !== null ? "Edit Student" : "Add Student"}</h2>

        <form onSubmit={handleStudent}>
          <input
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Roll Number"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
          />
          <input
  placeholder="Department"
  value={department}
  onChange={(e) => setDepartment(e.target.value)}
/>

<input
  placeholder="Semester"
  value={semester}
  onChange={(e) => setSemester(e.target.value)}
/>

<input
  placeholder="Section"
  value={section}
  onChange={(e) => setSection(e.target.value)}
/>

<input
  placeholder="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
          <button type="submit">
            {editingId !== null ? "Update Student" : "Add Student"}
          </button>
        </form>

        <h2>Student List</h2>
        

<input
  placeholder="Search by name or roll number"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

<select
  value={filterDepartment}
  onChange={(e) => setFilterDepartment(e.target.value)}
>
  <option value="">All Departments</option>
  {[...new Set(students.map((s) => s.department).filter(Boolean))].map((dept) => (
    <option key={dept} value={dept}>{dept}</option>
  ))}
</select>

<select
  value={filterSemester}
  onChange={(e) => setFilterSemester(e.target.value)}
>
  <option value="">All Semesters</option>
  {[...new Set(students.map((s) => s.semester).filter(Boolean))].map((sem) => (
    <option key={sem} value={String(sem)}>{sem}</option>
  ))}
</select>

<select
  value={filterSection}
  onChange={(e) => setFilterSection(e.target.value)}
>
  <option value="">All Sections</option>
  {[...new Set(students.map((s) => s.section).filter(Boolean))].map((sec) => (
    <option key={sec} value={sec}>{sec}</option>
  ))}
</select>

{filteredStudents.map((student) => (
          <div className="student" key={student.id}>
            <span>{student.name} - {student.roll}</span>

            <button onClick={() => handleEdit(student)}>Edit</button>

            <button
              onClick={() => {
                dispatch(deleteStudent(student.id));
                if (editingId === student.id) {
                  setEditingId(null);
                  setName("");
setRoll("");
setDepartment("");
setSemester("");
setSection("");
setEmail("");
                }
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>Mark Attendance</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();

            if (!studentId || !date || !subject) {
              alert("Please fill all attendance details");
              return;
            }

            dispatch(
              markAttendance({
                studentId: Number(studentId),
                date,
                subject,
                status,
              })
            );

            setStudentId("");
            setDate("");
            setSubject("");
          }}
        >
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          >
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
<select
  value={status}
  onChange={(e) => setStatus(e.target.value)}
>
  <option value="Present">Present (P)</option>
  <option value="Absent">Absent (A)</option>
  <option value="PL">Internship Placed (PL)</option>
  <option value="E">Official Engagement (E)</option>
</select>
          

          <button type="submit">Save Attendance</button>
        </form>
      </section>

      <section className="card">
        <h2>Attendance Report</h2>
<h3>Attendance Overview Chart</h3>

<div style={{ width: "100%", height: 300 }}>
  <ResponsiveContainer width="100%" height="100%">
    <PieChart>
      <Pie
        data={chartData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        label
      >
        <Cell fill="#22c55e" />
        <Cell fill="#ef4444" />
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</div>
        <p>Total Students: {students.length}</p>
        <p>Present Records: {presentCount}</p>
        <p>Absent Records: {absentCount}</p>

<h3>Individual Attendance Percentage</h3>

{students.map((student) => {
  const percentage = Number(
    attendancePercentage(student.id)
  );

  return (
    <div className="student" key={student.id}>
      <span>
        {student.name} - {percentage}%
      </span>

      {percentage < 45 && (
        <strong style={{ color: "red" }}>
          Low Attendance Alert!
        </strong>
      )}
    </div>
  );
})}

        <h3>All Attendance Records</h3>

{/* Daily Attendance Report */}
<h3>Daily Attendance Report</h3>

<input
  type="date"
  value={reportDate}
  onChange={(e) => setReportDate(e.target.value)}
/>

{records
  .filter((r) => r.date === reportDate && reportDate)
  .map((r, index) => {
    const student = students.find(
      (s) => s.id === r.studentId
    );

    return (
      <div className="student" key={index}>
        {student?.name} | {r.subject} | {r.status}
      </div>
    );
  })}


{/* Monthly Attendance Report */}
<h3>Monthly Attendance Report</h3>

<input
  type="month"
  value={reportMonth}
  onChange={(e) => setReportMonth(e.target.value)}
/>

{records
  .filter((r) => reportMonth && r.date.startsWith(reportMonth))
  .map((r, index) => {
    const student = students.find(
      (s) => s.id === r.studentId
    );

    return (
      <div className="student" key={index}>
        {student?.name} | {r.date} | {r.subject} | {r.status}
      </div>
    );
  })}


{/* Student-wise Report */}
<h3>Student-wise Report</h3>

<select
  value={reportStudent}
  onChange={(e) => setReportStudent(e.target.value)}
>
  <option value="">Select Student</option>
  {students.map((s) => (
    <option key={s.id} value={s.id}>
      {s.name}
    </option>
  ))}
</select>

{records
  .filter(
    (r) =>
      reportStudent &&
      r.studentId === Number(reportStudent)
  )
  .map((r, index) => (
    <div className="student" key={index}>
      {r.date} | {r.subject} | {r.status}
    </div>
  ))}


{/* Subject-wise Report */}
<h3>Subject-wise Report</h3>

<input
  placeholder="Enter Subject Name"
  value={reportSubject}
  onChange={(e) => setReportSubject(e.target.value)}
/>

{records
  .filter(
    (r) =>
      reportSubject &&
      r.subject.toLowerCase() === reportSubject.toLowerCase()
  )
  .map((r, index) => {
    const student = students.find(
      (s) => s.id === r.studentId
    );

    return (
      <div className="student" key={index}>
        {student?.name} | {r.date} | {r.status}
      </div>
    );
  })}


        {records.map((record, index) => {
          const student = students.find(
            (s) => s.id === record.studentId
          );

          return (
            <div className="student" key={index}>
              {student?.name || "Deleted Student"} | {record.date} |
              {record.subject} | {record.status}
            </div>
          );
        })}
      </section>
    </div>
  );

}
export default App;
