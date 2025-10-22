
let Page=[];
while(true){
    let choice=prompt("Welcome to the Login System...!\n choose any option from below \n 1.Register\n 2. Login \n 3.Exit");
    //register

    if(choice=="1"){
        let Username=prompt("enter the username");
        let Password=prompt("Enter the password");
       
            
               Page.push({Username:Username,Password:Password});
              
        
                alert("Registration sucessfully completed....")
        
        
        }

        //login
        else if(choice=="2"){
            let Username=prompt("enter the username");
            let Password=prompt("Enter the password");
            let user=Page.find(user=>user.Username===Username && user.Password===Password);
            if(user){
                alert("Login sucessfull");
            }else{
                alert("Invalid username or password");
            }
        }


        //exit
        else if (choice=="3"){
            alert("Sucesfully logout....");
            break
       
        }
        else{
            alert("invalid choice....") 
              }

}