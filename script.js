let natija = document.getElementById('natija')
let tugadi =false
let amallar = ['-','+','*','/']
function Hisobla(qiymat){
    if(amallar.includes(qiymat)){
        natija.value +=qiymat
        tugadi=false
    }
    else{
        if(tugadi){
            natija.value=""
            tugadi=false
        }
        natija.value += qiymat
        tugadi=false
    }

}
function Bitta(){
    natija.value=natija.value.slice(0,-1)
    tugadi=false
}
function Clear(){
    natija.value=""
    tugadi=false
}
function Javob(){
    try{
        natija.value=eval(natija.value)
        tugadi=true
    }
    catch(error){
        natija.value= "Xatolik"
        tugadi=true

    }
}