function sortTable(n){
    let table=document.getElementById('table');
    console.log(table);

    let row,i,x,y,count=0;
    let switching=true;
    let direction='ascending';

    while(switching){
        switching=false;
        row=table.rows;

        for(i=1;i<row.length-1;i++){
            var Switch=false;

            x=row[i].getElementsByTagName('TD')[n];
            y=row[i+1].getElementsByTagName('TD')[n];
            if(direction=='ascending'){
                if(x.innerHTML.toLowerCase()>y.innerHTML.toLowerCase()){
                    Switch=true;
                    break;
                }
            }
            else if(direction=='descending'){
                if(x.innerHTML.toLowerCase()<y.innerHTML.toLowerCase()){
                    Switch=true;
                    break;
                }
            }
        }
        if(Switch){
            row[i].parentNode.insertBefore(row[i+1],row[i]);
            switching=true;
            count++;
        }
        else {
            if(count==0 && direction=='ascending'){
            direction='descending';
            switching=true;
        }
        }
    }
}