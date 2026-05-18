import { useState } from "react";
import Greeting from "./components/Greeting";
import Button from './components/Button';

const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div>
            <Greeting isLoggedIn={isLoggedIn} />

            {isLoggedIn ? (
                <Button onClick={() => setIsLoggedIn(false)} label="Logout" />
            ) : (
                <Button onClick={() => setIsLoggedIn(true)} label="Login" />
            )}
        </div>
    );
};

export default App;