import React from "react";
import { FaCrown } from "react-icons/fa";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientsIist from "./IngredientsIist";
export default function ChifClaude() {
  const [isRespieShown, isSetRespieShown] = React.useState(false);
  const [Ingredients, setIngredients] = React.useState([]);
  const [inputValue, setInputValue] = React.useState(""); // Add state for input

  function respieShown() {
    isSetRespieShown((prevVal) => !prevVal);
  }

  const IngredentsListItem = Ingredients.map((Ingredent, index) => (
    <li key={index}>{Ingredent}</li>
  ));

  // Use onSubmit instead of action
  function handleSubmit(e) {
    e.preventDefault();

    if (inputValue.trim() !== "") {
      setIngredients((prevIngredients) => [...prevIngredients, inputValue]);
      setInputValue(""); // Clear input
    }
  }

  return (
    <div>
      <header>
        <div
          className="ChifClaudeHead"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <FaCrown size={50} color="white" style={{ marginTop: "-20px" }} />
          <h1>Chif Claude</h1>
        </div>
      </header>

      <div
        className="formContainer"
        style={{
          maxHeight: "max-content",
          backgroundColor: "darkgray",
          textAlign: "center",
          padding: "20px 40px",
        }}
      >
        {/* CHANGE: onSubmit instead of action */}
        <form onSubmit={handleSubmit}>
          <input
            style={{ padding: "5px 25px" }}
            type="text"
            name="ingredent"
            value={inputValue} // Controlled input
            onChange={(e) => setInputValue(e.target.value)} // Update state
            placeholder="e.g orange"
          />
          <button
            className="addBtn"
            type="submit" // Add type="submit"
            style={{
              padding: "5px 25px",
              backgroundColor: "black",
              color: "white",
            }}
          >
            + Add Ingredent
          </button>
        </form>
      </div>

      {/* Rest of your JSX remains the same */}
      {Ingredients.length > 0 && (
        <IngredientsIist Ingredients={Ingredients} respieShown={respieShown} />
      )}

      {isRespieShown && <ClaudeRecipe />}
    </div>
  );
}
