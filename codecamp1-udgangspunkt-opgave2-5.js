let fs = require('fs');

function csvToObjects(file) {
    let data = fs.readFileSync(file, 'utf8');
    let lines = data.split('\n');
    let rows = lines.map((line) => line.split(','));
    rows.shift();
    let crimes = [];
    for (let row of rows) {
        let crime = {
            date: row[0], time: row[1], code: row[2], location: row[3], desc: row[4], inOut: row[5],
            weapon: row[6], post: row[7], district: row[8], neighborhood: row[9], lat: row[10], long: row[11],
            premise: row[12], totalIncidents: row[13]
        };
        crimes.push(crime);
    }
    return crimes;
}
function cDate(date) {
    let newDate = date.split("/");//Spliter ved /
    if(newDate[0] < 10){
        newDate[0] = 0+newDate[0]
    }
    if(newDate[1] < 10){
        newDate[1] = 0+newDate[1]
    }//Laver 2 if statements, der checker om poistion i new date er under 10, hvis ja sættes der et 0 foran så vi altid skal inputte 6 ciffer i CLI
    return date[2] + date[0] + date[1]//Returnere en omstrukturet dato så den hedder yy/mm/dd istedet for mm/dd/yy
}

function opg2(file, neighborhood, startDate, slutDate) {
    let crimes = csvToObjects(file);//laver variablen crimes som henter file fra funktionen csvToObjects, som vi omformattere csv filen til et objekt vi kan arbejde med
    let count = 0;//sætter count til 0
    for (let crime of crimes) {//Der laves en for of lykke der gennemgår crimes
        if (crime.neighborhood === neighborhood && startDate <= cDate(crime.date) && slutDate >= cDate(crime.date)){//der laves en if statement der checker om neighborhood er det specifike neighborhood, og om den er inde for de to givet datoer som er blevet behandlet i cDate
            count++;//Ligger ind til count
        }
    }
return count//returner count
}


function opg3(file, neighborhood, startDate, slutDate) {
    let crimes = csvToObjects(file);//samme som opg2
    let count = 0;//samme som opg2
    for(let crime of crimes) {//samme som opg2
        if (crime.neighborhood === neighborhood && crime.desc === "BURGLARY" && startDate <= cDate(crime.date) && slutDate >= cDate(crime.date) && crime.date.endsWith("16")){//der laves en if statement som checker om neighborhood er vores neighborhood og crime er BURGLARY samt at det er sket inden for de givende datoere
                    count++;//samme som opg2
                }
            }

    return count;//samme som opg2
}

function opg4(file,io, startDate, slutDate) {
    let crimes = csvToObjects(file);//samme som opg2
    let iomap = new Map()//der laves et nyt map
    for (let crime of crimes) {//samme som opg2
        let time = crime.time.split(":")[0]//Der laves en variable time som splitter crime.time ved ":"og skal kun gemme posision 0
        if (crime.inOut === io && startDate <= cDate(crime.date) && slutDate >= cDate(crime.date) && time >= 8 && time < 18){//Der laves en if sætning som checker om det er sket I eller O, om den er sket inden for tidsrummet 8 - 18 samt om det er sket inde for datoerne som er givet
            if(iomap.has(crime.neighborhood)){//der bliver spurgt om mappet har et given neighborhood
                let value = iomap.get(crime.neighborhood)
                value++;
                iomap.set(crime.neighborhood,value)
                //Hvis den har skal den redifinere værdien af keyen, og giver den ny værdi og sætter den tilbage ind i mappet
            }else{
                iomap.set(crime.neighborhood, 1)//Hvis den ikke har skal den oprette det i mappet
            }
        }
    }
    let entries = Array.from(iomap.entries());//Herefter skal den sorte fra laveste til højeste med både keys og values, ved brug af compare functionen
    entries.sort(function(a, b) {
        return a[1] - b[1];
    });
    return entries.slice(0, 10)//Tilsidst returneres slices fra 0 - 10 som så er de 10 sikkereste neighborhoods
}

function opg5(file, district, startDate, slutDate){
    let crimes = csvToObjects(file)//samme som opg2
    let myMap = new Map()//samme som opg4
    for(let crime of crimes){//samme som opg2
        let date = crime.date.split("/")[2]//der laves en variable date, som er crime.date splittet ved "/", derefter gemmes position 2 i variablen
        if(crime.district === district && startDate <= cDate(crime.date) && slutDate >= cDate(crime.date)){//Der laves en if statement som checker at districtet er det samme og om det er sket inden for givende datoer
            if(myMap.has(date)){//samme som i opg 4
                let value = myMap.get(date)
                value++;
                myMap.set(date,value)
            }else{
                myMap.set(date, 1)
            }
        }
    }
    return myMap//Der returners et map
}

function extra1(file, neighborhood, startDate, slutDate) {
    let crimes = csvToObjects(file)//samme som opg2
    let myMap = new Map()//samme som opg4
    for (let crime of crimes) {//samme som opg2
        if (startDate <= cDate(crime.date) && slutDate >= cDate(crime.date) && crime.neighborhood === neighborhood) {//Der laves en if statement som checker om vores neighborhood er det rigtige neighborhood, derefter checkkes der om det er sket inden for givende datoer
            if (myMap.has(crime.desc)) {//samme som i opg4
                let value = myMap.get(crime.desc)
                value++;
                myMap.set(crime.desc, value)
            } else {
                myMap.set(crime.desc, 1)
            }
        }
    }
    return myMap//samme som i opg4
}


let filename = "baltimore-crime.csv";//filename sættes til csv filen
if(process.argv[2] === "opg2"){
    console.log(opg2(filename, process.argv[3], process.argv[4], process.argv[5]))
}else if(process.argv[2] === "opg3"){
    console.log(opg3(filename, process.argv[3], process.argv[4], process.argv[5]))
}else if(process.argv[2] === "opg4"){
    console.log(opg4(filename, process.argv[3], process.argv[4], process.argv[5]))
}else if(process.argv[2] === "opg5"){
    console.log(opg5(filename, process.argv[3], process.argv[4], process.argv[5]))
}else if(process.argv[2] === "extra1") {
    console.log(extra1(filename, process.argv[3], process.argv[4], process.argv[5]))
}//Der laves en if statement som checker om cores 3rd(taget ud fra hvis vi tæller det som 1,2,3 hvorimod i koden vil det tælles som 0,1,2) plads i terminalen er = navnet på den funktion vi gerne vil køre, når den har fundet den rigtige funktion bliver der logget, 4,5,6 plads i terminalen som henholdsvis er neighborhood, startDate, slutDate etc.