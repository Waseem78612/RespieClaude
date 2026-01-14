import React from "react";
import { FaCrown } from "react-icons/fa";
export default function ChifClaude() {
  const [Ingredients, setIngredents] = React.useState([]);
  const IngredentsListItem = Ingredients.map((Ingredent) => (
    <li key={Ingredent}>{Ingredent}</li>
  ));
  function addIngredient(formData) {
    
    const newIngredient = formData.get("ingredent");
    setIngredents((prevIngredients) => [...prevIngredients, newIngredient]);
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
        <form action={addIngredient}>
          <input
            style={{
              padding: "5px 25px",
            }}
            type="text"
            name="ingredent"
            id=""
            placeholder="e.g orange"
          />
          <button
            className="addBtn"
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
      
      {Ingredients.length>0&&<section className="recipeSection">
      <h2 style={{ marginLeft: "30px", fontSize: "50px" }}>
        Ingredients on hand :
      </h2>
      <ul style={{
      color: "white",
      display: "block",
      padding: "10px",
      marginLeft:'20px'
    }}>
      {IngredentsListItem}
    </ul>
    {Ingredients.length>2&&<div
        className="recipeContainer"
        style={{ backgroundColor: "darkblue", height: "200px",display:'flex',alignItems:'center',justifyContent:'center',gap:'20px' }}
      >
        <div className="recipeox">
          <h3>Ready for a Recipy?</h3>
          <p>Generate A Recipe from your list of ingredients</p>
        </div>
        <div className="getRecipe">
          <button style={{marginTop:'40px'}}>Get Recipe</button>
        </div>
      </div>}
      </section>}
    </div>
  );
}
