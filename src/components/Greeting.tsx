type GreetingProps = {
    isLoggedIn: boolean;
};

const Greeting = ({ isLoggedIn } : GreetingProps) => (
    <h1>{isLoggedIn ? "Welcome back!" : "Please sign up."}</h1>
)

export default Greeting;