import React from "react";

export default function IngredientsList({ Ingredients, respieShown }) {
  // Create the list items from the Ingredients prop
  const IngredientsListItem = Ingredients.map((ingredient, index) => (
    <li key={index}>{ingredient}</li>
  ));

  return (
    <div>
      <section className="recipeSection">
        <h2 style={{ marginLeft: "30px", fontSize: "50px" }}>
          Ingredients on hand :
        </h2>
        <ul
          style={{
            color: "white",
            display: "block",
            padding: "10px",
            marginLeft: "20px",
          }}
        >
          {IngredientsListItem}
        </ul>
        {Ingredients.length > 2 && (
          <div
            className="recipeContainer"
            style={{
              backgroundColor: "darkblue",
              height: "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            <div className="recipeox">
              <h3>Ready for a Recipe?</h3>
              <p>Generate A Recipe from your list of ingredients</p>
            </div>
            <div className="getRecipe">
              <button style={{ marginTop: "40px" }} onClick={respieShown}>
                Get Recipe
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
