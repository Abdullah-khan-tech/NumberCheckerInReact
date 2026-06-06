import NumberChecker from "./NumberChecker"

function App(){
     function checker(){
      let number=parseInt(prompt("enter a number"))
        if(number>0){
      alert("you number is positive")
     }
     else if(number<0){
      alert("your number is negative")
     }
     else{
      alert("invalid number")
     }
     }
   
  return(
    <div>
     <NumberChecker handleClick={checker}  />
    </div>
  )
}
export default App;