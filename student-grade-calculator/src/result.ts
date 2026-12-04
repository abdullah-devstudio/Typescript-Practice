import {Result, Student} from "./types.js"

import {calculateTotal, calculatePercentage, calculateGrade} from "./calculate.js"

// Result Function
export function getStudentResult(student: Student):Result{
  const total = calculateTotal(student)
    const percentage = calculatePercentage(total)
      const grade = calculateGrade(percentage)
        return (
            {
                name: student.name,
                    totalMarks : total,
                        percentage : percentage,
                            grade : grade
                              }
                                )
                                }