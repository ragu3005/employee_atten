// const pool = require("../config/db");

// const {
//   employeeSummaryQuery,
// } = require("../queries/employeeQueries");

// // GET /employee-summary/:id
// const getEmployeeSummary = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Basic validation
//     if (!id || isNaN(id)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid employee ID",
//       });
//     }

//     // Query execute pannrom
//     const [rows] = await pool.execute(
//       employeeSummaryQuery,
//       [id]
//     );

//     // Employee not found
//     if (rows.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "Employee not found",
//       });
//     }

//     // Success response
//     res.status(200).json({
//       success: true,
//       data: rows[0],
//     });

//   } catch (error) {

//     console.log(error);

//     res.status(500).json({
//       success: false,
//       message: "Server Error",
//     });
//   }
// };

// module.exports = {
//   getEmployeeSummary,
// };


const pool = require("../config/db");

const {
  allEmployeesSummaryQuery,
} = require("../queries/employeeQueries");

const getAllEmployeesSummary = async (req, res) => {

  try {

    const [rows] = await pool.execute(
      allEmployeesSummaryQuery
    );

    res.status(200).json({
      success: true,
      count: rows.length,
      data: rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getAllEmployeesSummary,
};