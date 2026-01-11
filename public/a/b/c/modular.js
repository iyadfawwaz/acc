
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
  import { getDatabase, ref, set ,push,onValue,get,child,runTransaction,increment,update} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";
  
  import moment from 'https://cdn.jsdelivr.net/npm/moment@2.29.4/+esm';
  
  const companyx = "ySDqBLEsP4fEorxCVlXfdeMzqs53/";

  //const company = localStorage.getItem("companyid")+"/";
   const company ="company12345/";
  const firebaseConfigx = {
  apiKey: "AIzaSyC0esGNBo2_2w4JucRans9zBZulhgTAbb0",
  authDomain: "sy-iyad.firebaseapp.com",
  databaseURL: "https://sy-iyad-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "sy-iyad",
  storageBucket: "sy-iyad.firebasestorage.app",
  messagingSenderId: "873740808897",
  appId: "1:873740808897:web:f1c636369a510256e41a40",
  measurementId: "G-7VLX9WHL3H"
};

const app = initializeApp(firebaseConfigx);
const db = getDatabase(app);
const databaseReference = ref(db,companyx);
const databaseReferencex = ref(db,companyx);

  let senderx = document.getElementById("output");
  let receiverx = document.getElementById("input");
  let cursenderx = document.getElementById("currencyfrom");
  let curreceiverx = document.getElementById("currencyto");
  var countsenderx = document.getElementById("accfrom");
  var countreceiverx = document.getElementById("accto");
 var profitsenderx = document.getElementById("taxfrom");
  var profitreceiverx = document.getElementById("taxto");
  var customerx = document.getElementById("benif");
  var printSelect = document.getElementById("select4");
  var printcurrency = document.getElementById("currency");

export function loadusers(selectItem){

get(child(databaseReferencex,"users")).then((snapshotx)=>{


  snapshotx.forEach((childSnapshot)=>{

    var userinfo = childSnapshot.val();
    var username = childSnapshot.key;
     
        var senderoption = document.createElement("option");
        //var receiveroption = document.createElement("option");
        //  
        senderoption.style.cursor = "none !important";
        senderoption.text = username;
        senderoption.textContent = username;
        senderoption.value = userinfo.uid;
       // receiveroption.style.cursor = "none !important";
       // receiveroption.text = username;
       // receiveroption.textContent = username;
      //  receiveroption.value = userinfo.uid;
        selectItem.appendChild(senderoption);
       // receiverx.appendChild(receiveroption);
        $(selectItem).trigger("chosen:updated");
       // $('#input').trigger("chosen:updated");
  });

});
}
export var curs= new Map();
export var cursrate = [];

export async function loadCurrencies(selectItem){


 
  await get(child(databaseReferencex,"currencies")).then((snapshotx)=>{
    

    snapshotx.forEach((childSnapshot)=>{
      var currencyinfo = childSnapshot.val();
      var currencyname = childSnapshot.key; 
      var currencyCode = currencyinfo.code;

        var currencyfromoption = document.createElement("option");
        //var currencytooption = document.createElement("option");
        //  
       // currencytooption.style.cursor = "none !important";

        currencyfromoption.style.cursor = "none !important";
        currencyfromoption.text = currencyname;
        currencyfromoption.textContent = currencyname;
        currencyfromoption.value = currencyinfo.code;
        selectItem.appendChild(currencyfromoption);
        //currencytooption.text = currencyname;
       // currencytooption.textContent = currencyname;
       // currencytooption.value = currencyinfo.code;
       // curreceiverx.appendChild(currencytooption);
        $(selectItem).trigger("chosen:updated");
        //$('#currencyfrom').trigger("chosen:updated");
       // if(currencyCode === "USD"){
          curs.set(currencyname,currencyinfo);
          localStorage.setItem(currencyCode,currencyinfo.rate);
          cursrate[currencyCode]=currencyinfo;
       // }
       
        
  });
 
  //return snapshotx;
  //curs.push(snapshotx);
 
});
//loadCurrencies();

//return Promise.resolve(curs);
//return curs;
}
export function logg(){
 
alert(curs.get("دولار أمريكي").rate);
}
export function ss(){
  alert("ss");
}


export function toggleStar() {

     let sender = senderx[senderx.selectedIndex].text;
  let receiver = receiverx[receiverx.selectedIndex].text;
  let cursender = cursenderx[cursenderx.selectedIndex].text;
  let curreceiver = curreceiverx[curreceiverx.selectedIndex].text;
  var countsender = Number(countsenderx.value);
  var countreceiver = Number(countreceiverx.value);
 var profitsender = Number(profitsenderx.value);
  var profitreceiver = Number(profitreceiverx.value);
  var customer = customerx.value;
  var key =  Date.now().toString();
  var date = moment().format('DD-MM-YYYY');

    const updates = {};




    if (document.forms["frm"]["output"].selectedIndex == 0) {
       swal("خطأ", "الرجاء اختيار   المركز المرسل"+" انتبه يا   ادمن", "warning");

		
        return false;
    }
    
    if (document.forms["frm"]["input"].selectedIndex == 0) {
       swal("خطأ", "الرجاء اختيار   المركز المستقبل"+" انتبه يا  ادمن ", "warning");

		
        return false;
    }
	  
          
            if (document.forms["frm"]["output"].value == document.forms["frm"]["input"].value && document.forms["frm"]["currencyfrom"].value == document.forms["frm"]["currencyto"].value ) {
       swal("خطأ", "الرجاء اختيار     مركزين مختلفين "+" انتبه يا  ادمن ", "warning");

		
        return false;
    }
          
          
     if (document.forms["frm"]["currencyfrom"].value == '') {
       swal("خطأ", "الرجاء اختيار العملة الأولى"+" انتبه يا  ادمن ", "warning");

		
        return false;
    }
    
     if (document.forms["frm"]["currencyto"].selectedIndex.value == '') {
        swal("خطأ", "الرجاء اختيار العملة الثانية"+" انتبه يا  ادمن ", "warning");
        return false;
    }
    
     if (document.forms["frm"]["accfrom"].value <= 0) {
        swal("خطأ", "الرجاء ادخال   مبلغ لنا بشكل صحيح"+" انتبه يا  ادمن ", "warning");
        return false;
    }
    
     if (document.forms["frm"]["accto"].value <= 0) {
        swal("خطأ", "الرجاء ادخال   مبلغ علينا بشكل صحيح"+" انتبه يا   ادمن", "warning");
        return false;
    }
     if (document.forms["frm"]["cut"].value <= 0) {
         swal("خطأ", "حدث خطأ حاول مرة أخرى "+" انتبه يا  ادمن ", "warning");
        return false;
    }
     
        if (document.getElementById("currencyto").value == document.getElementById("currencyfrom").value && document.getElementById("cut").value!=1) {
        swal("خطأ", "الرجاء     التأكد من سعر القص"+" انتبه يا  ادمن ", "warning");
        return false;
    }
     
                 document.forms["frm"]["save"].disabled = true;
                                       
                                    
                          
  
  //updates[`users/${sender[sender.selectedIndex].text}/accounts/${code}`] = true;
  //updates[`posts/${key}/starCount`] = increment(1);
  //updates[`user-posts/${key}/stars/${uid}`] = true;
  //updates[`user-posts/${key}/starCount`] = increment(countreceiver.value);
  //update(databaseReference, updates);
  console.log("star added");
  //update(databaseReference, updates);


      var cutcentersender = " مركز قطع "+cursender;
      var cutcenterreceiver = " مركز قطع "+curreceiver;

      const dollar = "دولار أمريكي";
      const frog = "فروق صرف إيجابية";
      /*
     // var date = new Date().toLocaleDateString('en-GB');
     // var key =  Date.now();
    //  console.log(post);
      //var equaldollar = Number(countreceiver)/Number(post.currencies[curreceiver[curreceiver.selectedIndex].text].rate);

      //console.log([curreceiver[curreceiver.selectedIndex].text,cursender[cursender.selectedIndex].text]);
      */
      const sendertrans = {
         checked: false,
            count: countsender,
            customer: customer,
            date: date,
            ex: cursender,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: profitreceiver,
            sender: sender,
            sprofit: profitsender,
            sumAll: Number(countsender+profitsender)
      }
     
      const receivertrans = {
         checked: false,
            count: countreceiver,
            customer: customer,
            date: date,
            ex: curreceiver,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: profitreceiver,
            sender: sender,
            sprofit: profitsender,
            sumAll: -Number(countreceiver+profitreceiver)
      }

      // if cur2 == dollar

      const cutcentersendertrans1 = {
         checked: false,
            count: countsender,
            customer: customer,
            date: date,
            ex: cursender,
            key: key,
            notice: "",
            reciever: cutcentersender,
            rprofit: 0,
            sender: sender,
            sprofit: 0,
            sumAll: -Number(countsender)
      }

      const cutcentersendertrans2 = {
         checked: false,
            count: Number(countreceiver),
            customer: customer,
            date: date,
            ex: curreceiver,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll:  Number(countreceiver)
      }

      const cutcenterreceivertrans1 = {
         checked: false,
            count:  Number(countreceiver/curs.get(curreceiver).rate),
            customer: customer,
            date: date,
            ex: cursender,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll: -Number(countreceiver/curs.get(curreceiver).rate)
      }

      const cutcenterreceivertrans2 = {
         checked: false,
            count: Number(countreceiver),
            customer: customer,
            date: date,
            ex: curreceiver,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll:  Number(countreceiver)
      }

      // a,b 
      // if cur1 == dollar
      const centraltrans = {
         checked: false,
            count: Number(countsender-(countreceiver/curs.get(curreceiver).rate)),
            customer: customer,
            date: date,
            ex: cursender,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll:  -Number(countsender-(countreceiver/curs.get(curreceiver).rate))
      }


      const cutcenterreceivertrans3 = {
         checked: false,
            count: Number(countreceiver),
            customer: customer,
            date: date,
            ex: curreceiver,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll:  Number(countreceiver)
      }
      const centraltrans1 = {
         checked: false,
            count: Number(countreceiver/curs.get(curreceiver).rate),
            customer: customer,
            date: date,
            ex: dollar,
            key: key,
            notice: "",
            reciever: cutcentersender,
            rprofit: 0,
            sender: sender,
            sprofit: 0,
            sumAll:  -Number( countreceiver/curs.get(curreceiver).rate)
      }
      const centraltrans2 = {
         checked: false,
            count: Number(countreceiver/curs.get(curreceiver).rate),
            customer: customer,
            date: date,
            ex: dollar,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll:  Number( countreceiver/curs.get(curreceiver).rate)
      }

      const cutcentersendertrans3 = {
         checked: false,
            count: Number(countsender),
            customer: customer,
            date: date,
            ex: curreceiver,
            key: key,
            notice: "",
            reciever: receiver,
            rprofit: 0,
            sender: cutcenterreceiver,
            sprofit: 0,
            sumAll:  -Number( countsender)
      }

      
      
      
      if(cursender!=curreceiver && cursender!=dollar && curreceiver!=dollar){


         updates[sender+"/accounts/"+date+"/"+key] = sendertrans;
        updates[receiver+"/accounts/"+date+"/"+key] = receivertrans;
        
        updates[cutcentersender+"/accounts/"+date+"/"+key] = centraltrans1;
        updates[cutcentersender+"/accounts/"+date+"/"+Date.now().toString()] = cutcentersendertrans3;

        updates[cutcenterreceiver+"/accounts/"+date+"/"+key] = centraltrans2;
        updates[cutcenterreceiver+"/accounts/"+date+"/"+Date.now().toString()] = cutcenterreceivertrans3;
        
        updates[ sender+"/account/"+cursender+"/count"] = increment(Number(countsender+profitsender));
        updates[receiver+"/account/"+receiver+"/count"] = increment(-Number(countreceiver+profitreceiver));

        updates[cutcentersender+"/account/"+dollar+"/count"] = increment(-Number(countreceiver/curs.get(curreceiver).rate));
        updates[cutcentersender+"/account/"+cursender+"/count"] = increment(Number(countsender));
        
        updates[cutcenterreceiver+"/account/"+dollar+"/count"] = increment(Number(countreceiver/curs.get(curreceiver).rate));
        updates[cutcenterreceiver+"/account/"+curreceiver+"/count"] = increment(-Number(countreceiver));
        

        update(child(databaseReference,"users"), updates);

         document.forms["frm"]["save"].disabled = false;
                                        swal("تم انشاء القيد بنجاح","شكرا لك يا اياد "+"🌹🌹🌹🌹", {
                                            button: false,
                                            closeOnClickOutside: false,
                                            icon: "success",
                                            timer: 3000
                                        });

      }

      if(cursender==curreceiver){
        
        updates[sender+"/accounts/"+date+"/"+key] = sendertrans;
        updates[receiver+"/accounts/"+date+"/"+key] = receivertrans;
        
        updates[sender+"/account/"+cursender+"/count"] = increment(Number(countsender+profitsender));
        updates[receiver+"/account/"+curreceiver+"/count"] = increment(-Number(countreceiver+profitreceiver));

        update(child(databaseReference,"users"), updates);

         document.forms["frm"]["save"].disabled = false;
                                        swal("تم انشاء القيد بنجاح","شكرا لك يا اياد "+"🌹🌹🌹🌹", {
                                            button: false,
                                            closeOnClickOutside: false,
                                            icon: "success",
                                            timer: 3000
                                        });
        }else{
          if(cursender==dollar){

        updates[sender+"/accounts/"+date+"/"+key] = sendertrans;
        updates[receiver+"/accounts/"+date+"/"+key] = receivertrans;
        
        updates[cutcenterreceiver+"/accounts/"+date+"/"+key] = cutcenterreceivertrans1;
        updates[cutcenterreceiver+"/accounts/"+date+"/"+Date.now().toString()] = cutcenterreceivertrans2;
        
        updates[frog+"/accounts/"+date+"/"+key] = centraltrans;

        updates[sender+"/account/"+cursender+"/count"] = increment(Number(countsender+profitsender));
        updates[receiver+"/account/"+curreceiver+"/count"] = increment(-Number(countreceiver+profitreceiver));
        
        updates[cutcenterreceiver+"/account/"+cursender+"/count"] = increment(-Number(countreceiver/curs.get(curreceiver).rate));
        updates[cutcenterreceiver+"/account/"+curreceiver+"/count"] = increment(Number(countreceiver));
        
        updates[frog+"/account/"+cursender+"/count"] = increment(-Number(countsender-(countreceiver/curs.get(curreceiver).rate)));

        update(child(databaseReference,"users"), updates);

         document.forms["frm"]["save"].disabled = false;
                                        swal("تم انشاء القيد بنجاح","شكرا لك يا اياد "+"🌹🌹🌹🌹", {
                                            button: false,
                                            closeOnClickOutside: false,
                                            icon: "success",
                                            timer: 3000
                                        });

          }
          if(curreceiver==dollar){

        updates[sender+"/accounts/"+date+"/"+key] = sendertrans;
        updates[receiver+"/accounts/"+date+"/"+key] = receivertrans;
        updates[cutcentersender+"/accounts/"+date+"/"+key] = cutcentersendertrans1;
        updates[cutcentersender+"/accounts/"+date+"/"+Date.now().toString()] = cutcentersendertrans2;
       
        updates[sender+"/account/"+cursender+"/count"] = increment(Number(countsender+profitsender));
        updates[receiver+"/account/"+curreceiver+"/count"] = increment(-Number(countreceiver+profitreceiver));
         updates[cutcentersender+"/account/"+cursender+"/count"] = increment(-Number(countsender+profitsender));
        updates[cutcentersender+"/account/"+curreceiver+"/count"] = increment(Number(countreceiver+profitreceiver));

        update(child(databaseReference,"users"), updates);

         document.forms["frm"]["save"].disabled = false;
                                        swal("تم انشاء القيد بنجاح","شكرا لك يا اياد "+"🌹🌹🌹🌹", {
                                            button: false,
                                            closeOnClickOutside: false,
                                            icon: "success",
                                            timer: 3000
                                        });
          }

        }
    
  document.getElementById("frm").reset();    

  senderx.selectedIndex=0;
  receiverx.selectedIndex=0;
  cursenderx.selectedIndex=0;
  curreceiverx.selectedIndex=0;
  $('#output').trigger("chosen:updated");
  $('#input').trigger("chosen:updated");
  $('#currencyfrom').trigger("chosen:updated");
  $('#currencyto').trigger("chosen:updated");
  

    }

    async function doprint(table){

      var userx = document.getElementById("select4");
      var currencyx = document.getElementById("currency");
      var labelx = document.getElementById("labelx");
      var user = userx[userx.selectedIndex].text;
      for(var i = document.getElementById("example").rows.length; i > 3;i--)
 {
   document.getElementById("example").deleteRow(i -1);
  }
      //document.getElementById("example").delete_all_rows();
      //var x=0;
      await get(child(databaseReference,"users/"+user+"/accounts/")).then((dates)=>{

        
        console.log(dates.val());
        dates.forEach((keys)=>{
          
          var x=1;
         keys.forEach((progx)=>{
           var prog = progx.val();
           var from = document.getElementById("date2").value;
            var to = document.getElementById("date3").value;

            var between1 = Date.parse(from);

            var between2 = Date.parse(to);
          
          if(prog.ex==currencyx[currencyx.selectedIndex].text){
            if(prog.key >= between1 && prog.key <= between2){
          var trx = document.createElement("tr");
          trx.className="even";
            
           
            var date =  new Date(Number(prog.key)).toISOString();//,"dd-MM-yyyy");
            var tdid = document.createElement("td");
            var tddate = document.createElement("td");
            var tdtype = document.createElement("td");
            var tdkey = document.createElement("td");
            var tduser = document.createElement("td");
            var tdcustomer = document.createElement("td");
             var tdforus = document.createElement("td");
            var tdonus = document.createElement("td");
            var tdtotal = document.createElement("td");
            var tdcheck = document.createElement("td");
            tdid.className = "sorting_1";
             tddate.className = "btnedit";
              tdkey.className = "no-print";
               tdforus.style.color = "blue";
                tdcustomer.style.width = "60%";
                 tdonus.style.color = "red";
                 tdcheck.className="no-print";

             tdid.innerText= x.toString();
              tddate.innerText=date;
              tdtype.innerText="rc"
               tdkey.innerText=prog.key;
                tduser.innerText=prog.reciever;
                 tdcustomer.innerText=prog.customer;
                 var sumAll = prog.sumAll;
                 if(Number(sumAll>=0)){
                  tdforus.innerText=sumAll;
                  tdonus.innerText="";
                 }else{
                   tdforus.innerText="";
                  tdonus.innerText=sumAll;

                 }
                 tdtotal.innerText="";
                 var inpu = document.createElement("input");
                 inpu.setAttribute("type","checkbox");
                 if(prog.isChecked){
                  inpu.isChecked;
                 }
                 tdcheck.appendChild(inpu);
                  
           
           
                 trx.appendChild(tdid);
               trx.appendChild(tddate);
               trx.appendChild(tdtype);
                trx.appendChild(tdkey);
                trx.appendChild(tduser);
                 trx.appendChild(tdcustomer);
                trx.appendChild(tdforus);
                trx.appendChild(tdonus);
                trx.appendChild(tdtotal);
                trx.appendChild(tdcheck);
                table.appendChild(trx);
                console.log(x++);
                console.log(between1);
               
             //   x++;
                }
              }
          });

          x++;
          //table.appendChild(trx);
        
        });
      });

      labelx.textContent=userx[userx.selectedIndex].text;

    }


      function function1(xx=0){

      
  
        console.log("started");
         if(xx==1) {document.getElementById("currencyto").value=document.getElementById("currencyfrom").value;
         
        document.getElementById("cut").value=1;
        document.getElementById("op").value="*";
        } else{
        if(false){}
         else if (document.getElementById("currencyfrom").value == "USD"){
      document.getElementById("cut").value=cursrate[document.getElementById("currencyto").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="/";document.getElementById("accto").value = (document.getElementById("accfrom").value / cursrate[document.getElementById("currencyto").value].rate) ;   
    }  
    else if (document.getElementById("currencyto").value == "USD"){
      document.getElementById("cut").value=cursrate[document.getElementById("currencyfrom").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="*";document.getElementById("accto").value = (document.getElementById("accfrom").value * cursrate[document.getElementById("currencyfrom").value].rate) ;   
    }  
    else {
      document.getElementById("cut").value=cursrate[document.getElementById("currencyto").value].rate/cursrate[document.getElementById("currencyfrom").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="/";document.getElementById("accto").value = (document.getElementById("accfrom").value / cursrate[document.getElementById("currencyto").value].rate) ;   
    }  
        
  
  }
    function2();
    }

loadusers(senderx);
loadusers(receiverx);
loadusers(printSelect);
loadCurrencies(cursenderx);
loadCurrencies(curreceiverx);
loadCurrencies(printcurrency);

//localStorage.setItem("011",cursrates);
document.getElementById("save").addEventListener('click',toggleStar);

 document.querySelector('#frma').addEventListener('submit', function(e) {
      var form = this;
      
      e.preventDefault();
     
	  
     if (document.forms["frma"]["select4"].selectedIndex == 0) {
       swal("خطأ", "الرجاء اختيار   العميل"+" انتبه    ", "warning");

		
        return false;
    }

    doprint(document.getElementById("tbodyx"));
    //alert("jj");
    
    
  });
document.getElementById("currencyto").addEventListener("change", function(){
var xx=0;
  console.log("started");
         if(xx==1) {document.getElementById("currencyto").value=document.getElementById("currencyfrom").value;
         
        document.getElementById("cut").value=1;
        document.getElementById("op").value="*";
        } else{
        if(false){}
         else if (document.getElementById("currencyfrom").value == "USD"){
      document.getElementById("cut").value=cursrate[document.getElementById("currencyto").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="/";document.getElementById("accto").value = (document.getElementById("accfrom").value / cursrate[document.getElementById("currencyto").value].rate) ;   
    }  
    else if (document.getElementById("currencyto").value == "USD"){
      document.getElementById("cut").value=cursrate[document.getElementById("currencyfrom").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="*";document.getElementById("accto").value = (document.getElementById("accfrom").value * cursrate[document.getElementById("currencyfrom").value].rate) ;   
    }  
    else {
      document.getElementById("cut").value=cursrate[document.getElementById("currencyto").value].rate/cursrate[document.getElementById("currencyfrom").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="/";document.getElementById("accto").value = (document.getElementById("accfrom").value / cursrate[document.getElementById("currencyto").value].rate) ;   
    }  
        
  
  }
   // function2();

});
document.getElementById("currencyfrom").addEventListener("change", function(){
var xx=1;
  console.log("started");
         if(xx==1) {document.getElementById("currencyto").value=document.getElementById("currencyfrom").value;
         
        document.getElementById("cut").value=1;
        document.getElementById("op").value="*";
        } else{
        if(false){}
         else if (document.getElementById("currencyfrom").value == "USD"){
      document.getElementById("cut").value=cursrate[document.getElementById("currencyto").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="/";document.getElementById("accto").value = (document.getElementById("accfrom").value / cursrate[document.getElementById("currencyto").value].rate) ;   
    }  
    else if (document.getElementById("currencyto").value == "USD"){
      document.getElementById("cut").value=cursrate[document.getElementById("currencyfrom").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="*";document.getElementById("accto").value = (document.getElementById("accfrom").value * cursrate[document.getElementById("currencyfrom").value].rate) ;   
    }  
    else {
      document.getElementById("cut").value=cursrate[document.getElementById("currencyto").value].rate/cursrate[document.getElementById("currencyfrom").value].rate;
       //document.getElementById("cut").value=42.951;
      document.getElementById("op").value="/";document.getElementById("accto").value = (document.getElementById("accfrom").value / cursrate[document.getElementById("currencyto").value].rate) ;   
    }  
        
  
  }
   // function2();

});
