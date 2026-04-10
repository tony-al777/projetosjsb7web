

//calcporcentagem

function calcPct(n1,n2){
    let pct=(n2/n1)*100;
    return pct;
}
let x = 40;
let y = 4;
let pct = calcPct(x,y);
console.log ('$(pct)% de $(x) é $(y)');


//calcpreco do imovel



function calcularImovel(metragem, quartos){
    let m2 = 3000
    let preco = 0
    switch(quartos){
        case 1:
            default:
            preco = metragem * m2
            break;
            case 2:
                preco= metragem * (m2*1,2); 
            break;
            case 3:
                preco = metragem *(m2*1.5);
            break;
            
                return preco;
    }
}



let metragem = 133;
let quartos = 3;
let preco = calcularImovel(metragem, quartos);
console.log('A casa custa R$ $(preco');



//funcaodesenha

function validar(usuario,senha){
        if ( usuario === 'marco' && senha ==='007'){
            return true;
        }
        
        else{
            return false;
        }
}

let usuario = 'jorge';
let senha = '890';
let validacao = validar(usuario, senha);
if (validacao){
    console.log('Acesso concedido.');
    } else {
        console.log('Acesso NEGADO!');
    } 


//somaderaiz


function addSquares(a,b){
    function square(x) {
        return x * x;
    } 
    let sqrA = square(a);
let sqrB = square(b);
return sqrA + sqrB;
}

console.log(addSquares(5,9))




//loops

let fruits = ['Maca', 'Uva', 'Banana'];
for(let x in fruits){
    console.log(fruits(x));
}


let n = 1;
while(n <= 100){
    console.log(n);
    n++;
}