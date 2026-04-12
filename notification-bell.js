firebase.database().ref("notifications").on("value",(snapshot)=>{

const data = snapshot.val();
const count = data ? Object.keys(data).length : 0;

const bell = document.getElementById("notifCount");

if(bell){
bell.innerText = count;
}

});