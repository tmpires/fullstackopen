const Header = (props) => {
    return (
      <h1>{props.course}</h1>
    )
  }
  
  const Part = (props) => {
    const { name, exercises } = props.content;
    
    return (
      <p>{name} {exercises}</p>
    )
  }
  
  const Content = ({parts}) => {
    return (
      <>
      {parts.map(part => <Part key={part.id} content={part} />)}
      </>
    )
  }
  
  const Total = (props) => {
    const total = props.parts.reduce((sum, part) => sum + part.exercises, 0);
    return (
      <p><b>Number of exercises:</b> {total}</p>
    )
  }

  const Course = ({course}) => {

    return (
      <div>
        <Header course={course.name} />
        <Content parts={course.parts} />
        <Total parts={course.parts} />
      </div>
    )
  }

  export default Course;