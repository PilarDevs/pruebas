(function(){
 var CLAVE='petalia-animales';
 var inicial=[{id:1,nombre:'luna',especie:'gato',responsable:'ana pérez'},{id:2,nombre:'toby',especie:'perro',responsable:'luis díaz'}];
 var animales;
 try{animales=JSON.parse(localStorage.getItem(CLAVE))}catch(e){animales=null}
 if(!Array.isArray(animales))animales=inicial;

 var $=function(s){return document.querySelector(s)};
 var lista=$('#lista'),vacio=$('#vacio'),contador=$('#contador'),buscar=$('#buscar'),filtro=$('#filtro'),
     form=$('#form-animal'),modalEl=$('#nuevo-animal'),aviso=$('#aviso');

 function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(animales))}catch(e){}}
 function norm(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
 function avisar(t){$('#aviso-texto').textContent=t;bootstrap.Toast.getOrCreateInstance(aviso,{delay:3000}).show()}

 function pintar(nuevoId){
  var q=norm(buscar.value.trim()),f=filtro.value;
  var vistos=animales.filter(function(a){
   return (!f||a.especie===f)&&(!q||norm(a.nombre+' '+a.responsable).indexOf(q)>-1);
  });
  lista.textContent='';
  vistos.forEach(function(a){
   var tr=document.createElement('tr');
   if(a.id===nuevoId)tr.className='fila-nueva';
   [a.nombre,a.especie,a.responsable].forEach(function(t,i){
    var td=document.createElement('td');
    if(i===1){var s=document.createElement('span');s.className='etiqueta';s.textContent=t;td.appendChild(s)}
    else td.textContent=t;
    tr.appendChild(td);
   });
   var acc=document.createElement('td');acc.className='text-end';
   var b=document.createElement('button');b.type='button';b.className='btn btn-sm btn-quitar';
   b.textContent='quitar';b.setAttribute('aria-label','quitar a '+a.nombre);
   b.addEventListener('click',function(){
    animales=animales.filter(function(x){return x.id!==a.id});
    guardar();pintar();avisar(a.nombre+' se quitó del registro.');
   });
   acc.appendChild(b);tr.appendChild(acc);lista.appendChild(tr);
  });
  vacio.hidden=vistos.length>0;
  contador.textContent=vistos.length===animales.length
   ? animales.length+(animales.length===1?' animal registrado':' animales registrados')
   : 'mostrando '+vistos.length+' de '+animales.length;
 }

 form.addEventListener('submit',function(e){
  e.preventDefault();
  var campos=[$('#animal'),$('#especie'),$('#responsable')],ok=true;
  campos.forEach(function(c){
   var v=c.value.trim()!=='';c.classList.toggle('is-invalid',!v);if(!v)ok=false;
  });
  if(!ok){campos.filter(function(c){return c.classList.contains('is-invalid')})[0].focus();return}
  var id=Date.now();
  animales.push({id:id,nombre:campos[0].value.trim(),especie:campos[1].value,responsable:campos[2].value.trim()});
  guardar();buscar.value='';filtro.value='';pintar(id);
  bootstrap.Modal.getInstance(modalEl).hide();
  avisar(campos[0].value.trim()+' se agregó al registro.');
 });
 modalEl.addEventListener('hidden.bs.modal',function(){
  form.reset();form.querySelectorAll('.is-invalid').forEach(function(c){c.classList.remove('is-invalid')});
 });
 modalEl.addEventListener('shown.bs.modal',function(){$('#animal').focus()});
 buscar.addEventListener('input',function(){pintar()});
 filtro.addEventListener('change',function(){pintar()});
 pintar();
})();
