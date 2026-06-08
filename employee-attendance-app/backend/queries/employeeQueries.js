// // // Employee summary query

// // const employeeSummaryQuery = `
// // SELECT
// //     e.id,
// //     e.name,
// //     e.email,
// //     e.department,

// //     SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END)
// //     AS total_present_days,

// //     SUM(CASE WHEN a.status = 'Absent' THEN 1 ELSE 0 END)
// //     AS total_absent_days,

// //     SUM(a.overtime_hours)
// //     AS total_overtime_hours

// // FROM employees e

// // LEFT JOIN attendance a
// // ON e.id = a.employee_id

// // WHERE e.id = ?
// // AND MONTH(a.attendance_date) = MONTH(CURRENT_DATE())
// // AND YEAR(a.attendance_date) = YEAR(CURRENT_DATE())

// // GROUP BY e.id;
// // `;

// // module.exports = {
// //   employeeSummaryQuery,
// // };


// const allEmployeesSummaryQuery = `
// SELECT
//     e.id,
//     e.name,
//     e.email,
//     e.department,

//     SUM(
//       CASE
//       WHEN a.status = 'Present'
//       THEN 1
//       ELSE 0
//       END
//     ) AS total_present_days,

//     SUM(
//       CASE
//       WHEN a.status = 'Absent'
//       THEN 1
//       ELSE 0
//       END
//     ) AS total_absent_days,

//     SUM(a.overtime_hours)
//     AS total_overtime_hours

// FROM employees e

// LEFT JOIN attendance a
// ON e.id = a.employee_id

// WHERE MONTH(a.attendance_date)
// = MONTH(CURRENT_DATE())

// AND YEAR(a.attendance_date)
// = YEAR(CURRENT_DATE())

// GROUP BY e.id;
// `;

// module.exports = {
//   allEmployeesSummaryQuery,
// };



const allEmployeesSummaryQuery = `
SELECT
    e.id,
    e.name,
    e.email,
    e.department,

    SUM(
      CASE
      WHEN a.status = 'Present'
      THEN 1
      ELSE 0
      END
    ) AS total_present_days,

    SUM(
      CASE
      WHEN a.status = 'Absent'
      THEN 1
      ELSE 0
      END
    ) AS total_absent_days,

    SUM(a.overtime_hours)
    AS total_overtime_hours,

    ROUND(
      (
        SUM(
          CASE
          WHEN a.status = 'Present'
          THEN 1
          ELSE 0
          END
        )

        /

        COUNT(a.id)

      ) * 100
    ) AS attendance_percentage

FROM employees e

LEFT JOIN attendance a
ON e.id = a.employee_id

WHERE MONTH(a.attendance_date)
= MONTH(CURRENT_DATE())

AND YEAR(a.attendance_date)
= YEAR(CURRENT_DATE())

GROUP BY e.id;
`;

module.exports = {
  allEmployeesSummaryQuery,
};