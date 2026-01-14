import "./App.css";
import ChifClaude from "./Chif-Claude";

function App() {
  return (
    <>
      <ChifClaude />
    </>
  );
}

export default App;

const Users = ({ userResource }) => {
  const userData = use(userResource);
  console.log(userData.users);
  return (
    <div>
      <h1>User List</h1>
    </div>
  );
};
