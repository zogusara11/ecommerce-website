class Catalog
{
	constructor()
	{
		this.products=
		[
			{id:1,
			name:"Lenovo",  
			code:"lenovo",	
			image:"lenovo.jpeg",	
			description:`A balanced everyday laptop with a 15.6″ 
			Full HD (or touchscreen) display, built to deliver reliable performance for schooling, browsing, media, and work tasks. 
			With enough RAM and storage for most daily needs, it provides a stable and smooth experience without being too expensive. 
			Great if you want a laptop that's versatile for both productivity 
			(homework, writing, browsing) and entertainment (videos, streaming).`		,price:189.00
		    },

			{id:2,
			 name:"HP", 
			 code:"hp", image:"hp.webp"	,
			 description:`A larger-screen laptop (17.3″) that gives more display space — useful if you prefer working on big spreadsheets, 
			 watching videos, multitasking with many windows, or doing schoolwork that benefits from a bigger screen. 
			 It packs enough processing power and storage to handle everyday use smoothly.
			 Its size makes it less portable than smaller laptops, but that trade-off 
			 gives you a more comfortable and spacious workspace..`		,price:199.99},
			{id:3
			 ,name:"ASUS", 
			 code:"asus", 
			 image:"asus.webp"	,
			 description:`A mid-range everyday laptop with a 15.6″ display that is well-suited for homework, browsing, streaming, 
			 and basic creative or productivity work. 
			 It is built to be user-friendly and practical: great for carrying around, doing school assignments, typing documents, or watching shows. 
			 The design aims for comfort and reliability rather than heavy-duty specs — a nice “all-rounder” 
			 if you want a dependable daily-use laptop without overspending.`,price:349.99},
			{id:4,
				name:"Acer", 
				code:"acer", 
				image:"acer.jpeg"	,
				description:`A 15.6″ Full HD laptop with an Intel Core (or comparable) processor and 16 GB RAM + SSD storage — 
				this makes it a solid choice for everyday use like browsing, writing documents, streaming, and light multitasking. 
				The IPS display gives clear visuals for schoolwork, media, or video calls. 
				Portability and build make it a good balance of performance and price (especially if you catch it on sale). 
				It is especially good if you want a budget-friendly Windows laptop that still feels snappy for normal daily tasks. `,price: 499.99},
			{id:5,
				name:"Dell", 
				code:"dell", 
				image:"dell.webp", 
				description:`A 15.6″ touchscreen laptop equipped with an Intel Core i5, 8 GB RAM, and a fast SSD — 
				great for people who want a responsive everyday machine that can smoothly handle multitasking, schoolwork, 
				media, and basic creative or productivity software.
				Touchscreen adds extra convenience for navigation or creative tasks, while SSD storage keeps performance snappy.`	,price:279.99},

			
		];
	}
	getItem(code)
	{
		 for (let i=0; i<this.products.length; i+=1)
		 {
			 if(this.products[i].code==code) return this.products[i];
		 } 
		 return null;
	}
	findItem(code)
	{
		for (let i=0; i<this.products.length; i+=1)
		{
			 if(this.products[i].code==code) return true;
		} 
		 return false;
	}
	getProducts()
	{
		return this.products;
	}
}
