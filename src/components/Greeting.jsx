export default Greeting;


function Greeting({name, age}){
    return(
        <div className="greeting">
        <p>Hello! I'm {name} and I'm {age} years old.</p>
        </div>
    );
}