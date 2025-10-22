
/*import React from 'react';
import Bienvenue from './components/Bienvenue';
import './App.css';*/
/*EXERCICE 1 
export default function App() {
  return (
    <div className="App">
      <h1>Mon Application React</h1>
      <Bienvenue nom="rayen" />
    </div>
  );
}*/


/*EXERCICE 2
import { useState } from "react";
export default function Compteur(){
  const [nombre , setNombre] = useState(0);
  return(
    <div>
      <h2>Compteur : {nombre}</h2>
      <button onClick={() => setNombre(nombre + 1)}>+</button>
      <button onClick={() =>setNombre(nombre - 1)}>-</button>
    </div>
  );
}*/

/*EXERCICE 3   
import { useState } from 'react';
export default function Formulaire(){
  const [nom, setNom] = useState("");
  function direBonjour(){
    alert("Bonjour, "+nom);
  }
  return(
    <div>
      <input type='text' placeholder='Entrer votre nom' value={nom} onChange={(e) => setNom(e.target.value)}/>
      <button onClick={direBonjour}>Dire bonjour</button>
    </div>
  );

}*/

/* EXERCICE 4
import { useState } from 'react';
export default function ListeCourses(){
  const [liste, setListe] = useState([]);
  const [article, setArticle] = useState("");
  function ajouter(){
    setListe([...liste, article]);
    setArticle("");
  }
  return (
    <div>
      <h2>Ma liste</h2>
      <input type='text' value={article} onChange={(e) => setArticle(e.target.value)}/>
      <button onClick={ajouter}>Ajouter</button>
      <ul>{liste.map((a,i) =>(
        <li key={i}>{a}</li>
      ))}
      </ul>
    </div>

  );

}*/









import React, { useState } from 'react';  
import './App.css';  
function TodoApp() {  
// Déclare un tableau d'état `todos` pour stocker les tâches  
const [todos, setTodos] = useState([]);  
const [task, setTask] = useState("");  
// Variable pour saisir la tâche  
// Fonction pour ajouter une tâche  
const addTask = () => { if (task.trim() !== "") {  
setTodos([...todos, { id: Date.now(), text: task, completed: false }]); setTask(""); // Réinitialiser le champ de saisie  
}  
};  
// Fonction pour marquer une tâche comme complétée  
const toggleCompletion = (id) => {  
setTodos(todos.map(todo => todo.id === id ?  
{ ...todo, completed: !todo.completed } : todo )); };  
// Fonction pour supprimer une tâche  
const deleteTask = (id) => {  
setTodos(todos.filter(todo => todo.id !== id));  
};  
return (  
<div className="todo-app"> 
<h1>Todo List</h1> 
<input type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Ajouter une tâche" /> 
<button onClick={addTask}>Ajouter</button> 
<ul> 
{todos.map(todo => (  
<li key={todo.id} className={todo.completed ? 'completed' : ''}>
<span onClick={() => toggleCompletion(todo.id)}>{todo.text}</span> <button onClick={() => deleteTask(todo.id)}>Supprimer</button> 
</li> ))} 
</ul> 
</div> 
); 
}  
function App() {  
return ( <div className="App"> <TodoApp /> </div> );  
}  
export default App;