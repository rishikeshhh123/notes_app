let create =document.getElementById('create');
let newDiv=document.createElement('div');
 let tittle=document.createElement('input');
    tittle.type='text';
    tittle.placeholder='title';

     let inputdata =document.createElement('input');  
    inputdata.type='text';
    inputdata.placeholder='enter text'
     
    let add=document.createElement('button');
    add.textContent='Add'

      newDiv.appendChild(tittle)
    newDiv.appendChild(inputdata);
    newDiv.appendChild(add);
   create.appendChild(newDiv);

   let noteContainer =document.createElement('div');
   create.appendChild(noteContainer);

     add.addEventListener("click",(e)=>{
        e.preventDefault();
          fetch('/api/notes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: tittle.value,
      content: inputdata.value
    })
  })
  .then(res => res.json())
  .then(data =>{

  
        let screenNote=document.createElement('div');
         let titlehead=document.createElement('h3');
         titlehead.textContent=tittle.value; 
         let noteText =document.createElement('p');
         noteText.textContent=inputdata.value;

            let deleteItem=document.createElement('button');
    deleteItem.textContent='Delete'
    let update=document.createElement('button');
    update.textContent='Update'
    
    screenNote.appendChild(titlehead);
    screenNote.appendChild(noteText);
    screenNote.appendChild(deleteItem);
    screenNote.appendChild(update);
    noteContainer.appendChild(screenNote)
    tittle.value=''
    inputdata.value=''

    update.addEventListener('click',()=>{
    
         tittle.value=titlehead.textContent
    inputdata.value=noteText.textContent
  screenNote.remove()

    })
      deleteItem.addEventListener('click',()=>{
       screenNote.remove();
        alert('Deleted successfully')
    })
    })

    .catch(err=>console.error(err));
  });
  
   
    
