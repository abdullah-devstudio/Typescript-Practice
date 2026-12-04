import {Student} from "./types.js"

// Total Function
export function calculateTotal(student:Student):number{
  const totalMarks = student.english + student.math + student.computer
    return totalMarks
    }

    // Percentage Function
    export function calculatePercentage(total:number):number{
      const percentage = (total/300)*100
        return Number(percentage.toFixed(2))
        }

        // Grade Function
        export function calculateGrade(percentage:number):"A+"| "A" | "B" | "C" | "D" | "F"{
          if(percentage >=90){
              return "A+"
                }
                  else if(percentage >= 80){
                      return "A"
                        }
                          else if(percentage >= 70){
                              return "B"
                                }
                                  else if(percentage >= 60){
                                      return "C"
                                        }
                                          else if(percentage >= 50){
                                              return "D"
                                                }
                                                  else{
                                                      return "F"
                                                        }
                                                        }

                                                        