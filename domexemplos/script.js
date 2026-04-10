
/*verifica a tecla

function soltou(e){
    console.log('Tecla apertada: ' + e.code);
    console.log('Shift? ' + e.shiftKey);
    console.log('Ctrl' + e.ctrlKey);
    console.log('Alt' + e.altKey);
    console.log('--');


}

const input = document.querySelector('input');
input.addEventListener('keyup', soltou);



*/
//add na lista


const input = document.querySelector('input');
const lista = document.querySelector('ul');



function handleKeyup(){
   if(e.key === 'Enter') {
  const newli = document.createElement('li');
  newli.innerHTML = input.value;
  lista.appendChild(newli);
  input.value = '';
   }
}




input.addEventListener('keyup', handleKeyup);