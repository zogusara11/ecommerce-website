class User
{
	constructor(first,last,userid,password) 
	{
		this.first=first;
		this.last=last;
		this.userid=userid;
		this.password=password;
    }
	
}

class Login
{
	constructor(userid) 
	{
		
		this.userList=[];
		this.loadUsers();
		this.userid = userid;
	}
	
	getuserList() {return this.userList ;}
	printShoppingCart()
	{
		for (let i=0; i<this.userList.length;++i) 
		{
			let item=this.userList[i];
			alert("id="+item.getItemId()+ ": desc="+item.getDescription()+" qty="+item.getNumItems());
		}
	}
	getUser(userid)
	{ 
		for (let i=0; i<this.userList.length;++i) 
		{
			let user=this.userList[i];
			if(user.userid==userid)
			{
                return user.password;
			}
		}	
		return null;

	}
	addUser(first,last,userid,password) 
	{
		for (let i=0; i<this.userList.length;++i) 
		{
			let user=this.userList[i];
			if(user.userid==userid)
			{
				alert("User exist already")
                return false;
			}
		}	

		// new user
		let newUser = new User(first,last,userid,password);
		this.userList.push(newUser);
		this.storeUsers();
		this.userList.push(newUser);
        this.storeUsers();
        return true;   // add this


	}
	setNumOrdered(itemCode,numOrdered) 
	{ 
		for (let i=0; i<this.userList.length;++i) 
		{
			let item=this.userList[i];
			if(item.getItemCode()==itemCode)
			{
				if(numOrdered<=0)
				{
					this.userList.splice(i,1);
					this.storeUsers();
					return;
				}
				else
				{
					(this.userList[i]).setNumItems(numOrdered);
					this.storeUsers();
					return;
				}
			}
		}
		let catalog=new Catalog();
		let newUser = new User(catalog.getItem(itemCode));
		newUser.setNumItems(numOrdered);
		this.userList.push(newUser);
		this.storeUsers();
	}
	
	
	emptyShoppingCart()
	{
	    this.userList=[];
	    var usercart=this.userid+"cart";  
	    setCookie(usercart,"",-1);
	}
	storeUsers()
	{
		
		var cart="";
		var atleastone=false;
		let items=this.getuserList();
		for(let i=0;i<items.length;i++)
		{
			cart=cart+`${items[i].first}:${items[i].last}:${items[i].userid}:${items[i].password}@`;
			atleastone=true;
		}
		if(atleastone)
		{
			cart=cart.substring(0,cart.length-1);
			setCookie("login",cart,30);
		}
		else setCookie("login","",-1);
	}
	loadUsers()
{
    let cart=getCookie("login");
    if(cart != null && cart !== "")
    {
        var str=cart.split("@");
        for(var i=0;i<str.length;i++)
        {
            var item=str[i].split(":");
            this.userList.push(new User(item[0], item[1], item[2], item[3]));
        }
    }
}

}