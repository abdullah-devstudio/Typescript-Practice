import{Student} from "./types.js"

import {getStudentResult} from "./result.js"

const student : Student = {
  name: "Abdullah",
    english: 80,
      math: 90,
        computer: 95
        };

        const result = getStudentResult(student)

        console.log(result)