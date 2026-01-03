import React, { useState } from 'react';
import './App.css';

const foodData = [
  { nom: "Pomme", calories: 52, proteines: 0.3, glucides: 14, lipides: 0.2, prix: 2 },
  { nom: "Banane", calories: 89, proteines: 1.1, glucides: 23, lipides: 0.3, prix: 2 },
  { nom: "Poulet grillé", calories: 165, proteines: 31, glucides: 0, lipides: 3.6, prix: 100 },
  // Ajoutez d'autres aliments
];

const Ex1f = () => {
  const [dailyStats, setDailyStats] = useState({
    calories: 0,
    proteins: 0,
    carbs: 0,
    fat: 0,
  });

  const [meals, setMeals] = useState([]);

  const handleAddToStats = (food) => {
    console.log('before state update');
    const { calories, proteines, glucides, lipides, prix } = food;
  
    // Check if the meal already exists in the meals array
    const existingMealIndex = meals.findIndex((meal) => meal.food.nom === food.nom);
  
    if (existingMealIndex !== -1) {
      // If the meal exists, increment the quantity
      setMeals((prevMeals) => {
        const updatedMeals = [...prevMeals];
  
        updatedMeals[existingMealIndex] = {
          ...updatedMeals[existingMealIndex],
          quantity: updatedMeals[existingMealIndex].quantity + 1,
        };
        return updatedMeals;
      });
    } else {
      // If the meal doesn't exist, add a new entry with quantity 1
      setMeals((prevMeals) => [...prevMeals, { food, quantity: 1 }]);
    }
  
    // Update dailyStats by adding the values of the new meal
    setDailyStats((prevStats) => ({
      calories: prevStats.calories + calories,
      proteins: prevStats.proteins + proteines,
      carbs: prevStats.carbs + glucides,
      fat: prevStats.fat + lipides,
    }));
  };
  

  return (
    <div className='container'>
    <div>
      <h1>Calculateur de Statistiques Nutritionnelles</h1>
      {foodData.map((food, index) => (
        <div key={index} className="food-item">
          <h3>{food.nom}</h3>
          <p>Calories: {food.calories}</p>
          <p>Protéines: {food.proteines}</p>
          <p>Glucides: {food.glucides}</p>
          <p>Lipides: {food.lipides}</p>
          <p>Prix: {food.prix} $</p>
          <button onClick={() => handleAddToStats(food)}>Ajouter aux statistiques</button>
        </div>
      ))}
      <h2>Statistiques Journalières</h2>
      <p>Calories: {dailyStats.calories.toFixed(2)}</p>
      <p>Protéines: {dailyStats.proteins.toFixed(2)}</p>
      <p>Glucides: {dailyStats.carbs.toFixed(2)}</p>
      <p>Lipides: {dailyStats.fat.toFixed(2)}</p>
      <h2>Repas</h2>
      {meals.map((meal, index) => (
        <div key={index}>
          <p>{meal.food.nom} - Quantité: {meal.quantity}</p>
        </div>
      ))}
    </div>
    </div>
  );
};

export default Ex1f;