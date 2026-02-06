function Course(props){
    return (
        <div>
            <h2>Course Name:{props.name}</h2>
            <p>Trainer:{props.trainer}</p>
        </div>
    );
}

export default Course;