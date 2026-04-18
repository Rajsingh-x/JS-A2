//Question 1: Find Grades
function findGrades(M) {
  switch (true) {
    case M <= 10:
      return "E";
    case M <= 20:
      return "D";
    case M <= 30:
      return "C";
    case M <= 40:
      return "B";
    case M <= 50:
      return "A";
    default:
      return "Invalid number";
  }
}

//Question 2: Get Value
function getValue(C) {
  switch (C.toUpperCase()) {
    case "P":
      return "PrepBytes";
    case "Z":
      return "Zenith";
    case "E":
      return "Expert Coder";
    case "D":
      return "Data Structure";
  }
}

//Question 3: Find the maximum out of three numbers
function Max_out_of_three(A, B, C) {
  return A === B && B === C ? -1 : A > B && A > C ? A : B > C ? B : C;
}

//Question 4:
function findSndSmallest(X, Y, Z) {
  if ((X > Y && X < Z) || (X > Z && X < Y)) {
    return X;
  }
  if ((Y > X && Y < Z) || (Y > Z && Y < X)) {
    return Y;
  }
  return Z;
}

//Question 5:
function Triangle_Check(A,B,C){
    if(A+B+C !== 180) return "Not a triangle";
    if(A>90 || B>90 || C>90) return "obtuse";
    return "acute"
}
