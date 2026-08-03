// Student card


function StudentCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Roll No: {props.rollNo}</p>
      <p>Course: {props.course}</p>
      <hr />
    </div>
  );
}

function Que_2() {
  return (
    <>
      <h1>Student Information</h1>

      <StudentCard
        name="Aman"
        rollNo="101"
        course="BCA"
      />

      <StudentCard
        name="Priya"
        rollNo="102"
        course="B.Tech"
      />

      <StudentCard
        name="Rahul"
        rollNo="103"
        course="B.Sc"
      />
    </>
  );
}

export default Que_2;